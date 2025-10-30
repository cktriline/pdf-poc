"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const environment_1 = require("../config/environment");
/**
 * Log levels enum
 */
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["ERROR"] = 0] = "ERROR";
    LogLevel[LogLevel["WARN"] = 1] = "WARN";
    LogLevel[LogLevel["INFO"] = 2] = "INFO";
    LogLevel[LogLevel["DEBUG"] = 3] = "DEBUG";
})(LogLevel || (LogLevel = {}));
/**
 * Logger class for structured logging
 */
class Logger {
    logLevel;
    constructor() {
        this.logLevel = this.getLogLevel(environment_1.env.LOG_LEVEL);
    }
    /**
     * Get log level from environment variable
     */
    getLogLevel(level) {
        switch (level.toLowerCase()) {
            case 'error':
                return LogLevel.ERROR;
            case 'warn':
                return LogLevel.WARN;
            case 'info':
                return LogLevel.INFO;
            case 'debug':
                return LogLevel.DEBUG;
            default:
                return LogLevel.INFO;
        }
    }
    /**
     * Format log message with timestamp and level
     */
    formatMessage(level, message, meta) {
        const timestamp = new Date().toISOString();
        const logEntry = {
            timestamp,
            level,
            message,
            ...(meta && typeof meta === 'object' ? { meta } : {}),
        };
        return JSON.stringify(logEntry);
    }
    /**
     * Log error message
     */
    error(message, meta) {
        if (this.logLevel >= LogLevel.ERROR) {
            console.error(this.formatMessage('ERROR', message, meta));
        }
    }
    /**
     * Log warning message
     */
    warn(message, meta) {
        if (this.logLevel >= LogLevel.WARN) {
            console.warn(this.formatMessage('WARN', message, meta));
        }
    }
    /**
     * Log info message
     */
    info(message, meta) {
        if (this.logLevel >= LogLevel.INFO) {
            console.log(this.formatMessage('INFO', message, meta));
        }
    }
    /**
     * Log debug message
     */
    debug(message, meta) {
        if (this.logLevel >= LogLevel.DEBUG) {
            console.log(this.formatMessage('DEBUG', message, meta));
        }
    }
    /**
     * Log HTTP request
     */
    http(message, meta) {
        if (this.logLevel >= LogLevel.INFO) {
            console.log(this.formatMessage('HTTP', message, meta));
        }
    }
    /**
     * Log database query
     */
    query(message, meta) {
        if (this.logLevel >= LogLevel.DEBUG) {
            console.log(this.formatMessage('QUERY', message, meta));
        }
    }
    /**
     * Log performance metrics
     */
    performance(message, meta) {
        if (this.logLevel >= LogLevel.INFO) {
            console.log(this.formatMessage('PERFORMANCE', message, meta));
        }
    }
    /**
     * Log security events
     */
    security(message, meta) {
        if (this.logLevel >= LogLevel.WARN) {
            console.warn(this.formatMessage('SECURITY', message, meta));
        }
    }
}
/**
 * Export logger instance
 */
exports.logger = new Logger();
