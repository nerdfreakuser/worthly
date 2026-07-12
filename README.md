# Worthly — Price life in hours, not dollars

A modern, AdSense-ready passive-income web app: free **time-to-money** calculators + SEO guides, Firebase backend, set-and-forget hosting.

> **Honest note:** No website *guarantees* monthly income. Traffic, AdSense approval, and RPM vary. Worthly is built on a proven model (high-intent free tools + content + display ads) and structured to maximize your odds — not magic.

## What you get

| Piece | Why it earns |
|--------|----------------|
| **6 free tools** | High-intent searches (hourly rate, freelance pricing, raise calculator, subscription audit…) |
| **Shared “true hourly rate” brain** | Sticky UX → return visits → more ad impressions |
| **SEO guides** | Indexable content for long-tail traffic + AdSense “valuable content” bar |
| **Labeled ad slots** | Banner, in-article, sidebar — policy-friendly placeholders until you connect AdSense |
| **Firebase** | Hosting, Analytics, Firestore (contact + tool stats) |
| **Compliance pages** | About, Contact, Privacy, Terms, `ads.txt`, `robots.txt`, `sitemap.xml` |

### Tools

1. **True Hourly Rate** — salary after tax, commute, breaks, benefits, expenses  
2. **Purchase → Hours** — any price as life-hours + verdict thresholds  
3. **Subscription Drain** — stack audit ranked by hours/year  
4. **Side Hustle Break-Even** — profit + opportunity cost vs job rate  
5. **Raise Impact Simulator** — take-home, luxuries, vacation-days equivalent  
6. **Freelance Rate Lab** — reverse-engineer hourly / day / project rates  

## Quick start

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Firebase setup (backend)

1. Create a project at [Firebase Console](https://console.firebase.google.com).
2. Enable **Hosting**, **Firestore**, and **Analytics** (optional but recommended).
3. Copy web app config into `.env` (see `.env.example`):

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

4. Deploy rules & hosting:

```bash
npm i -g firebase-tools
firebase login
firebase use --add   # select your project; update .firebaserc
firebase deploy
```

Or: `npm run build` then `firebase deploy --only hosting`.

**Without Firebase:** the site still works fully offline for tools (localStorage). Contact form queues messages locally; stats stay local.

## Google AdSense (passive ads)

### Before you apply

- Deploy on a **real domain** (not only Firebase default if you can help it).
- Site must have: useful content, About, Contact, Privacy, Terms (all included).
- Put your publisher line in `public/ads.txt` after approval.
- Traffic helps approval — share tools, post guides, light SEO.

### After approval

1. Uncomment the AdSense script in `index.html` and set your `ca-pub-…` client.
2. Create ad units (display / in-article / sidebar).
3. Set env vars:

```env
VITE_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_SLOT_BANNER=1234567890
VITE_ADSENSE_SLOT_INARTICLE=1234567890
VITE_ADSENSE_SLOT_SIDEBAR=1234567890
```

4. Rebuild and redeploy. Placeholders auto-swap to live ads.

### Policy-friendly design (already baked in)

- Ads labeled “Advertisement”
- Not mixed into calculator results as “answers”
- Original tools + articles (not scraped thin content)
- Clear navigation and mobile layout
- No fake “click here” on ad areas

## Growth playbook (set and forget + light SEO)

1. **Week 1:** Deploy, submit sitemap in Google Search Console, fix domain/`sitemap.xml` URLs.  
2. **Ongoing:** Add 1 guide/month targeting a keyword (e.g. “average true hourly rate by salary”).  
3. **Share:** Post tool screenshots on Reddit/TikTok/X with genuine value (no spam).  
4. **Optional stack:** Cloudflare in front of Firebase; later Media.net / Ezoic if traffic scales.  
5. **Affiliate layer (optional):** After traffic exists, add *clearly disclosed* broker/tool links in guides — never replace core free tools.

Typical tool-site RPMs are often in the low dollars per thousand pageviews; income scales with **search traffic**, not with hoping. Treat “guaranteed” claims elsewhere as marketing — your edge is product quality + consistency.

## Stack

- Vite + React 19 + TypeScript  
- Tailwind CSS v4  
- React Router  
- Framer Motion  
- Recharts  
- Firebase (Hosting, Firestore, Analytics)  
- Lucide icons  

## Project layout

```
src/
  components/   Layout, ads, hourglass, form fields
  context/      Shared true-hourly rate (localStorage)
  data/         Tools + guides content
  lib/          Calculations + Firebase
  pages/        Routes (tools, guides, legal)
public/         ads.txt, robots.txt, sitemap.xml
```

## License

Private project — use and monetize as your own product.
