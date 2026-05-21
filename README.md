# TrueCare CX Agent Demo

Demo page for **TrueCare** with DevRev **PluG** (anonymous widget). Computer UI layout, hero image, and use-case card.

**Repository:** [github.com/shadenchehab/truecare-cx-agent](https://github.com/shadenchehab/truecare-cx-agent)

## Quick start (local)

```bash
git clone https://github.com/shadenchehab/truecare-cx-agent.git
cd truecare-cx-agent
npm run dev
```

Open **http://localhost:3456**

PluG uses `widgetAppId` from `public/config.json` (no server session required for the launcher).

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) → import **shadenchehab/truecare-cx-agent**
2. Framework: **Other** (static `public/` + optional `api/` routes)
3. Deploy — production URL will be shown (e.g. `truecare-cx-agent.vercel.app`)
4. In **DevRev → Plug → Allowed domains**, add your Vercel hostname

## PluG setup

See **[docs/PLUG_SETUP.md](docs/PLUG_SETUP.md)** — App ID, allowed domains, troubleshooting.

## Optional: identified users (adam@demo.com)

For server sessions, copy credentials locally (never committed):

```bash
cp api/lib/devrev.credentials.example.js api/lib/devrev.credentials.js
# Edit PLUG_APP_ID and private PLUG_AAT
```

## Edit content

`public/config.json` — customer name, use case, `widgetAppId`.

## Structure

```
public/              # Static site (index.html, config.json, assets)
api/                 # Optional Vercel serverless (session API)
scripts/dev-server.mjs
vercel.json
```
