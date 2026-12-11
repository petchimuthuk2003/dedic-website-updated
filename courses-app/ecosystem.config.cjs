module.exports = {
  apps: [
    {
      name: 'courses-web',
      cwd: '/var/www/dedic-website/courses-app',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3041',
      env: {
        NODE_ENV: 'production',
        PORT: 3041,
      },
    },
  ],
};
