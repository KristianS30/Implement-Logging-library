/* Script for creating and configuring logger using Winston*/

const { createLogger, transports, format } = require("winston");

// Configure logger
const logger = createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    // Prints logs to console
    new transports.Console(),
    // Writes error level logs to a error log file
    new transports.File({ filename: "logs/error.log", level: "error" }),
    // Writes all logs into a file
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

module.exports = logger;
