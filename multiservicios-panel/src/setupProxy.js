const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  const target = process.env.PROXY_TARGET || 'http://localhost:3001';

  app.use(
    createProxyMiddleware({
      target,
      changeOrigin: true,
      pathFilter: '/api',
    })
  );
};
