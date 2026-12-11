# Run the Math Atlas website with accounts

The Node server serves the map and its same-origin account API. It uses the SQLite module in
Node 24 and the standard library. It has no npm installation step.

## Local play

From the repository root run `node server/index.mjs`, then open
`http://localhost:3000`. The default database is
`~/.local/share/math-atlas/accounts.sqlite`. Set `ATLAS_DB` to choose a different path.
## Registration

Registration is public by default. From the ordinary site URL, visitors can choose
**동료 → 계정으로 친구 연결 → 새 계정 만들기** and sign up with a username and password.
After signup they can enter a friend's username to send a request. The recipient can accept
under **받은 요청**. To restrict signup, set `ATLAS_REGISTRATION=invite` and restart the server.
Set it to `public` to reopen registration.
Existing accounts can sign in under either setting.

Run `node server/index.mjs invite` once per recipient with the same `ATLAS_DB` and `PUBLIC_ORIGIN`
as the running server. In Docker, run that command inside the running container. Give the printed
link to the person you want to invite. It opens the signup form directly and expires after seven
days. Opening the link leaves it usable until one account successfully registers. Anyone who
receives a forwarded link can use it first. The operator issues links from the server shell.

Visitors can play on the ordinary map URL. Existing players can sign in from **동료** and add
friends by username.
New accounts have an empty friends list. A user can share or withdraw a summary with accepted
friends. Chapter history and progress backups are stored in the player's browser.

## Study library

The same process serves the shared study library (`/api/library/…`). Seats live in the account
database and presence is pushed with Server-Sent Events on `/api/library/events`. A reverse proxy must
not buffer that route (the server sends `X-Accel-Buffering: no` and a comment every 15 seconds) and
should allow long-lived responses. The room has 24 seats; set `ATLAS_LIBRARY_SEATS` (1–200) to change
it. Presence is kept in memory, so run a single instance. Design and API: `docs/LIBRARY.md`.
Run `node --test server/library.test.mjs` for the seat and presence checks.

## Public deployment

Run a single instance behind an HTTPS reverse proxy, with a persistent writable directory for
SQLite and its journal. Set `PUBLIC_ORIGIN` to the exact external HTTPS origin without a trailing
slash, configure the proxy to preserve the original Host header, and route both the site and
`/api/` to this process. The origin and incoming request checks must agree for signups and logins.

For a container service, build from the repository root using `server/Dockerfile`.
Mount persistent storage at `/var/lib/math-atlas` writable by the image's node user, set
`PUBLIC_ORIGIN`, and route HTTPS to its container port 3000. The image uses Node's production
settings. A host running Node directly can instead set `NODE_ENV=production`, `PUBLIC_ORIGIN`,
`ATLAS_DB` to a private persistent file, and `HOST` and `PORT` for its internal listener.

The public host must have a fixed origin and allow inbound HTTPS and same-origin cookies.
When using per-client rate limits behind a reverse proxy, set `TRUST_PROXY_ADDRESS` to the
actual immediate proxy's IP and configure that proxy to overwrite the X-Real-IP header. Otherwise
the service rate-limits by the actual connecting address, which may be shared by several players.

`GET /api/health` returns a JSON health response. Back up the private database using SQLite's
online backup facility or snapshot the entire data volume with the service stopped.

### Free VM (Oracle Cloud Always Free or any Ubuntu 24.04 host)

`deploy/oracle/setup.sh` sets up one Ubuntu 24.04 VM end to end: Node 24 (official build, checksum
verified), the repository in `/opt/math-atlas`, a systemd service running as an unprivileged `atlas`
user with the database in `/var/lib/math-atlas`, Caddy for automatic HTTPS with `X-Real-IP` and
unbuffered Server-Sent Events, ports 80/443 in the VM firewall and a daily SQLite backup (14 kept).
Without `DOMAIN` it uses the free host name `<ip-with-dashes>.sslip.io`, so no domain is needed.
Before running it, allow inbound TCP 80 and 443 in the cloud network's security list.

```bash
curl -fsSL https://raw.githubusercontent.com/lunarjg/Math-Atlas/development/deploy/oracle/setup.sh -o setup.sh
sudo bash setup.sh                    # or: sudo DOMAIN=atlas.example.org bash setup.sh
```

Running it again updates the code and keeps the database.

### Link GitHub Pages to the account server

After deploying the full game, open the repository’s **Settings → Secrets and variables →
Actions → Variables** and set the repository variable `ATLAS_ACCOUNT_ORIGIN` to the server’s
public HTTPS origin, such as `https://atlas.example.org`. Use the same origin as `PUBLIC_ORIGIN`.
Run **Actions → Publish Math Atlas → Run workflow** to update Pages. The **Online friends**
panel then links to the account server and shows its host name. Players enter credentials on
that server. Existing Pages progress is stored under the Pages origin. To carry it over, export
it from **Data** on Pages and import it under **Data** on the account server.

Leaving the variable empty keeps friend codes available on Pages and explains where account
features become available. Removing the variable and rerunning the workflow removes the link.
