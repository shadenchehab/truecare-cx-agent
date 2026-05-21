# DevRev PluG setup — TrueCare CX

Follow [Identify your users with Plug](https://developer.devrev.ai/sdks/web/user-identity).

## Flow (correct)

1. **Server** calls `POST https://api.devrev.ai/auth-tokens.create` with your **AAT** and `rev_info`.
2. **Browser** loads `plug.js`, gets `access_token` from `/api/devrev/session`, then:

```javascript
window.plugSDK.init({
  app_id: '<your_unique_app_id>',
  session_token: '<access_token from server>'
});
```

3. DevRev renders the **PluG launcher** (bottom-right). There is no custom chat button in this repo.

## 1. DevRev credentials

1. **Plug Unique App ID** — DevRev → Settings → Plug.
2. **Application Access Token (AAT)** — DevRev → **Settings → Support → Plug Tokens** → New token.

Use the **full** Unique App ID from Plug settings (including `xlxendsDvRv` when DevRev shows it). Trimming that suffix causes `rev-users.identify` **400** (`invalid setting id`).

**Never put the AAT in HTML or client JavaScript.**

## 2. Credentials in code (no Vercel env vars)

Edit **`api/lib/devrev.credentials.js`** (copy from `devrev.credentials.example.js`):

```javascript
export const PLUG_APP_ID = '...';  // full widgetAppId from DevRev (keep xlxendsDvRv if present)
export const PLUG_AAT = '...';     // Plug Tokens — server only
```

Demo user/account/workspace: **`public/config.json`** → `revInfo`.

Redeploy after changing credentials.

Verify:

```bash
curl -s https://truecare-cx.vercel.app/api/devrev/session
# expect: "success": true and "access_token": "..."
```

## 3. Allowed domains (why playground works but TrueCare may not)

The [playground-template](https://github.com/Dario-Soria-devrev/playground-template) on `playground-template-nine.vercel.app` uses **its own** `widgetAppId` per customer JSON — each Plug app has a **separate** allowed-domain list in DevRev.

TrueCare uses **your** Plug app (`1LLQGJVlrr` org). You must add **your** deploy URLs to **that** Plug setting — not copy playground’s domains.

DevRev → Plug → **Allowed domains** (for your TrueCare App ID):

- `truecare-cx.vercel.app`
- `localhost`, `localhost:3456`, `http://localhost:3456`
- Any Netlify/custom domain you deploy to

Playground pattern: `init({ app_id: widgetAppId })` from `config.json` only — no session API required for the launcher. Session (`/api/devrev/session`) is optional for `adam@demo.com`.

## 4. Demo user (`rev_info`)

Defaults live in `public/config.json` → `revInfo`. The API builds the same shape as the [auth-tokens.create](https://developer.devrev.ai/sdks/web/user-identity) example.

## 5. Local dev

```bash
cp .env.example .env   # DEVREV_APP_ID + DEVREV_AAT
npx vercel dev
```

## 6. Troubleshooting

| Symptom | Fix |
|---------|-----|
| Yellow error on page | Set `PLUG_AAT` in `devrev.credentials.js`, redeploy |
| `/api/devrev/session` 401 | Regenerate AAT in Plug Tokens |
| No PluG bubble | Add Vercel URL to Plug allowed domains |
| `rev-users.identify` 400 | Use full `widgetAppId` (with `xlxendsDvRv`); do not strip the suffix |
