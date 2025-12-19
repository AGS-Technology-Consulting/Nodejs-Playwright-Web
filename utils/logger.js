const winston = require('winston');
const path = require('path');
const fs = require('fs');
const config = require('../config/config');

// Create logs directory if it doesn't exist
const logDir = path.dirname(config.LOG_FILE);
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logger = winston.createLogger({
  level: config.LOG_LEVEL,
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.printf(({ timestamp, level, message, stack }) => {
      return `${timestamp} | ${level.toUpperCase().padEnd(7)} | ${stack || message}`;
    })
  ),
  transports: [
    new winston.transports.File({ 
      filename: config.LOG_FILE,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
});

// Console logging
if (config.CONSOLE_LOG) {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.printf(({ timestamp, level, message }) => {
        return `${timestamp} | ${level} | ${message}`;
      })
    ),
  }));
}

// Helper methods
logger.testStart = (testName) => {
  logger.info('='.repeat(80));
  logger.info(`TEST STARTED: ${testName}`);
  logger.info('='.repeat(80));
};

logger.testEnd = (testName, status) => {
  logger.info('-'.repeat(80));
  logger.info(`TEST ${status}: ${testName}`);
  logger.info('-'.repeat(80));
  logger.info('');
};

module.exports = logger;