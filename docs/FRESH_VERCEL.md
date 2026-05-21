# Fresh Vercel project (truecare-cx)

Use this after deleting the old Vercel project.

## 1. Push code to GitHub

Repo: **https://github.com/shadenchehab/truecare-cx**

From your machine (this folder):

```bash
cd /Users/shadenchehab/healthcare-app
git remote set-url origin https://github.com/shadenchehab/truecare-cx.git
git push -u origin main
```

If `truecare-cx` is empty, the first push creates `main`. If the remote already has history, pull or merge first.

## 2. Create a new Vercel project

1. [vercel.com/new](https://vercel.com/new) → **Import** `shadenchehab/truecare-cx`
2. **Project name:** `truecare-cx` (restores `truecare-cx.vercel.app`)
3. **Framework Preset:** Other (no build command needed)
4. **Root Directory:** `.` (repo root — keeps `api/` + `public/`)
5. Leave **Build Command** empty; `vercel.json` sets `outputDirectory` to `public`
6. Click **Deploy** (first deploy may work without env vars — app id is in `config.json`)

## 3. Environment variables

**Settings → Environment Variables** → apply to **Production**, **Preview**, **Development**:

| Name | Required | Value |
|------|----------|--------|
| `DEVREV_APP_ID` | Yes | Plug Unique App ID from DevRev |
| `DEVREV_AAT` | No | Skip on first test (anonymous PluG) |

Import from local `.env` or paste manually. Then **Deployments → Redeploy** (uncheck build cache).

## 4. DevRev allowed domains

**DevRev → Plug → your widget → Allowed domains:**

- `truecare-cx.vercel.app`
- `localhost`

Without this, the page loads but the chat bubble does not appear.

## 5. Verify

```bash
curl -s https://truecare-cx.vercel.app/api/devrev/config
curl -s https://truecare-cx.vercel.app/api/devrev/session
```

Open the site → hard refresh → chat bubble or **Chat with CX Agent**.

## 6. Local dev (optional)

```bash
npx vercel login
npx vercel link    # pick project truecare-cx
npx vercel dev
```

Use the URL `vercel dev` prints (not `python -m http.server` — that skips `/api`).
