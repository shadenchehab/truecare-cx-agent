# DevRev PluG setup — TrueCare CX (reuse this checklist)

Use this every time you wire PluG into a static/Vercel demo like **truecare-cx**.

## 1. Get credentials (DevRev)

1. Open **DevRev** → your dev org → **Settings** → **Plug** (or Computer / Plug widget).
2. Copy **Plug Unique App ID** (often starts with `DvRvSt…` or a `don:core:…` style id).
3. Optional: create an **Application Access Token (AAT)** with session scope for authenticated users.

**Common mistake:** DevRev’s embed snippet often appends `xlxendsDvRv` to the app id:

```text
...UTCw==xlxendsDvRv   ← delete everything from xlxendsDvRv onward
```

Correct id ends at `==` only. This repo strips that suffix in `api/lib/devrev.js` and in the browser. **Never paste your AAT into HTML** — use `DEVREV_AAT` in Vercel and let `/api/devrev/session` create the session.

## 2. Vercel env vars (project: `truecare-cx`)

| Variable | Required | Notes |
|----------|----------|--------|
| `DEVREV_APP_ID` | Yes | Plug Unique App ID |
| `DEVREV_AAT` | No | Only if you need logged-in sessions; skip for first test |

Steps:

1. [vercel.com](https://vercel.com) → project **truecare-cx** → **Settings** → **Environment Variables**
2. Add variables for **Production** (and Preview if needed)
3. **Deployments** → **Redeploy** → **uncheck** “Use existing Build Cache”

Verify after deploy:

```bash
curl -s https://truecare-cx.vercel.app/api/devrev/config
# expect: "configured": true and non-null app_id

curl -s https://truecare-cx.vercel.app/api/devrev/session
# expect: "anonymous": true OR "access_token" if AAT set
```

## 3. Fallback in repo (optional)

`public/config.json` → `plugAppId` — used only if Vercel has no `DEVREV_APP_ID`. Prefer env vars in production.

## 4. Local dev (API + PluG)

Static `python -m http.server` **does not** run `/api` routes. Use:

```bash
cd /path/to/truecare-cx-repo
cp .env.example .env   # fill DEVREV_APP_ID
npx vercel login
npx vercel link        # select project: truecare-cx
npx vercel dev
```

Open the URL `vercel dev` prints (not raw port 8080).

## 5. Confirm PluG on the page

1. Hard refresh (Cmd+Shift+R).
2. Look for **chat bubble bottom-right** or click **“Chat with CX Agent”**.
3. Open DevTools → **Console** — no `plugSDK` / `init` errors.
4. Click the example question — widget should open with text prefilled.

## 6. Allow your site in DevRev Plug settings (critical)

In **DevRev** → **Plug** → your widget → **Allowed domains** (or similar), add:

- `truecare-cx.vercel.app`
- `localhost` (for `vercel dev`)

Without this, `plug.js` loads but **no launcher appears** on your URL.

## 7. Troubleshooting

| Symptom | Fix |
|---------|-----|
| No bubble at all | Add domain to Plug allowed list; verify `/api/devrev/config` shows `configured: true` |
| Bubble but blank white panel | Remove `DEVREV_AAT` or fix expired AAT; use anonymous mode |
| Works locally, not on Vercel | Env vars on wrong project; redeploy without cache |
| `configured: false` in `/api/devrev/config` | Pull latest `main` (API now has built-in fallback app id) |
| Green button but chat empty | Domain not allowlisted in DevRev Plug |
| ESM warning in build | `package.json` must include `"type": "module"` |

## 8. Minimal integration pattern (copy-paste)

```html
<script src="https://plug-platform.devrev.ai/static/plug.js"></script>
<script>
  (function () {
    var APP_ID = 'YOUR_PLUG_APP_ID'; // or from /api/devrev/config
    function start(appId) {
      if (!appId || !window.plugSDK) return;
      window.plugSDK.init({ app_id: appId, enable_session_recording: false });
      window.plugSDK.onEvent(function (e) {
        if (e && e.type === 'ON_PLUG_WIDGET_READY') {
          window.plugSDK.toggleWidget(true);
        }
      });
    }
    fetch('/api/devrev/config')
      .then(function (r) { return r.json(); })
      .then(function (c) { start(c.app_id); });
  })();
</script>
```

**Do not** pass `session_token` until anonymous mode works.

## 9. Deploy without CLI

```bash
git push https://github.com/shadenchehab/truecare-cx.git main:main
```

Or Vercel dashboard → **truecare-cx** → Deployments → **Redeploy**.
