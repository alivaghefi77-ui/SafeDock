const express = require('express');
const securityMiddleware = require('./middleware/security');
const errorHandler = require('./middleware/errorHandler');
const healthRoute = require('./routes/health');
const metricsRoute = require('./routes/metrics');
const authRoute = require('./routes/auth');
const { version } = require('../package.json');

const app = express();

// Track request count
let requestCount = 0;
app.use((req, res, next) => {
  requestCount += 1;
  req.app.locals.requestCount = requestCount;
  next();
});

// Body parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false }));

// Security middleware (Helmet, CORS, RateLimiter)
app.use(securityMiddleware());

// Routes
app.get('/', (req, res) => {
  res.json({
    name: 'SafeDock',
    status: 'ok',
    version,
    endpoints: ['/health', '/metrics', '/auth/login', '/auth/verify']
  });
});
app.use('/health', healthRoute);
app.use('/metrics', metricsRoute);
app.use('/auth', authRoute);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: true, message: 'Not Found' });
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;

