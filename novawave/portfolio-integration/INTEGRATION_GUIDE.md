# Portfolio Integration & Deployment Guide — NovaWave

This folder contains everything needed to deploy **NOVAWAVE — The Creator Club** to a dedicated public URL and add the project card to your existing portfolio at **https://dakshit-creator-studio.embarko.app** without modifying or risking your existing site.

> **Transparency Note:** Your hosted portfolio source at `dakshit-creator-studio.embarko.app` is hosted externally on Embarko and is not present in the local workspace (`portfolio-under-construction--main`, which contains your `dakshit.xyz` Under Construction page). Therefore, your hosted portfolio was not modified directly, and your local `dakshit.xyz` files were left completely untouched.

---

## Step 1: Deploy NovaWave to a Dedicated Public URL

### Option A — Deploy via Vercel (Fastest, Free, Automatic HTTPS)
```bash
cd novawave
npx vercel --prod
```
Recommended project name: `novawave-creator-club` (gives `https://novawave-creator-club.vercel.app`).

### Option B — Deploy via Netlify Drop (Zero CLI)
1. Run `cd novawave && npm run build` (already built in `novawave/dist/`).
2. Drag and drop the `novawave/dist/` folder onto https://app.netlify.com/drop.
3. Copy your public `.netlify.app` URL.

### Option C — Deploy via Cloudflare Pages
```bash
cd novawave
npm run build
npx wrangler pages deploy dist --project-name=novawave-creator-club
```

### Option D — Host as a Subroute on `dakshit.xyz/novawave/`
Because `novawave/vite.config.ts` uses `base: './'`, you can copy the contents of `novawave/dist/` into a `/novawave` folder in your GitHub Pages repository so it serves cleanly at `https://dakshit.xyz/novawave/`.

---

## Step 2: Add the Project Card to `dakshit-creator-studio.embarko.app`

1. **Copy the thumbnail:** Copy `portfolio-integration/novawave-thumbnail.jpg` into your Embarko portfolio's `public/images/` (or `assets/`) directory.
2. **Add the card under "Websites Built" / Selected Work:**
   - If your portfolio is **React / Next.js / Vite**, import and render `PortfolioProjectCard.tsx` passing your deployed `liveUrl`.
   - If your portfolio is **HTML / CSS**, paste `portfolio-card-snippet.html` directly into your projects grid and update the `href` on `.nw-portfolio-card__cta` to your deployed NovaWave URL.
3. **Verify card details:**
   - **Title:** `NovaWave — Creator Rewards Platform`
   - **Label:** `Self-Initiated Concept / Demo` (clearly non-client work)
   - **Button:** Prominent `Live Preview` button opening the deployed NovaWave URL in a new tab.
