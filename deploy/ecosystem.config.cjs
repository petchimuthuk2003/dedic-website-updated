/**
 * PM2 process for dedicinfotech.com on the Hostinger VPS.
 * Layout (created once by deploy-workflows/scripts/init-app.sh, filled by GitHub Actions):
 *   /var/www/apps/dedic-web/releases/<sha>/   Next.js standalone build
 *   /var/www/apps/dedic-web/current           -> live release
 *   /var/www/apps/dedic-web/shared/.env       server-only env (never in git)
 */
module.exports = {
  apps: [
    {
      name: 'dedic-web',
      cwd: '/var/www/apps/dedic-web/current',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      node_args: '--env-file=.env',
      env: {
        NODE_ENV: 'production',
        PORT: '3040',
        HOSTNAME: '127.0.0.1',
      },
      max_memory_restart: '512M',
      time: true,
    },
  ],
};
