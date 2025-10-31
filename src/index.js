const http = require('http');
const { config } = require('./config/env');
const logger = require('./utils/logger');
const app = require('./app');

const server = http.createServer(app);

server.listen(config.port, () => {
  logger.info(`SafeDock listening on port ${config.port}`);
});

const shutdown = (signal) => {
  return () => {
    logger.warn(`${signal} received, shutting down...`);
    server.close(() => {
      logger.info('HTTP server closed');
      process.exit(0);
    });
    // Fallback in case close hangs
    setTimeout(() => process.exit(1), 10000).unref();
  };
};

process.on('SIGINT', shutdown('SIGINT'));
process.on('SIGTERM', shutdown('SIGTERM'));

