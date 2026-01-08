module.exports = {
  apps: [
    {
      name: 'postcss',
      script: 'npx',
      args: 'postcss src/app/globals.css -o src/app/globals.css --watch',
    },
  ],
}
