# Upload `.env` to Vercel (truecare-cx)

## Option A — Import file (easiest)

1. Open [Vercel Dashboard](https://vercel.com/dashboard) → project **truecare-cx**
2. **Settings** → **Environment Variables**
3. Click **Import .env** (or **Add** → paste from file)
4. Select the `.env` file in this repo root (same folder as `package.json`)
5. Apply to **Production**, **Preview**, and **Development**
6. **Save** → **Deployments** → **Redeploy** (uncheck build cache)

## Option B — CLI (after `vercel login`)

```bash
cd /path/to/repo
npx vercel link          # choose truecare-cx
npx vercel env pull      # optional: download existing
```

Add each variable:

```bash
npx vercel env add DEVREV_APP_ID production
npx vercel env add DEVREV_AAT production
```

Paste values when prompted.

## Variables in `.env`

| Name | Purpose |
|------|---------|
| `DEVREV_APP_ID` | Plug Unique App ID — **required** |
| `DEVREV_AAT` | Application Access Token (Plug Tokens) — **required** |
| `DEVREV_USER_REF` | Optional demo user for `auth-tokens.create` |
| `DEVREV_ACCOUNT_REF` | Optional demo account |
| `DEVREV_WORKSPACE_REF` | Optional demo workspace |

## Verify after redeploy

```bash
curl -s https://truecare-cx.vercel.app/api/devrev/config
# "configured": true

curl -s https://truecare-cx.vercel.app/api/devrev/session
# "success": true and "access_token" present
```

## Security

- `.env` is in `.gitignore` — do not commit it
- Rotate AAT in DevRev if exposed
