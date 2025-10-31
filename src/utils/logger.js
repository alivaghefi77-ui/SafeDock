const { createLogger, format, transports } = require('winston');
const { config } = require('../config/env');

const loggerTransports = [
  new transports.Console({
    handleExceptions: true
  })
];

if (config.logToFile) {
  loggerTransports.push(
    new transports.File({ filename: config.logFilePath, handleExceptions: true })
  );
}

const logger = createLogger({
  level: config.logLevel,
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.printf(({ level, message, timestamp, stack }) => {
      return stack
        ? `${timestamp} [${level}] ${message} | ${stack}`
        : `${timestamp} [${level}] ${message}`;
    })
  ),
  transports: loggerTransports,
  exitOnError: false
});

module.exports = logger;

