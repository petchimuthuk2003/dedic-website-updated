# Deploy Dedic Infotech (Next.js)

The site migrated from Vite SPA (`dist/`) to Next.js (`next start`).

## Server requirements

- Node.js 20+ recommended
- Process manager (PM2) or systemd
- Nginx reverse proxy to the Next process

## Build on server (or CI)

```bash
cd /var/www/dedic-website-updated   # or your app path
git pull
npm ci
npm run build
```

## PM2 example

```bash
pm2 start npm --name dedic-web -- start
# listens on :3000 by default
```

## Nginx

Proxy `dedicinfotech.com` to `http://127.0.0.1:3000` instead of serving static `dist/`.

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_http_version 1.1;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

## Env

Copy production secrets into `.env.local` / `.env.production` with `NEXT_PUBLIC_*` keys (see `.env.example`).

## Smoke checks after cutover

1. View Source on `/` — unique title + visible hero HTML (not empty `#root`)
2. `/products` and `/products/dsitesai` return 200 with meta description
3. `/sitemap.xml` and `/robots.txt` respond
4. `/portfolio` → 308/301 to `/products`
5. `/login` and `/courses` still load
