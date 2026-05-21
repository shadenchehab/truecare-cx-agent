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

Trim corrupted app id suffix if DevRev pasted `xlxendsDvRv` after `==`.

**Never put the AAT in HTML or client JavaScript.**

## 2. Vercel env vars

| Variable | Required | Notes |
|----------|----------|--------|
| `DEVREV_APP_ID` | Yes | Plug Unique App ID |
| `DEVREV_AAT` | Yes | Application Access Token |
| `DEVREV_USER_REF` | No | Default `patient@serenahealth.demo` |
| `DEVREV_ACCOUNT_REF` | No | Default `serenahealth.demo` |
| `DEVREV_WORKSPACE_REF` | No | Default `serena-health-app` |

Redeploy after changing env vars (uncheck build cache).

Verify:

```bash
curl -s https://truecare-cx.vercel.app/api/devrev/session
# expect: "success": true and "access_token": "..."
```

## 3. Allowed domains

DevRev → Plug → **Allowed domains**:

- `truecare-cx.vercel.app`
- `localhost`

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
| Yellow error on page | Set `DEVREV_AAT`, redeploy |
| `/api/devrev/session` 401 | Regenerate AAT in Plug Tokens |
| No PluG bubble | Add Vercel URL to Plug allowed domains |
| Bad app id | Remove `xlxendsDvRv` from pasted id |
