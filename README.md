# Airtime

Airtime is a minimal, iOS-inspired countdown app for movie releases and episode air dates.

- Discover titles via the **Watchmode API** (server-side proxy; no API key in the browser)
- Save countdowns locally (persisted in **localStorage**)
- View a details page with an optional poster (when Watchmode provides one)

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Vitest

## Getting Started

### 1) Install

```bash
npm install
```

### 2) Configure Watchmode

Create a `.env.local` file in the project root:

```bash
WATCHMODE_API_KEY=YOUR_KEY_HERE
# Optional override
WATCHMODE_BASE_URL=https://api.watchmode.com/v1
```

Get an API key:

- https://api.watchmode.com/requestApiKey/

**Important**

- `.env.local` contains secrets. Do not commit it.

### 3) Run dev

```bash
npm run dev
```

Then open:

- http://localhost:3000

## Scripts

- `npm run dev` — start the dev server
- `npm test` — run unit tests (Vitest)
- `npm run build` — production build
- `npm run start` — run the production server (after build)

## How it Works

### Data

- Seed events are defined in `src/lib/airtime-events.ts`.
- Saved events are stored in `localStorage` under the key `airtime-events-v1`.

### Watchmode integration

Client → Next API routes → Watchmode:

- `GET /api/watchmode/search?query=...&types=movie,tv`
- `GET /api/watchmode/title?id=...`

The app maps Watchmode title details into an `AirtimeEvent`.

### Posters

If Watchmode title details include poster metadata, the details page will show a poster image.

### Filters

The home list supports:

- Status: Upcoming / Released / All
- Type: Movies / Episodes / All

## Troubleshooting

### “Cannot find module './638.js'” during `npm run dev`

This usually indicates a corrupted `.next` cache. Stop the dev server and clear `.next`:

```powershell
Remove-Item -Recurse -Force .next
```

Then restart:

```bash
npm run dev
```

## Attribution

Title data is provided by Watchmode.
