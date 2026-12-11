module.exports = {
  apps: [
    {
      name: 'dedic-web',
      cwd: '/var/www/dedic-website',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3040',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: '3040',
      },
    },
  ],
};
