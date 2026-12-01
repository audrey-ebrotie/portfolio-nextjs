// Configuration PM2 : garde le site en marche et le relance au redémarrage du serveur.
// Usage sur le serveur : pm2 start ecosystem.config.cjs
module.exports = {
  apps: [
    {
      name: 'tristan-martinage',
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000 -H 127.0.0.1',
      env: {
        NODE_ENV: 'production',
        PAYLOAD_PROD_MIGRATIONS: '1',
        NODE_OPTIONS: '--no-deprecation',
      },
      max_memory_restart: '700M',
      time: true,
    },
  ],
}
