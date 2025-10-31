const logger = require('../utils/logger');

module.exports = function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (status >= 500) {
    logger.error(message, { stack: err.stack });
  } else {
    logger.warn(message);
  }

  res.status(status).json({ error: true, message });
};

