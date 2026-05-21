---
name: devrev-plug-setup
description: >-
  Set up DevRev PluG on static/Vercel demos (truecare-cx pattern). Use when
  PluG widget is missing, blank, or deploy/env issues; wiring plug.js, DEVREV_APP_ID,
  DEVREV_AAT, or /api/devrev routes.
---

# DevRev PluG setup (TrueCare CX pattern)

Follow `docs/PLUG_SETUP.md` in the repo. Summary for agents:

## Checklist

1. **App ID** — `DEVREV_APP_ID` in Vercel project **truecare-cx** (repo: `shadenchehab/truecare-cx`). Trim corrupted suffixes on paste.
2. **Redeploy** without build cache after env changes.
3. **Verify API:** `GET /api/devrev/config` → `configured: true`, `app_id` set.
4. **Allowed domains** — DevRev → Settings → Support → Plug → add `truecare-cx.vercel.app` and `localhost`.
5. **Anonymous first** — init with `{ app_id }` only; no `session_token` until bubble works.
6. **Local** — `npx vercel dev` (not static python server).
7. **UI** — inline `plugSDK.init` right after `plug.js`; CTA `#open-plug`.

## Code conventions (this repo)

- `api/lib/devrev.js` — `getPlugAppId()`, `createDevRevSession()`
- `api/devrev/config.js` — returns `app_id`
- `api/devrev/session.js` — optional AAT session
- `public/index.html` — plug.js + init
- `public/config.json` — `plugAppId` fallback only
- `package.json` — `"type": "module"`

## Fix order when widget missing

1. Fix env + redeploy
2. Remove bad `DEVREV_AAT` (blank panel)
3. Ensure `plug.js` loads and `init` runs with valid `app_id`
4. Show launcher on `ON_PLUG_WIDGET_READY`

Do not add session tokens until anonymous launcher is visible.
