const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/customers',
    createProxyMiddleware({
      target: 'http://localhost:9092',
      changeOrigin: true,
    })
  );
};
