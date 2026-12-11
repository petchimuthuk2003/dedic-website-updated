# Dedic Courses deploy

App: `courses-app`  
URL: `https://courses.dedicinfotech.com`  
PM2: `courses-web` on port `3041`  
DB: Postgres `dedic_courses` on `127.0.0.1:5433`

## One-time

1. DNS `A` record: `courses` → `187.127.191.185`
2. Create DB/user (already done on VPS if following agent setup)
3. Copy `.env` from server template with `DATABASE_URL`, `SESSION_SECRET`, Razorpay keys
4. Nginx site + Certbot for `courses.dedicinfotech.com`

## Release

```bash
cd /var/www/dedic-website/courses-app
git -C /var/www/dedic-website pull
npm ci
npx prisma db push
npm run db:seed
npm run build
pm2 startOrRestart ecosystem.config.cjs
```
