# Dedic Infotech Website

Next.js App Router site for [dedicinfotech.com](https://dedicinfotech.com) — SEO-ready product and services marketing, plus courses/auth.

## Stack

- Next.js 15 (App Router)
- TypeScript + Tailwind CSS
- Supabase auth (courses)
- EmailJS contact form

## Develop

```bash
npm install
cp .env.example .env.local   # fill values
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & run

```bash
npm run build
npm start
```

## Key routes

| Path | Purpose |
|------|---------|
| `/` | Home |
| `/products` | Product catalog |
| `/products/[slug]` | Product SEO pages |
| `/services` | Agency services |
| `/courses/*` | Training |
| `/contact` | Contact |

`/portfolio` permanently redirects to `/products`.
