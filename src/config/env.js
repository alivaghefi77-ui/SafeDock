const dotenv = require('dotenv');

dotenv.config();

function requireEnv(name) {
  const value = process.env[name];
  if (!value || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getEnv(name, defaultValue) {
  const value = process.env[name];
  return value && value.trim() !== '' ? value : defaultValue;
}

function parseAllowedOrigins(input) {
  if (!input) return [];
  return input
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const config = {
  nodeEnv: getEnv('NODE_ENV', 'development'),
  port: parseInt(getEnv('PORT', '8080'), 10),
  jwtSecret: requireEnv('JWT_SECRET'),
  allowedOrigins: parseAllowedOrigins(getEnv('ALLOWED_ORIGIN', 'http://localhost:3000')),
  logLevel: getEnv('LOG_LEVEL', 'info'),
  logToFile: getEnv('LOG_TO_FILE', 'false') === 'true',
  logFilePath: getEnv('LOG_FILE_PATH', './logs/app.log')
};

module.exports = { config };

