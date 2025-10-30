"use strict";
/**
 * Base Service
 * PRIMARY USED IN PMT DASHBOARD - Common service functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseService = void 0;
const logger_1 = require("../utils/logger");
class BaseService {
    logError(method, error, context) {
        logger_1.logger.error(`Service Error in ${method}:`, {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined,
            context
        });
    }
    logInfo(message, context) {
        logger_1.logger.info(message, context);
    }
    logDebug(method, message, context) {
        logger_1.logger.info(`Service ${method} [DEBUG]: ${message}`, context);
    }
    validateBusinessRule(condition, errorMessage) {
        if (!condition) {
            throw new Error(errorMessage);
        }
    }
    validateRequired(value, fieldName) {
        if (value === undefined || value === null || value === '') {
            throw new Error(`${fieldName} is required`);
        }
    }
    sanitizeInput(value) {
        if (!value)
            return null;
        return value.trim() || null;
    }
    calculatePercentage(numerator, denominator) {
        if (denominator === 0)
            return 0;
        return Math.round((numerator / denominator) * 100 * 100) / 100; // Round to 2 decimal places
    }
    formatDate(date) {
        if (!date)
            return '';
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    }
    formatDateTime(date) {
        if (!date)
            return '';
        const d = new Date(date);
        return d.toISOString();
    }
    generateUniqueId() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    async executeWithRetry(operation, maxRetries = 3, delayMs = 1000) {
        let lastError;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                return await operation();
            }
            catch (error) {
                lastError = error;
                if (attempt === maxRetries) {
                    break;
                }
                this.logInfo(`Attempt ${attempt} failed, retrying in ${delayMs}ms`, {
                    error: lastError.message,
                    attempt,
                    maxRetries
                });
                await this.delay(delayMs);
                delayMs *= 2; // Exponential backoff
            }
        }
        throw lastError;
    }
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    handleServiceError(error, method, context) {
        this.logError(method, error, context);
        if (error instanceof Error) {
            // Re-throw known errors
            throw error;
        }
        else {
            // Wrap unknown errors
            throw new Error(`Service error in ${method}: ${error?.message || 'Unknown error'}`);
        }
    }
}
exports.BaseService = BaseService;
