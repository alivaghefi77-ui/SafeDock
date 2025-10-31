const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { config } = require('../config/env');

function buildCorsOptions() {
  const allowList = config.allowedOrigins;
  return {
    origin(origin, callback) {
      if (!origin) return callback(null, true); // allow same-origin or curl
      if (allowList.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true
  };
}

module.exports = function securityMiddleware() {
  const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 100,
    standardHeaders: true,
    legacyHeaders: false
  });

  return [
    helmet(),
    cors(buildCorsOptions()),
    limiter
  ];
};

