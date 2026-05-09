# RK Advertising — Official Website

> **Version:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Framer Motion

A complete, production-ready marketing website for **RK Advertising**, Noida's trusted printing and advertising firm since 1996.

---

## Project Overview

| Item | Detail |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS with custom brand theme |
| UI Components | shadcn/ui + Radix UI primitives |
| Animation | Framer Motion |
| Icons | Lucide React |
| Forms | React Hook Form + Zod |
| Email | Resend (free tier) |
| Images | Next/Image with Unsplash placeholders |
| Deploy Target | Vercel (recommended) |

**Pages:** Home · Services (13 detailed) · Portfolio (filterable gallery) · About · Contact · 404

---

## Local Setup

### Prerequisites
- Node.js **≥ 18.17** — check with `node -v`
- npm ≥ 9 or pnpm ≥ 8

### Steps

```bash
# 1. Clone or unzip the project
git clone https://github.com/YOUR_USERNAME/rk-advertising.git
cd rk-advertising

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Then open .env.local and fill in your values (see below)

# 4. Run development server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

> The site works without any environment variables in dev mode — the contact form will save leads to `leads.json` locally.

---

## Environment Variables

Open `.env.local` and set:

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | For email | Get a free API key at [resend.com](https://resend.com). Free plan: 3000 emails/month. |
| `CONTACT_EMAIL` | For email | The email address that receives quote notifications (owner's Gmail). |
| `FROM_EMAIL` | For email | The "from" address. For testing use `onboarding@resend.dev`. For production, verify your domain at Resend and use `noreply@yourdomain.com`. |
| `NEXT_PUBLIC_SITE_URL` | SEO | Full URL of your live site, e.g. `https://rkadvertisingnoida.com` (no trailing slash). |

Without `RESEND_API_KEY`, leads are still saved to `leads.json` in the project root — you can check it manually.

---

## How to Swap Placeholder Content

### Text content
| What to change | File |
|---|---|
| Phone, email, address, hours | `lib/site-config.ts` — **single source of truth** |
| Services (names, descriptions, materials, turnaround) | `lib/services.ts` |
| Portfolio projects | `lib/portfolio.ts` |
| Testimonials | `lib/testimonials.ts` |
| FAQ answers | `lib/faqs.ts` |
| Hero headline / subheading | `components/Hero.tsx` |
| About / founder story copy | `app/about/page.tsx` |

### Images
All placeholder images use Unsplash URLs. Replace them by:
1. Adding your real photos to `public/images/` (see naming convention below)
2. Updating the `src` value in the relevant data file

**Placeholder URLs used (for reference when swapping):**
- Hero collage: `unsplash.com/photo-1558618666`, `1617957743089`, `1572021335469`, `1544816155`
- Services sections: each service in `lib/services.ts` has a 3-item `images` array
- Portfolio grid: each item in `lib/portfolio.ts` has an `image` field
- About page: `unsplash.com/photo-1504384308090`, `1522071820081`

---

## How to Add Real Photos

1. Export photos as **WebP** at:
   - Hero images: `1200×900` px
   - Service section images: `800×600` px
   - Portfolio thumbnails: `600×600` px (square)
   - About/team: `1200×800` px

2. Name files clearly: `flex-banner-shopfront.webp`, `glow-sign-retail.webp`, etc.

3. Place in `public/images/`

4. Update `src` values in `lib/services.ts` or `lib/portfolio.ts`:
   ```ts
   images: ["/images/flex-banner-shopfront.webp", ...]
   ```

5. Always write a descriptive `alt` text — it helps SEO and accessibility.

---

## Deployment Guide

### Option 1 — Vercel (Recommended, Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Next.js
4. Add environment variables in **Settings → Environment Variables**
5. Click **Deploy** — your site is live in ~2 minutes

### Option 2 — Netlify

1. Push to GitHub
2. Netlify → **Add new site** → Import from Git
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Install the [Netlify Next.js plugin](https://docs.netlify.com/integrations/frameworks/next-js/) for full App Router support
6. Add env vars in **Site configuration → Environment variables**

### Option 3 — Self-hosted VPS (Ubuntu)

```bash
# On your server
git clone https://github.com/YOUR_USERNAME/rk-advertising.git
cd rk-advertising
npm install
npm run build

# Start (keep alive with PM2)
npm install -g pm2
pm2 start npm --name rk-advertising -- start
pm2 save && pm2 startup

# Nginx reverse proxy config
# /etc/nginx/sites-available/rkadvertising
server {
    listen 80;
    server_name rkadvertisingnoida.com www.rkadvertisingnoida.com;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable HTTPS with Let's Encrypt
sudo certbot --nginx -d rkadvertisingnoida.com -d www.rkadvertisingnoida.com
```

---

## Custom Domain Setup

### On Vercel:
1. **Project Settings → Domains** → Add `rkadvertisingnoida.com`
2. Vercel shows you two DNS records to add
3. Log into your domain registrar (GoDaddy / Hostinger / BigRock)
4. Add an **A record**: `@` → `76.76.19.61` (Vercel IP shown in dashboard)
5. Add a **CNAME record**: `www` → `cname.vercel-dns.com`
6. Wait 10–30 minutes for DNS propagation
7. Vercel auto-provisions a free SSL certificate

Domain suggestions:
- `rkadvertisingnoida.com` (~₹700/year at Hostinger)
- `rkadvertising.in` (~₹600/year at GoDaddy)

---

## Updating Phone Number / WhatsApp

All contact details live in **one file**: `lib/site-config.ts`

Change `phone`, `whatsapp`, and `email` there — the update propagates to:
- Navbar utility bar
- Hero CTA button
- Footer
- Contact page cards
- WhatsApp floating button
- JSON-LD schema
- Email templates

---

## Going Live Checklist

- [ ] Replace all Unsplash placeholder images with real shop photos
- [ ] Update testimonials in `lib/testimonials.ts` with real client quotes
- [ ] Set `RESEND_API_KEY` and `CONTACT_EMAIL` in production env vars
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your live domain
- [ ] Generate a real `og-image.png` (1200×630 px) in `public/`
- [ ] Generate `favicon.ico` from the SVG at [favicon.io](https://favicon.io) and place in `public/`
- [ ] Submit site to [Google Search Console](https://search.google.com/search-console)
- [ ] Create / claim [Google My Business](https://business.google.com) listing with live URL
- [ ] Uncomment GA4 script in `app/layout.tsx` and add your Measurement ID
- [ ] Update `public/sitemap.xml` dates after going live

---

## Assumptions Made

1. **Domain name** — used `rkadvertisingnoida.com` as placeholder. Update `NEXT_PUBLIC_SITE_URL` and `sitemap.xml` with the actual domain.
2. **Google Maps embed** — uses approximate coordinates for Sector-10, Noida. For a precise pin, get the embed URL from Google Maps after finding the exact shop location.
3. **Email "from" address** — uses `onboarding@resend.dev` (Resend's shared test address) for easy testing without domain verification. For production, verify your domain at Resend.
4. **"Since 1996"** — inferred from the email address `rkadvertising1996@gmail.com`. Confirm with the client.
5. **Business hours** — standard retail hours assumed. Update in `lib/site-config.ts`.
6. **Social media handles** — placeholder URLs used. Update `siteConfig.social` in `lib/site-config.ts` with actual handles.
7. **OG image** — `public/og-image.png` is referenced but not generated (requires a real design tool). Create a 1200×630 px image and place it there before launch.

---

*Built for RK Advertising, Noida — Because every business deserves to be seen.*
