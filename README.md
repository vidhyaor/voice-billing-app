# Voice Billing UI

React + TypeScript + Vite frontend for the Voice Billing API.

## Environment files

| File | Command | API URL | Committed |
|------|---------|---------|-----------|
| `.env.development` | `yarn dev` | `/api/v1` → local proxy | Yes |
| `.env.production` | `npm run build` | Render API (live) | Yes |
| `.env.local` | `yarn dev` overrides | Your choice | **No** (gitignored) |

### Local development (default)

```bash
npm install
yarn dev
```

- App: http://localhost:3000/login
- Uses `.env.development` + optional `.env.local`
- API proxied to `http://localhost:5000`

### Local overrides (optional)

For machine-specific settings without changing shared dev config:

```bash
cp .env.local.example .env.local
```

Examples in `.env.local.example`:
- Point at **local API** (default): `VITE_API_BASE_URL=/api/v1`
- Point at **production API** while running locally: full Render URL

### Production build

```bash
npm run build    # loads .env.production
npm run preview  # test production build locally
```

---

## Free deployment (Render Static Site)

Both API and frontend can use Render’s **free** tier.

| Service | Render type | Plan |
|---------|-------------|------|
| API | Web Service | Free (`voice-billing-api`) |
| Frontend | Static Site | Free (`voice-billing-ui`) |

### 1. Deploy frontend

1. Push this repo to GitHub.
2. Render → **New** → **Blueprint** → connect repo.
3. `render.yaml` sets:
   - `plan: free`
   - `buildCommand: npm install && npm run build`
   - `staticPublishPath: dist`
   - SPA rewrites (`/*` → `index.html`)
4. Build uses **`.env.production`** automatically — no dashboard env vars required.

### 2. Set CORS on API

After frontend is live, open **voice-billing-api** → **Environment**:

```
CORS_ORIGIN=https://voice-billing-ui.onrender.com
```

Use your exact frontend URL. Redeploy the API.

### 3. Register & login

```bash
curl -X POST https://voice-billing-api.onrender.com/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@shop.com","password":"password123"}'
```

Login: `https://voice-billing-ui.onrender.com/login`

### URLs

| | URL |
|---|-----|
| API | `https://voice-billing-api.onrender.com/api/v1` |
| Health | `https://voice-billing-api.onrender.com/api/v1/health` |
| Frontend login | `https://voice-billing-ui.onrender.com/login` |

> Free tier: services sleep after ~15 min idle; first request may take 30–60s.

---

## Verify environment in app

Open **Settings** in the sidebar — shows **Environment** and **API Base URL** for the current build.
