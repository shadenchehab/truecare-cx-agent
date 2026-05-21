# TrueCare CX Demo

Minimal demo page for **Serena Health**: use case, KB articles, and **DevRev PluG** widget. TrueCare logo and brand colors.

**Repository:** [github.com/shadenchehab/truecare-cx](https://github.com/shadenchehab/truecare-cx)  
**Production:** https://truecare-cx.vercel.app

```bash
git clone https://github.com/shadenchehab/truecare-cx.git
cd truecare-cx
cp .env.example .env   # add DEVREV_APP_ID
npx vercel dev
```

## Fresh Vercel project?

See **[docs/FRESH_VERCEL.md](docs/FRESH_VERCEL.md)** — recreate `truecare-cx` on Vercel after deleting the old project.

## PluG not showing?

See **[docs/PLUG_SETUP.md](docs/PLUG_SETUP.md)** — step-by-step checklist (env vars, redeploy, verify API, anonymous mode).

## Vercel env vars

Copy credentials into **`.env`** (gitignored), then import into Vercel: **[docs/VERCEL_ENV.md](docs/VERCEL_ENV.md)**.

## Deploy on Vercel (truecare-cx project)

1. In [Vercel Dashboard](https://vercel.com/dashboard), open the **truecare-cx** project linked to this repo.
2. **Settings → Environment Variables:**
   - `DEVREV_APP_ID` — Plug Unique App ID (overrides `plugAppId` in `config.json`)
   - `DEVREV_AAT` — Application Access Token (**required** — [user identity](https://developer.devrev.ai/sdks/web/user-identity))
3. **Deployments** → latest → **⋯** → **Redeploy** (uncheck build cache if you changed env vars).

Or push to GitHub `main` on `truecare-cx` — Vercel redeploys automatically.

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
