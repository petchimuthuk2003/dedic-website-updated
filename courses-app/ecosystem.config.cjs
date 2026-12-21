/**
 * PM2 process for courses.dedicinfotech.com on the Hostinger VPS.
 * Layout (created once by deploy-workflows/scripts/init-app.sh, filled by GitHub Actions):
 *   /var/www/apps/courses-web/releases/<sha>/   Next.js standalone build
 *   /var/www/apps/courses-web/current           -> live release
 *   /var/www/apps/courses-web/shared/.env       DATABASE_URL, secrets (never in git)
 */
module.exports = {
  apps: [
    {
      name: 'courses-web',
      cwd: '/var/www/apps/courses-web/current',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      node_args: '--env-file=.env',
      env: {
        NODE_ENV: 'production',
        PORT: '3041',
        HOSTNAME: '127.0.0.1',
      },
      max_memory_restart: '512M',
      time: true,
    },
  ],
};
