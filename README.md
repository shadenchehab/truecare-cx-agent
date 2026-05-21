# TrueCare CX Demo

Minimal demo page for **Serena Health**: use case, KB articles, and **DevRev PluG** widget. TrueCare logo and brand colors.

**Repository:** [github.com/shadenchehab/truecare-cx](https://github.com/shadenchehab/truecare-cx)  
**Production:** https://truecare-cx.vercel.app

```bash
git clone https://github.com/shadenchehab/truecare-cx.git
cd truecare-cx
cp api/lib/devrev.credentials.example.js api/lib/devrev.credentials.js
# edit PLUG_APP_ID and PLUG_AAT
npx vercel dev
```

## Fresh Vercel project?

See **[docs/FRESH_VERCEL.md](docs/FRESH_VERCEL.md)** — recreate `truecare-cx` on Vercel after deleting the old project.

## PluG not showing?

See **[docs/PLUG_SETUP.md](docs/PLUG_SETUP.md)** — step-by-step checklist (env vars, redeploy, verify API, anonymous mode).

## Credentials (in code, not Vercel env)

1. Copy `api/lib/devrev.credentials.example.js` → `api/lib/devrev.credentials.js`
2. Paste **Plug App ID** and **AAT** from DevRev ([user identity](https://developer.devrev.ai/sdks/web/user-identity))
3. Push to GitHub — no Vercel environment variables required

Optional local `.env` is not used by the app anymore.

## Deploy on Vercel (truecare-cx project)

1. [vercel.com/new](https://vercel.com/new) → import **shadenchehab/truecare-cx**
2. Ensure `api/lib/devrev.credentials.js` is committed with your values
3. Push to `main` — Vercel redeploys automatically

## Local preview

From this repo folder:

```bash
npx vercel dev
```

Link the CLI to the right project (first time only):

```bash
npx vercel login
npx vercel link
```

When prompted, choose the **truecare-cx** Vercel project.

Deploy from CLI:

```bash
npx vercel --prod
```

Static only (no PluG API — widget needs `/api`):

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
package.json      # "type": "module" for ESM API routes
```
