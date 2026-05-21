# Serena Health — CX Agent Demo

Minimal demo page: **use case**, **KB articles**, and **DevRev PluG** widget. TrueCare logo and brand colors.

## Deploy to Vercel

1. Push to [shadenchehab/truecare-cx](https://github.com/shadenchehab/truecare-cx)
2. In Vercel → **Settings → Environment Variables** (required for production):
   - `DEVREV_APP_ID` — Plug Unique App ID (overrides `plugAppId` in `config.json`)
   - `DEVREV_AAT` — Application Access Token (optional; enables authenticated sessions)
3. Redeploy after saving env vars.

The demo also ships with `plugAppId` in `public/config.json` so the widget can load before env vars are set.

## Local preview

```bash
npx vercel dev
```

Or static only (no PluG API):

```bash
cd public && python3 -m http.server 8080
```

## Edit content

`public/config.json` — use case copy and KB article titles.

## Structure

```
public/           # Static site
api/
  lib/devrev.js   # PluG credentials (server-side)
  devrev/         # /api/devrev/config + /api/devrev/session
vercel.json
```
