# Serena Health — CX Agent Demo

Minimal demo page: **use case**, **KB articles**, and **DevRev PluG** widget. TrueCare logo and brand colors.

## Deploy to Vercel

1. Push to [shadenchehab/healthcare_app](https://github.com/shadenchehab/healthcare_app)
2. In Vercel → **Settings → Environment Variables**:
   - `DEVREV_APP_ID` — Plug Unique App ID
   - `DEVREV_AAT` — Application Access Token (optional; anonymous mode works with app ID only)
3. Deploy → `https://healthcare-app-navy.vercel.app` (or your project URL)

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
