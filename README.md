# E-Commas Frontend

The web storefront and dashboard for the E-Commas e-commerce platform. It talks to a real backend API, so you need the URL of a running API to use it.

**Stack:** React 19 · Vite 8 · Tailwind CSS 4 · React Router 7 · TanStack Query 5 · Axios

---

## Contents

1. [Requirements](#1-requirements)
2. [Clone the project](#2-clone-the-project)
3. [Configure the environment](#3-configure-the-environment)
4. [Run it locally](#4-run-it-locally)
5. [Build for production](#5-build-for-production)
6. [Deploy](#6-deploy)
7. [Project structure](#7-project-structure)
8. [Troubleshooting](#8-troubleshooting)

---

## 1. Requirements

| Tool    | Version                          | Check with      |
| ------- | -------------------------------- | --------------- |
| Node.js | **20.19+** or **22.12+** (24 LTS works) | `node -v` |
| npm     | 10+ (comes with Node)            | `npm -v`        |
| Git     | any recent version               | `git --version` |

You also need the **URL of the backend API** (local or production).

## 2. Clone the project

```bash
git clone https://github.com/Derrick-MUGISHA/e-commas-frontend.git
cd e-commas-frontend
npm install
```

Use `npm ci` instead of `npm install` if you want the exact versions from `package-lock.json` (recommended on servers and CI).

## 3. Configure the environment

The app reads one variable, the address of the backend API:

| Variable            | Required | Description                                  |
| ------------------- | -------- | -------------------------------------------- |
| `VITE_API_BASE_URL` | yes      | Base URL of the API, e.g. `https://api.example.com/api` |

Create your local `.env` from the example file and edit it:

```bash
cp .env.example .env
```

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Notes:

- `.env` is ignored by Git. Never commit real URLs or secrets.
- Vite embeds `VITE_*` variables into the JavaScript **at build time**. Anything in them is visible to the public, and if you change the value you must rebuild (or restart `npm run dev`).

## 4. Run it locally

```bash
npm run dev
```

Open <http://localhost:5173>. The page reloads automatically when you edit files in `src/`.

Other scripts:

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Starts the development server with hot reload      |
| `npm run build`   | Builds the production site into `dist/`            |
| `npm run preview` | Serves the `dist/` build locally to test it        |
| `npm run lint`    | Checks the code with ESLint                        |

To open the dev server to other devices on your network: `npm run dev -- --host`.

## 5. Build for production

```bash
npm run build
npm run preview   # optional: test the build at http://localhost:4173
```

The result is a static site in `dist/` (HTML, JS, CSS, images). It can be hosted on any static host or web server; no Node.js server is needed at runtime.

## 6. Deploy

Whatever host you choose, there are three things to get right:

1. **Set `VITE_API_BASE_URL`** in the host's environment variables *before* the build runs.
2. **Rewrite all routes to `index.html`.** The app uses `BrowserRouter`, so URLs like `/account/orders` exist only in the browser. Without a rewrite, refreshing such a page gives a 404.
3. **Configure the backend for cookies.** The API keeps the session in httpOnly cookies and the frontend sends them with `withCredentials: true`. The backend must:
   - allow your frontend's domain in CORS (`Access-Control-Allow-Origin: https://your-frontend.com`, not `*`)
   - send `Access-Control-Allow-Credentials: true`
   - if the frontend and API are on different domains, set cookies with `SameSite=None; Secure` (HTTPS required)

### Option A: Vercel (recommended)

1. Push the project to GitHub.
2. On [vercel.com](https://vercel.com) choose **Add New → Project** and import the repository.
3. Vercel detects Vite. Keep the defaults:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Under **Environment Variables** add `VITE_API_BASE_URL`.
5. Add a `vercel.json` at the project root for the route rewrite:

   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

6. Click **Deploy**. Every push to `main` will deploy again automatically.

Using the CLI instead:

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Option B: Netlify

1. On [netlify.com](https://netlify.com) choose **Add new site → Import an existing project** and pick the repository.
2. Build command: `npm run build` · Publish directory: `dist`.
3. Under **Site configuration → Environment variables** add `VITE_API_BASE_URL`.
4. Add the file `public/_redirects` for the route rewrite:

   ```
   /*    /index.html   200
   ```

5. Deploy.

### Option C: Your own server (Nginx)

Build on your machine or the server:

```bash
git clone https://github.com/Derrick-MUGISHA/e-commas-frontend.git
cd e-commas-frontend
npm ci
echo "VITE_API_BASE_URL=https://api.example.com/api" > .env
npm run build
sudo mkdir -p /var/www/e-commas
sudo cp -r dist/* /var/www/e-commas/
```

Nginx site config, e.g. `/etc/nginx/sites-available/e-commas`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /var/www/e-commas;
    index index.html;

    # Send every route to the React app
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache built assets for a long time (their file names change on every build)
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable it and add HTTPS:

```bash
sudo ln -s /etc/nginx/sites-available/e-commas /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d your-domain.com   # free HTTPS certificate
```

To update later:

```bash
git pull && npm ci && npm run build && sudo cp -r dist/* /var/www/e-commas/
```

### After deploying: checklist

- [ ] The home page loads and products appear (the API URL is correct)
- [ ] Refreshing a deep page such as `/account` does not return 404 (rewrites work)
- [ ] You can log in and stay logged in after a refresh (cookies and CORS work)
- [ ] The browser console shows no CORS or mixed-content errors (use HTTPS for both frontend and API)

## 7. Project structure

```
src/
├── api/          # Axios calls to the backend, one folder per resource
│   └── config/   # Axios instance: base URL, cookies, automatic token refresh
├── components/   # Reusable UI pieces grouped by feature (ui/, products/, orders/ …)
├── data/         # Static content: navigation, footer, page text
├── hooks/        # React Query hooks (useProducts, useCart, useAuth …)
├── layout/       # Page shells for the shop and the dashboard
├── pages/        # One component per route (auth/, account/, dashboard/, info/)
├── utils/        # Formatting and payment helpers
├── App.jsx       # Routes
└── main.jsx      # Entry point: router + React Query provider
```

## 8. Troubleshooting

| Problem | Fix |
| ------- | --- |
| Requests go to `undefined/...` | `VITE_API_BASE_URL` is missing. Create `.env` and restart `npm run dev`, or set the variable on the host and redeploy. |
| CORS error in the console | Add the frontend's exact origin to the backend's CORS list and enable credentials. |
| Logged out after every refresh | Cookies are blocked: the backend must use `SameSite=None; Secure` across domains, and both sites must use HTTPS. |
| 404 when refreshing a page | Add the rewrite to `index.html` (see [Deploy](#6-deploy)). |
| `npm install` fails or Vite will not start | Upgrade Node.js to 20.19+ or 22.12+. |
| Port 5173 is taken | `npm run dev -- --port 3000` |
