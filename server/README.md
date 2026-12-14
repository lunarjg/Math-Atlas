# Run the Math Atlas website with accounts

The Node server serves the map and its same-origin account API. It uses the SQLite module in
Node 24 and the standard library. It has no npm installation step.

## Local play

From the repository root run `node tools/vendor_katex.mjs` once to bundle math assets, then run `node server/index.mjs`, then open
`http://localhost:3000`. The default database is
`~/.local/share/math-atlas/accounts.sqlite`. Set `ATLAS_DB` to choose a different path.
## Registration

Registration is public by default. From the ordinary site URL, visitors sign up on the title
screen (or under **친구 → 새 계정 만들기**) with a username and password. The sign-up form says
while typing whether the username is free (`POST /api/username`, case-insensitive, limited to
120 checks per address every 15 minutes); the server checks again when the account is created.
After signup a separate screen asks for a unique nickname. Returning users without one
resume there. A duplicate does not require registering again. Players send requests by
exact nickname only. The recipient can accept
under **받은 신청**. To restrict signup, set `ATLAS_REGISTRATION=invite` and restart the server.
Set it to `public` to reopen registration.
Existing accounts can sign in under either setting.

Run `node server/index.mjs invite` once per recipient with the same `ATLAS_DB` and `PUBLIC_ORIGIN`
as the running server. In Docker, run that command inside the running container. Give the printed
link to the person you want to invite. It opens the signup form directly and expires after seven
days. Opening the link leaves it usable until one account successfully registers. Anyone who
receives a forwarded link can use it first. The operator issues links from the server shell.

Visitors can play on the ordinary map URL. Signed-in players send requests under **친구 → 친구 추가**.
**받은 신청** lists pending invitations. **친구 목록** shows each accepted friend's avatar
and nickname. Levels remain private until shared. **설정 → 계정** shows
who is signed in and signs out, which returns to the title screen. The session cookie lasts 30
days, so a reload keeps the player signed in.
New accounts have an empty friends list.

### Private automatic saves

Authenticated `GET /api/progress` and `PUT /api/progress` store one private game ledger
per account in `game_saves`. The session chooses the owner. The submitted username
guards against stale tabs after account switches. Each write must match the previous
revision unless the same content has already been saved. A different stale write gets
HTTP 409. Settings lets the player pick a version explicitly. Requests are capped at
512 KiB. Chapter XP, book starts, boss wins, equipment, title, avatar and tutorial state
travel between devices. Private saves never appear in the friends or ranking response.
The browser retains pending saves for retry. Study timers, local cards, personal notes
and preferences stay on the device. Guests and GitHub Pages keep local autosave.
If the account is empty, Settings or Data can copy an existing device ledger on the
same origin into the account. This preserves the device copy. Manual JSON exchange
is retired.

### Account nicknames

The server stores one name per account in SQLite, separately from offline cards and
level sharing. Availability uses `POST /api/nickname`. Saving uses authenticated
`PUT /api/nickname` with `nick` and the last seen `previous` name (null on first setup).
Claims are atomic. Names use 1–20 visible characters, NFKC normalization, collapsed
spaces and a lowercase lookup key. Initial setup does not consume a change. A successful
rename releases the old name and starts a 30-day cooldown. Pending requests and existing
friendships reference account IDs and survive a rename.

Requests and friends show nickname and username.
The shared reading room shows the nickname without a username. Nickname requests use
`POST /api/friends/by-nickname` with `nick`. There is no request by username, library seat, card or link.
Actions on already established or pending relationships still address account IDs.

### Levels and the ranking

Every signed-in player's study summary (nickname, title, level, total XP) is visible; there is no
setting to hide it. Book and chapter progress stay private.

- Accepted friends see it in the friends list and the friends ranking.
- Every signed-in player sees it in the ranking (username, nickname, title, level, total XP; top 50
  plus the caller's own place, `GET /api/ranking`), under **레벨 랭킹** (top-left trophy in the lobby).
- The server computes the summary from the player's saved progress (`server/levels.mjs` runs the
  page's own rules from `site/js`): each cleared chapter is worth its catalog XP, whatever number the
  save holds, plus boss bonus XP, and the title must be one the player has earned. It is recomputed
  whenever `PUT /api/progress` saves, when the page calls `PUT /api/profile`, and for every player
  when the server starts (so a catalog change reaches the ranking). The level, XP and title a page
  sends to `PUT /api/profile` are checked for shape and ignored. `share` and `ranked` from older
  pages are ignored too; `DELETE /api/profile` answers 410.
- Limit: the save itself is written by the page, so a player who edits it (clears, boss wins) can
  still raise their level. Stopping that needs the server to run and grade battles.

The `ranked` column of databases from the opt-in era is no longer read.

Levels and XP are self-reported by each player's browser; the server does not check them, and the
rankings say so. Sign-in and sign-up take an optional
boolean `remember`: `true` gives the 30-day cookie, anything else a browser-session cookie that
the server drops after 24 hours. Both sign-in forms send the player's choice.

## Study library

The same process serves the shared study library (`/api/library/…`). Seats live in the account
database and presence is pushed with Server-Sent Events on `/api/library/events`. A reverse proxy must
not buffer that route (the server sends `X-Accel-Buffering: no` and a comment every 15 seconds) and
should allow long-lived responses. The room has 24 seats; set `ATLAS_LIBRARY_SEATS` (1–200) to change
it. Presence is kept in memory, so run a single instance. Design and API: `docs/LIBRARY.md`.
Seated players can post `{conn, text}` to `POST /api/library/chat`. Messages are single lines of
1–200 Unicode code points, limited to six per account per ten seconds. Each live stream in the
room receives a `chat` event containing `{pid, nick, text, at}`, including the sender's stream.
Render the text as plain text. Chat has no stored transcript or replay on reconnect.
Run `node --test server/library.test.mjs` for the seat, presence and room chat checks.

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


### Automatic deployment on the existing Oracle Ubuntu VM

For the existing systemd installation described above (service `math-atlas.service`,
Node 24 at `/usr/local/bin/node`, `/opt/math-atlas`, persistent SQLite
`/var/lib/math-atlas/accounts.sqlite`, Caddy), enable the pull-based updater once on
the VM as an administrator:

```bash
curl -fsSL https://raw.githubusercontent.com/lunarjg/Math-Atlas/development/deploy/oracle/auto-update.sh -o /tmp/math-atlas-auto-update.sh
# Review this script before running it as root.
sudo bash /tmp/math-atlas-auto-update.sh --install
```

The timer checks `development` every five minutes after its previous run completes.
It downloads a candidate into a separate release directory as an unprivileged
deployment user, bundles the pinned KaTeX assets and runs server, library,
question-bank and math-rendering tests before touching the running service.
An online SQLite backup is created before switching the release symlink.
The existing service configuration, external origin, account data, registration
policy, and Caddy proxy remain in place. The service is briefly restarted only
when a different revision passes all checks. The updater rolls the code back if
the local health check or KaTeX asset check fails, and keeps the previous release.
No SSH key or GitHub Actions secret is required; the VM only needs outbound HTTPS
to GitHub and the pinned KaTeX package registry. The installer deliberately
refuses unknown service, Node, database or listener settings; do not change a live
database location simply to make the check pass.

```bash
sudo systemctl status math-atlas-auto-update.timer
sudo journalctl -u math-atlas-auto-update.service -n 100 --no-pager
sudo systemctl start math-atlas-auto-update.service
sudo readlink -f /opt/math-atlas-current
```

To pause automatic deployments: `sudo systemctl disable --now math-atlas-auto-update.timer`.
This leaves the running release and data untouched. To update the installed updater
itself, download and inspect the newer script and run the install command again.
To see whether the installed updater still matches the repository (it does not update itself):

```bash
curl -fsSL https://raw.githubusercontent.com/lunarjg/Math-Atlas/development/deploy/oracle/auto-update.sh | diff -q - /usr/local/sbin/math-atlas-auto-update && echo "updater is current"
```

Rollback is code-only: a future incompatible schema migration requires a separate
database migration/restore plan. Pre-deployment backups are retained for 14 days;
do not restore one over newer user data without reviewing the data loss impact.
A single instance means restarts briefly disconnect study-room presence streams.
This installer targets the documented systemd installation, not Docker deployments.

### Link GitHub Pages to the account server

After deploying the full game, open the repository’s **Settings → Secrets and variables →
Actions → Variables** and set the repository variable `ATLAS_ACCOUNT_ORIGIN` to the server’s
public HTTPS origin, such as `https://atlas.example.org`. Use the same origin as `PUBLIC_ORIGIN`.
Run **Actions → Publish Math Atlas → Run workflow** to update Pages. The **Online friends**
panel then links to the account server and shows its host name. Players enter credentials on
that server. Existing Pages progress remains on the Pages origin. Browser storage is
isolated between origins. The account server cannot automatically read the Pages save.

Leaving the variable empty disables the link. Rerun the workflow after changing it.
