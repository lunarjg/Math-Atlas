#!/usr/bin/env bash
# One-time installation on the existing Oracle Ubuntu VM; the installed
# systemd timer pulls only development from the fixed public repository.
set -euo pipefail
umask 022
REPO=https://github.com/lunarjg/Math-Atlas.git
APP=/opt/math-atlas
CURRENT=/opt/math-atlas-current
RELEASES=/opt/math-atlas-releases
DB=/var/lib/math-atlas/accounts.sqlite
BACKUPS=/var/lib/math-atlas/backups
DEPLOY_USER=atlas-deploy
DEPLOY_HOME=/var/lib/math-atlas-deploy
NODE=/usr/local/bin/node
SERVICE=math-atlas.service
SELF=/usr/local/sbin/math-atlas-auto-update
die(){ echo "Math Atlas: $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || die "Run with sudo."
case "$(uname -s)" in Linux) ;; *) die "Linux/systemd required.";; esac
for cmd in git curl sqlite3 systemctl runuser flock install mktemp; do command -v "$cmd" >/dev/null || die "Missing $cmd"; done
[ -x "$NODE" ] && [[ "$("$NODE" --version)" == v24.* ]] || die "Expected Node 24 at $NODE"
id atlas >/dev/null 2>&1 || die "Existing atlas service user not found."
# Refuse unknown installations rather than guessing their database/proxy settings.
check_config(){
  [ "$(systemctl show -p LoadState --value "$SERVICE")" = loaded ] || die "Existing $SERVICE not found."
  [ "$(systemctl show -p User --value "$SERVICE")" = atlas ] || die "Unexpected service user."
  local wd exec env
  wd=$(systemctl show -p WorkingDirectory --value "$SERVICE")
  [[ "$wd" == "$APP" || "$wd" == "$CURRENT" ]] || die "Unexpected service working directory: $wd"
  exec=$(systemctl show -p ExecStart --value "$SERVICE")
  [[ "$exec" == *"argv[]=$NODE server/index.mjs ;"* ]] || die "Unexpected ExecStart; inspect the existing service first."
  env=$(systemctl show -p Environment --value "$SERVICE")
  [[ " $env " == *" HOST=127.0.0.1 "* && " $env " == *" PORT=3000 "* && " $env " == *" ATLAS_DB=$DB "* ]] || die "Unexpected listener or database configuration."
  [[ "$env" =~ (^|[[:space:]])PUBLIC_ORIGIN=https://([a-zA-Z0-9.-]+)([[:space:]]|$) ]] || die "Expected existing HTTPS PUBLIC_ORIGIN."
  DOMAIN=$(printf '%s' "${BASH_REMATCH[2]}")
  [ -f "$DB" ] && [ ! -L "$DB" ] || die "Existing database not found or is a symlink."
}
health(){
  curl -fsS --max-time 4 -H "Host: $DOMAIN" http://127.0.0.1:3000/api/health |
    "$NODE" -e 'let s="";process.stdin.on("data",c=>s+=c);process.stdin.on("end",()=>{try{if(JSON.parse(s).ok!==true)process.exitCode=1}catch{process.exitCode=1}})'
}
assets(){
  curl -fsS --max-time 10 -H "Host: $DOMAIN" http://127.0.0.1:3000/vendor/katex/katex.min.js -o /dev/null
}
wait_health(){
  local i
  for i in $(seq 1 30); do
    if systemctl is-active --quiet "$SERVICE" && health && { [ "$1" = old ] || assets; }; then return 0; fi
    sleep 2
  done
  return 1
}
as_deployer(){
  runuser -u "$DEPLOY_USER" -- env -i HOME="$DEPLOY_HOME" PATH=/usr/local/bin:/usr/bin:/bin "$@"
}
switch_to(){
  # Atomic rename: the previous release remains readable until restart.
  ln -s "$1" "$CURRENT.new.$$"
  mv -Tf "$CURRENT.new.$$" "$CURRENT"
}
install_timer(){
  check_config
  systemctl is-active --quiet "$SERVICE" && health || die "Existing service must be healthy before enabling updates."
  [ -f "$APP/server/index.mjs" ] || die "Expected original installation at $APP."
  if ! id "$DEPLOY_USER" >/dev/null 2>&1; then
    useradd --system --home-dir "$DEPLOY_HOME" --shell /usr/sbin/nologin "$DEPLOY_USER"
  fi
  [ "$(id -u "$DEPLOY_USER")" != "$(id -u atlas)" ] || die "Deployment user must be separate from account service."
  install -d -o "$DEPLOY_USER" -g "$(id -gn "$DEPLOY_USER")" -m 700 "$DEPLOY_HOME"
  install -d -o root -g root -m 755 "$RELEASES"
  install -d -o atlas -g "$(id -gn atlas)" -m 700 "$BACKUPS"
  if [ ! -e "$CURRENT" ] && [ ! -L "$CURRENT" ]; then ln -s "$APP" "$CURRENT"; fi
  [ -L "$CURRENT" ] || die "Current path must be a symlink."
  local initial
  initial=$(readlink -f "$CURRENT")
  [[ "$initial" == "$APP" || "$initial" == "$RELEASES"/release.* ]] || die "Unexpected current release."
  if [ "$(readlink -f "$0")" != "$SELF" ]; then install -o root -g root -m 755 "$0" "$SELF"; fi
  install -d -m 755 /etc/systemd/system/math-atlas.service.d
  cat > /etc/systemd/system/math-atlas.service.d/90-auto-release.conf <<EOF
[Service]
WorkingDirectory=$CURRENT
EOF
  cat > /etc/systemd/system/math-atlas-auto-update.service <<EOF
[Unit]
Description=Validate and update Math Atlas from development
After=network-online.target
Wants=network-online.target

[Service]
Type=oneshot
ExecStart=$SELF --run
TimeoutStartSec=25min
EOF
  cat > /etc/systemd/system/math-atlas-auto-update.timer <<'EOF'
[Unit]
Description=Check Math Atlas development for updates

[Timer]
OnBootSec=2min
OnUnitInactiveSec=5min
AccuracySec=30s
Unit=math-atlas-auto-update.service

[Install]
WantedBy=timers.target
EOF
  systemctl daemon-reload
  systemctl enable --now math-atlas-auto-update.timer
  systemctl start --no-block math-atlas-auto-update.service
  echo "Auto-update timer enabled. Check systemctl status math-atlas-auto-update.timer and journalctl -u math-atlas-auto-update.service."
}
update(){
  check_config
  [ -L "$CURRENT" ] || die "Run --install first."
  exec 9>/run/lock/math-atlas-auto-update.lock
  flock -n 9 || exit 0
  local previous candidate="" switched=0 completed=0 sha current_sha="" backup remote
  previous=$(readlink -f "$CURRENT")
  [[ "$previous" == "$APP" || "$previous" == "$RELEASES"/release.* ]] || die "Unexpected previous release."
  cleanup(){
    local status=$?
    trap - EXIT
    if [ "$switched" = 1 ] && [ "$completed" = 0 ]; then
      echo "New release failed; rolling back code to $previous" >&2
      if switch_to "$previous" && systemctl restart "$SERVICE" && wait_health old; then
        echo "Previous release is healthy." >&2
      else
        echo "ROLLBACK FAILED: inspect systemctl status $SERVICE and database backup." >&2
        # Retain both releases for recovery.
        exit 1
      fi
    fi
    if [ "$completed" = 0 ] && [ -n "$candidate" ] && [ -d "$candidate" ] && [ "$(readlink -f "$CURRENT")" != "$candidate" ]; then
      rm -rf -- "$candidate"
    fi
    rm -f -- "$CURRENT.new.$$"
    exit "$status"
  }
  trap cleanup EXIT
  trap 'exit 143' TERM INT
  remote=$(as_deployer git ls-remote --exit-code "$REPO" refs/heads/development)
  sha=$(printf '%s\n' "$remote" | cut -f1)
  [[ "$sha" =~ ^[0-9a-f]{40}$ ]] || die "Invalid remote revision."
  if [[ "$previous" == "$RELEASES"/release.* ]] && [ -f "$previous/.atlas-release-sha" ]; then
    read -r current_sha < "$previous/.atlas-release-sha"
    if [ "$current_sha" = "$sha" ]; then
      echo "Already on $sha; no restart."
      completed=1
      trap - EXIT TERM INT
      return
    fi
  fi
  candidate=$(mktemp -d "$RELEASES/release.XXXXXXXX")
  chown "$DEPLOY_USER:$(id -gn "$DEPLOY_USER")" "$candidate"
  chmod 755 "$candidate"
  as_deployer git -c core.hooksPath=/dev/null clone --quiet --depth 1 --single-branch --branch development "$REPO" "$candidate"
  sha=$(as_deployer git -C "$candidate" rev-parse HEAD)
  [[ "$sha" =~ ^[0-9a-f]{40}$ ]] || die "Invalid candidate revision."
  echo "Validating $sha"
  # Repository code is executed as the isolated deployment user, not root.
  # The tests use their own temporary synthetic databases, never the live DB.
  as_deployer bash -c 'set -euo pipefail; cd "$1"; /usr/local/bin/node tools/vendor_katex.mjs; /usr/local/bin/node --test server/server.test.mjs server/library.test.mjs; /usr/local/bin/node site/tests/questions.test.cjs; /usr/local/bin/node site/tests/math-text.test.cjs; /usr/local/bin/node site/tests/katex.test.cjs' bash "$candidate"
  as_deployer bash -c 'printf "%s\n" "$1" > "$2/.atlas-release-sha"' bash "$sha" "$candidate"
  # An online SQLite backup avoids copying a live database/WAL pair.
  backup="$BACKUPS/pre-deploy-$(date -u +%Y%m%dT%H%M%SZ)-${sha:0:12}.sqlite"
  runuser -u atlas -- sqlite3 "$DB" ".timeout 10000" ".backup '$backup'"
  [ -s "$backup" ] || die "Pre-deployment database backup failed."
  # No update or restart occurs until all candidate checks and the backup pass.
  switched=1
  switch_to "$candidate"
  systemctl restart "$SERVICE"
  wait_health new || die "New version failed local health or KaTeX asset check."
  completed=1
  echo "Deployed $sha successfully."
  # Keep the active release and its immediate predecessor for rollback.
  local dir
  while IFS= read -r -d '' dir; do
    if [ "$dir" != "$candidate" ] && [ "$dir" != "$previous" ]; then rm -rf -- "$dir"; fi
  done < <(find "$RELEASES" -mindepth 1 -maxdepth 1 -type d -name 'release.*' -print0)
  find "$BACKUPS" -maxdepth 1 -type f -name 'pre-deploy-*.sqlite' -mtime +14 -delete
  trap - EXIT TERM INT
}
case "${1:---install}" in
  --install) install_timer ;;
  --run) update ;;
  *) die "Usage: $0 --install|--run" ;;
esac
