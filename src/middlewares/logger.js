const winston = require('winston');

// Define logger configuration
exports.__error = (functionName, message, data) => {
  const logger = winston.createLogger({
    level: 'error',
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp(),
      winston.format.printf(info => {
        const { timestamp, level, ...params } = info;
        return `${timestamp} [${level}]: ${JSON.stringify(params)}`;
      })
    ),
    transports: [
      new winston.transports.Console(),
    ],
  });
  logger.error({ functionName, message, data })
}

exports.__warning = (functionName, message, data) => {
  const logger = winston.createLogger({
    level: 'warn',
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp(),
      winston.format.printf(info => {
        const { timestamp, level, ...params } = info;
        return `${timestamp} [${level}]: ${JSON.stringify(params)}`;
      })
    ),
    transports: [
      new winston.transports.Console(),
    ],
  });
  logger.warn({ functionName, message, data })
}

exports.__info = (functionName, message, data) => {
  const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp(),
      winston.format.printf(info => {
        const { timestamp, level, ...params } = info;
        return `${timestamp} [${level}]: ${JSON.stringify(params)}`;
      })
    ),
    transports: [
      new winston.transports.Console(),
    ],
  });
  logger.info({ functionName, message, data })
}


