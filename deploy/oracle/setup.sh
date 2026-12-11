#!/usr/bin/env bash
# Set up the Math Atlas account server on a fresh Ubuntu 24.04 VM (for example Oracle Cloud's
# Always Free shapes VM.Standard.E2.1.Micro or VM.Standard.A1.Flex). Run it once on the VM:
#
#   curl -fsSL https://raw.githubusercontent.com/lunarjg/Math-Atlas/development/deploy/oracle/setup.sh -o setup.sh
#   sudo bash setup.sh
#
# Optional settings, as environment variables before `bash`:
#   DOMAIN=atlas.example.org   your own domain whose A record points at this VM. Default: a free
#                              <ip-with-dashes>.sslip.io name, which needs no domain purchase.
#   BRANCH=development         the branch to run.
#   REGISTRATION=public        or invite (see server/README.md).
#
# What it does: installs Node 24 (official build, checksum verified) and Caddy (Ubuntu package),
# clones the repository into /opt/math-atlas, runs the server as the unprivileged user `atlas` under
# systemd with the database in /var/lib/math-atlas, puts Caddy in front for automatic HTTPS
# (Let's Encrypt), opens ports 80 and 443 in the VM's own firewall and makes a daily database backup
# (14 days kept). Safe to run again: it updates the code and keeps the database.
#
# Not done here (the cloud console has to do it): allowing inbound TCP 80 and 443 in the VCN's
# security list or network security group. Without that, the certificate cannot be issued.
set -euo pipefail

[ "$(id -u)" -eq 0 ] || { echo "Run with sudo: sudo bash $0" >&2; exit 1; }
# shellcheck source=/dev/null
. /etc/os-release
[ "${ID:-}" = ubuntu ] || echo "Warning: written for Ubuntu 24.04; this is ${PRETTY_NAME:-unknown}." >&2

REPO=https://github.com/lunarjg/Math-Atlas.git
BRANCH=${BRANCH:-development}
REGISTRATION=${REGISTRATION:-public}
APP=/opt/math-atlas
DATA=/var/lib/math-atlas
case "$REGISTRATION" in public|invite) ;; *) echo "REGISTRATION must be public or invite" >&2; exit 1 ;; esac

step() { printf '\n== %s\n' "$*"; }

step "Packages"
export DEBIAN_FRONTEND=noninteractive
apt-get update -q
apt-get install -y -q git curl ca-certificates xz-utils sqlite3 caddy iptables-persistent

step "Public address"
if [ -z "${DOMAIN:-}" ]; then
  IP=$(curl -fsS --max-time 10 https://api.ipify.org)
  [[ "$IP" =~ ^[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Could not find the public IPv4 address; set DOMAIN." >&2; exit 1; }
  DOMAIN="${IP//./-}.sslip.io"
fi
[[ "$DOMAIN" =~ ^[a-z0-9.-]+$ ]] || { echo "DOMAIN must be a plain lowercase host name" >&2; exit 1; }
ORIGIN="https://$DOMAIN"
echo "$ORIGIN"

step "Node 24"
case "$(uname -m)" in x86_64) ARCH=x64 ;; aarch64) ARCH=arm64 ;; *) echo "Unsupported CPU $(uname -m)" >&2; exit 1 ;; esac
NODE_BASE=https://nodejs.org/dist/latest-v24.x
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
curl -fsS "$NODE_BASE/SHASUMS256.txt" -o "$TMP/SHASUMS256.txt"
NODE_FILE=$(awk -v f="linux-$ARCH.tar.xz" '$2 ~ f"$" {print $2; exit}' "$TMP/SHASUMS256.txt")
[ -n "$NODE_FILE" ] || { echo "No Node 24 build for linux-$ARCH" >&2; exit 1; }
if [ "$(/usr/local/bin/node --version 2>/dev/null || true)" != "$(echo "$NODE_FILE" | cut -d- -f2)" ]; then
  curl -fsS "$NODE_BASE/$NODE_FILE" -o "$TMP/$NODE_FILE"
  (cd "$TMP" && grep " $NODE_FILE\$" SHASUMS256.txt | sha256sum -c -)
  tar -xJf "$TMP/$NODE_FILE" -C /usr/local --strip-components=1 --no-same-owner
fi
/usr/local/bin/node --version

step "Code"
id atlas >/dev/null 2>&1 || useradd --system --home-dir "$DATA" --shell /usr/sbin/nologin atlas
install -d -o atlas -g atlas -m 700 "$DATA" "$DATA/backups"
if [ -d "$APP/.git" ]; then
  git -C "$APP" fetch --depth 1 origin "$BRANCH"
  git -C "$APP" checkout -q -B "$BRANCH" FETCH_HEAD
else
  git clone -q --depth 1 --branch "$BRANCH" "$REPO" "$APP"
fi
git -C "$APP" log --oneline -1

step "Service"
cat > /etc/systemd/system/math-atlas.service <<EOF
[Unit]
Description=Math Atlas account server
After=network-online.target
Wants=network-online.target

[Service]
User=atlas
Group=atlas
WorkingDirectory=$APP
Environment=NODE_ENV=production HOST=127.0.0.1 PORT=3000
Environment=PUBLIC_ORIGIN=$ORIGIN ATLAS_DB=$DATA/accounts.sqlite
Environment=TRUST_PROXY_ADDRESS=127.0.0.1 ATLAS_REGISTRATION=$REGISTRATION
ExecStart=/usr/local/bin/node server/index.mjs
Restart=on-failure
RestartSec=3
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ReadWritePaths=$DATA

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable -q math-atlas
systemctl restart math-atlas

step "HTTPS (Caddy)"
cat > /etc/caddy/Caddyfile <<EOF
$DOMAIN {
	reverse_proxy 127.0.0.1:3000 {
		# The server rate-limits by this address and trusts it only from 127.0.0.1.
		header_up X-Real-IP {remote_host}
		# Push library presence (Server-Sent Events) at once.
		flush_interval -1
	}
}
EOF
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null
systemctl enable -q caddy
systemctl reload caddy 2>/dev/null || systemctl restart caddy

step "VM firewall (ports 80, 443)"
# Oracle's Ubuntu images end the INPUT chain with a REJECT rule; insert the web ports before it.
for port in 80 443; do
  if ! iptables -C INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT 2>/dev/null; then
    line=$(iptables -L INPUT --line-numbers -n | awk '$2 == "REJECT" {print $1; exit}')
    if [ -n "$line" ]; then iptables -I INPUT "$line" -p tcp -m state --state NEW --dport "$port" -j ACCEPT
    else iptables -A INPUT -p tcp -m state --state NEW --dport "$port" -j ACCEPT; fi
  fi
done
netfilter-persistent save >/dev/null

step "Daily backup"
cat > /etc/cron.daily/math-atlas-backup <<EOF
#!/bin/sh
# Online SQLite backup of the account database; keeps 14 days.
set -e
f=$DATA/backups/accounts-\$(date +%F).sqlite
runuser -u atlas -- sqlite3 $DATA/accounts.sqlite ".backup '\$f'"
find $DATA/backups -name 'accounts-*.sqlite' -mtime +14 -delete
EOF
chmod 755 /etc/cron.daily/math-atlas-backup

step "Check"
# The server accepts only its public host name in the Host header, so send it on the local check.
for _ in $(seq 1 20); do curl -fsS -H "Host: $DOMAIN" http://127.0.0.1:3000/api/health >/dev/null 2>&1 && break; sleep 1; done
curl -fsS -H "Host: $DOMAIN" http://127.0.0.1:3000/api/health && echo
if curl -fsS --max-time 60 --retry 6 --retry-delay 10 --retry-all-errors "$ORIGIN/api/health" >/dev/null 2>&1; then
  echo "HTTPS works: $ORIGIN"
else
  echo "The server runs, but $ORIGIN is not reachable over HTTPS yet."
  echo "Allow inbound TCP 80 and 443 in the VCN security list, wait a minute, then: sudo systemctl restart caddy"
fi
echo
echo "Open: $ORIGIN"
echo "For GitHub Pages, set the repository variable ATLAS_ACCOUNT_ORIGIN=$ORIGIN"
echo "Update later: sudo bash $APP/deploy/oracle/setup.sh   (keeps the database)"
