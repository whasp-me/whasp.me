# WHASP.ME

Plan events with your squad — golf trips, fantasy drafts, bachelor parties & more.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:5173)
npm run dev
```

---

## Deploy to Vercel (Recommended — Free)

### Option A: CLI (fastest)
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Option B: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/whasp-me.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Leave all settings as default — Vercel auto-detects Vite
5. Click **Deploy** → you'll get a URL like `whasp-me.vercel.app` in ~60 seconds

### Custom Domain (whasp.me)
1. Buy `whasp.me` on Namecheap / Cloudflare / Google Domains (~$10/yr)
2. In Vercel project → **Settings → Domains** → add `whasp.me`
3. Update your domain's DNS with the records Vercel gives you
4. Done — HTTPS is automatic

---

## PWA Install Instructions (for your squad)

**iPhone:**
1. Open `whasp.me` in Safari
2. Tap the Share button (box with arrow)
3. Scroll down → **Add to Home Screen**
4. Tap **Add** — app icon appears on home screen

**Android:**
1. Open `whasp.me` in Chrome
2. Tap the 3-dot menu → **Add to Home Screen**
3. Or Chrome will auto-prompt with a banner

---

## App Icons (required before launch)

The app needs icon files at:
- `public/icons/icon-192.png` — 192×192px
- `public/icons/icon-512.png` — 512×512px  
- `public/apple-touch-icon.png` — 180×180px

**Quick way:** Use [PWABuilder](https://www.pwabuilder.com/imageGenerator) — upload a square logo, it generates all sizes.

Design: Gold **W** on black background (`#e8c84a` on `#0a0a0a`) to match the app.

---

## Project Structure

```
whasp-me/
├── public/
│   ├── favicon.svg          ← Browser tab icon
│   ├── apple-touch-icon.png ← iOS home screen icon (you supply)
│   └── icons/
│       ├── icon-192.png     ← PWA icon (you supply)
│       └── icon-512.png     ← PWA icon (you supply)
├── src/
│   ├── App.jsx              ← Main app component
│   ├── main.jsx             ← React entry point
│   └── index.css            ← Global styles
├── index.html               ← HTML shell
├── vite.config.js           ← Vite + PWA config
├── vercel.json              ← Vercel deployment config
├── package.json
└── .gitignore
```
