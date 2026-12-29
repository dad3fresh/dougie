# Dougie Was Here — @dug3fresh

Selfies with the people Dougie meets, stuck up like stickers. The main action is
following @dug3fresh on Instagram; people who took a photo with him can add
theirs. One static page, no build step, no framework.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole page (HTML + CSS + JS, self-contained). You rarely touch this. |
| `content.js` | Settings: location wording, QR target, social links, and the five photos around the headline. |
| `location.json` | **Where you are** — rewritten by the check-in app or phone shortcut (see below). |
| `feed.json` / `wall.json` | Your posts / other people's photos — written by the apps, not by hand. |
| `vendor/qrcode.js` | Vendored MIT QR-code library (client-side QR, no external API). |
| `photos/` | Small copies of the headline photos, plus `share.jpg` (link preview image). |

## Updating content

Photos and location come from the phone apps, so you rarely edit files. In
**`content.js`** you can change:

- **The photos around the headline** — `hero`. Hand-picked on purpose: new posts
  never appear there by themselves, so family and kids stay out of it. Each one
  points at a post `id` in `feed.json`; delete that post and it leaves the top too.
- **The location wording** — `liveLine`, `moveLine`, `staleLine`, and
  `staleAfterDays` (how long until "Right now I'm in" becomes "Last seen in").
- **Where the QR code goes** — `config.qrTarget`. It redraws itself.

## Updating your location (daily)

Location lives in **`location.json`**, separate from the rest so you can change
it safely from your phone:

```json
{ "city": "Chiang Mai, Thailand", "live": true, "updated": "2026-08-21" }
```

- `live: true` → "Right now I'm in"; `false` → "On the move from".
- `updated` is the check-in date. Once it's more than 14 days old the page says
  "Last seen in" and shows the date, so an old check-in stops reading as live.

Three ways to change it:

1. **From github.com on your phone** — open `location.json`, tap the pencil,
   edit the city, commit. Vercel auto-deploys in ~30s.
2. **One-tap iOS shortcut** — a shortcut that rewrites `location.json` via the
   GitHub API so you never open a browser. Guide: **[SHORTCUT.md](SHORTCUT.md)**.
3. **The Check-In app** (nicest) — a private `/checkin` page you add to your
   home screen; tap it, confirm the GPS-detected city, done. Setup:
   **[CHECKIN.md](CHECKIN.md)**.

## Running locally

Any static server works (needed so the browser can load `content.js` /
`vendor/qrcode.js` — opening `index.html` via `file://` also works in most
browsers, but a server is closer to production):

```bash
python -m http.server 4178
```

Then open http://localhost:4178.

## Deploying

It's static files, so drop the folder on any static host:

- **Netlify / Cloudflare Pages** — drag the folder into the dashboard, or
  connect the repo. No build command; publish directory is the folder root.
- **GitHub Pages** — push and enable Pages on the branch.
- **Vercel** — import as a static project (no framework preset).

## Selfie uploads (live)

Real photo uploads are wired up via Vercel Blob + serverless functions — see
**[UPLOADS.md](UPLOADS.md)**:

- **Post a Selfie** (`/post`) — your own photos. "Daily Drop" in the app is
  "Everybody so far" on the page (PIN).
- **Community uploads** — the public "Add your photo" button; submissions queue up
  and appear on the Wall of Fame after you approve them at **`/moderate`**.

The homepage shows `feed.json` posts (the headline photos wait behind the "more"
sticker so they do not repeat) and approved `wall.json` photos.

## Notes / credits

- Fonts (Dela Gothic One, Sedgwick Ave, Be Vietnam Pro) load from Google Fonts
  and all cover Vietnamese. The private app pages still use Anton and Space Grotesk.
- Brand icons are inline SVG (Simple Icons paths); UI icons are inline
  Lucide-style SVG. No icon CDN.
- QR generation: `qrcode-generator` by Kazuhiko Arase (MIT).
