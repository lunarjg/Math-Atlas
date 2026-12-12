# Shared library (Task 08)

## What the player sees

- Enter from the lobby or map. The timer starts immediately in **자유 공부 / Free study**.
  Selecting a book and chapter is optional. Chapter lists have no Study buttons.
- The library uses the same pixel-art palette as the map, with
  wooden desks and chairs, tall bookshelves, arched windows (daylight or stars), candles that flicker,
  wall sconces, plank floor and a carpet runner. Readers use 12×14 portraits of their selected character behind
  their desks. A running reader turns a page now and then and writes in a notebook; a paused reader
  does not. With `prefers-reduced-motion` nothing animates.
- Readers show a nickname and equipped title. Book and chapter selection stays local.
  Tap a reader to see their portrait, title and time in the room.
- In a shared room, open **채팅 열기 / Open chat** to see new messages. Closing
  chat or pressing Escape in chat clears drafts and the visible message list.
  The timer continues. Personal rooms have no chat.
- HUD (top): 도서관 · online count `온라인 n/24` (or `개인 열람실`) · my study time · 나가기.
- Study panel (right on desktop, bottom sheet on phones): book and chapter selectors, pause/resume,
  finish, today's and this book's totals, a note that time is a session record and not verified focus,
  connection status, the readers in the room (accessible list), and the sharing settings.
- Drag to pan, wheel or pinch to zoom, `+`/`−`/fit buttons; arrow keys, `+`, `-`, `0` on the canvas.
- 나가기 records time and returns to the lobby or map. 공부 마치기 shows a summary first.

## Modes

| Situation | Room |
|---|---|
| Signed in on the account server and agreed to the sharing notice | Shared room `main` (24 seats) |
| `file://`, GitHub Pages without an account server, not signed in, server unreachable, room full, or the player chose to study alone | Personal room: the same scene with only the player. No other readers are shown or invented. |

The shared-room prompt explains the visible nickname, avatar, equipped title
and seated time. Chat messages go to active seats in the same room. Closing
your own chat does not remove copies already delivered to other readers.

## Study time

`site/js/study.js` keeps the open session in `math-atlas-study-session-v1` and totals in
`math-atlas-study-log-v1` (`days[YYYY-MM-DD]`, `books[id]`, last 60 sessions). Time accrues only while
the session is open and not paused. It is checkpointed every second and saved every 10 s, on pause,
on chapter change and on `pagehide`. A gap longer than 90 s between checkpoints (closed tab, sleeping
laptop) is not counted. A refresh reopens the library with the same session and seat; a session idle
for more than 12 h is closed instead. Each page records which page owns the session, so when a second
window of the same browser takes the session over, the first stops timing and nothing is counted twice.

Free study updates the daily total and session history without creating a
book record. Only time after selecting a book is credited to that book.
Library time grants no chapter completion, gold or XP.

## Server and communication

Transport: **Server-Sent Events for server → client, plain same-origin POST for client → server.**

| Option | Verdict |
|---|---|
| WebSocket | Node 24 has a WebSocket client but no server; we would need a dependency (`ws`) or a hand-written upgrade/framing layer, plus a separate auth/Origin path. Bidirectional speed is not needed: client actions are a few per minute. |
| **SSE + POST** | Built on `node:http` only. The events request carries the existing `HttpOnly` session cookie; actions reuse the existing Origin check, 4 KiB JSON body limit, rate limiter and error messages. `EventSource` reconnects on its own. Works through HTTPS reverse proxies (`X-Accel-Buffering: no`, 15 s comment pings). |
| Polling | Simplest, but seat changes would lag by the poll period and load grows with every reader. |
| WebRTC / third-party realtime service | Needs extra infrastructure or sends presence to a third party. |

HTTP/1.1 limits a browser to six connections per host; one tab uses one stream, and a second window
of the same account replaces the first (see below), so this is not reached in normal use. Behind an
HTTP/2 proxy it does not apply.

### API (all require a signed-in account; POSTs require the site's Origin)

| Route | Body | Result |
|---|---|---|
| `POST /api/library/join` | `room, nick, avatar, level\|null, book\|null, chapter\|null, friendRequests, paused` | `conn, seat, you, resumed, heartbeat, capacity, online, seats, ms` · 409 when full |
| `GET /api/library/events?conn=` | — | `text/event-stream`: `chat`, `state` (room snapshot + `you`), `replaced`, `expired`, `closing` |
| `POST /api/library/heartbeat` | `conn` | `ok, online` · 404 seat gone · 409 replaced |
| `POST /api/library/update` | `conn` + any of the join fields except `room` | room snapshot |
| `POST /api/library/chat` | `conn, text` | `ok` · live SSE message `{pid, nick, text, at}` |
| `POST /api/library/leave` | `conn` | `left, ms` |

There is no chat history endpoint. The server accepts up to six one-line
messages per ten seconds per account, each up to 200 Unicode code points.
It reads the nickname from the authenticated account and rechecks current
seats, sessions and connections before delivery. The client keeps the most
recent 50 visible messages in the open panel.

A snapshot seat is `{seat, pid, nick, avatar, level, book, chapter, friendRequests, running, ms}`.
`pid` is a random id per seat, not an account id; usernames never appear in presence.

### Seat model

`library_seats` in the same SQLite file: `PRIMARY KEY(room, seat)`, `UNIQUE(user_id)`, `UNIQUE(pid)`,
`lease`, `studied_ms`, `active_since`. Join runs inside `BEGIN IMMEDIATE`: expire old leases, reuse the
player's own seat if they already have one in this room (refresh, reconnect, another window), otherwise
pick a random vacant seat or refuse with 409. The unique constraints make a double assignment fail even
if two processes shared the file (the service is still documented as single-instance).

- Lease: 45 s; heartbeats every 15 s and an open event stream extend it.
- When the event stream closes (refresh, lost network), the lease is cut to a 30 s grace period.
- A 5 s sweep deletes expired seats and pushes the new room to everyone.
- Same account twice: the newest `join` gets a new `conn`; the older stream receives `replaced`, and
  its heartbeats, updates and leave are refused, so it cannot release the new window's seat.
- Server restart: existing seats get one grace period for their players to reconnect.
- `ATLAS_LIBRARY_SEATS` (1–200) overrides the capacity.

### Client reconnect

Stream error → exponential retry of `join` (2–30 s); `online` event → immediate retry. While
disconnected the room shows only the player, with a status line saying so; the timer keeps running
locally. `404` on heartbeat → rejoin; `409` → this window gave up its seat (button: sit here again).

## Privacy and security

- The room shows nickname, portrait, title, time and live messages. Usernames,
  contact details, study history and friend lists are private.
- Use the nickname-based friends panel for requests. Seat IDs cannot add friends.
- Input validation on the server: nickname 1–20 code points with control and bidi/zero-width characters
  refused; avatar 0–255; level 1–1 000 000 or null; book id `[a-z0-9-]{1,64}` or null; chapter 0–999 or
  null; booleans; unknown fields refused; 4 KiB body limit; join rate limit 120/10 min and update
  limit 120/min per account (each update is pushed to the whole room).
- Chat, titles and names render as plain text. Message text is never stored in SQLite.
- The events route needs the session cookie (`SameSite=Lax`, not sent cross-site) and refuses a
  `Sec-Fetch-Site` other than `same-origin`.
- Bounded resources: at most one stream per seated account, so streams ≤ seats.

## Extension points (not built)

- Rooms: `ROOMS` in `server/library.mjs` maps room ids to capacity; a room access rule (friends-only,
  field-specific, study group) belongs in `join()` next to the room check. The client passes `room`.
- Desk decoration, shop items and RPG gear: per-seat cosmetic fields would join the validated card and
  `paintSeat()`; keep them server-validated ids, never free text or URLs.
- Stats/calendar: `MA.study.log()` already keeps daily and per-book totals and recent sessions.
- Seminar rooms and personal labs: further `layout()` variants keyed by room type.

## Known issues / not verified

- Study log and library preferences are not included in progress export/import or reset.
- Study time is self-recorded in the browser; it cannot prove anything and is not used for ranking.
- Tested in Chromium only (desktop and phone emulation, touch via CDP). Not verified on real phones,
  Safari/iOS (`EventSource`, `dvh`), Firefox, or behind a real HTTPS reverse proxy.
- One server process only; presence streams live in memory.

## Independent review follow-up

ChatGPT reviewed the implementation at ddf8c77 and corrected missing Docker packaging, SSE authorization after logout/session rotation, stale stream callbacks and local study-session ownership in c640444. Four pure timer regression assertions passed in an isolated JS runtime. A dedicated pull-request workflow (`library-validation.yml`) was added to run the Node server tests, Docker build and browser suite. Full post-fix CI has not been confirmed; do not confuse the original author's test results with validation of the updated revision.
