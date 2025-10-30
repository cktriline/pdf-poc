"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClickToCallService = void 0;
const axios_1 = __importDefault(require("axios"));
const environment_1 = require("../config/environment");
const logger_1 = require("../utils/logger");
const errors_1 = require("../utils/errors");
class ClickToCallService {
    config = environment_1.externalApiConfig.sarvCtc;
    timeout = 30000; // 30 seconds
    maxRetries = 3;
    /**
     * Initiate a click-to-call request to Sarv API (with phone numbers)
     */
    async initiateCall(request) {
        try {
            logger_1.logger.info('Initiating click-to-call request', {
                from: request.from,
                to: request.to
            });
            // Validate phone numbers
            if (!this.validatePhoneNumber(request.from)) {
                throw new errors_1.ValidationError('Invalid from phone number format');
            }
            if (!this.validatePhoneNumber(request.to)) {
                throw new errors_1.ValidationError('Invalid to phone number format');
            }
            // Format phone numbers and convert to integers
            const formattedFrom = this.formatPhoneNumber(request.from);
            const formattedTo = this.formatPhoneNumber(request.to);
            // Convert to numbers (remove + and country code for Sarv API)
            const fromNumber = this.convertPhoneToNumber(formattedFrom);
            const toNumber = this.convertPhoneToNumber(formattedTo);
            // Build API URL
            const apiUrl = this.buildApiUrl(fromNumber, toNumber);
            logger_1.logger.debug('Making request to Sarv API', { url: apiUrl });
            // Make request to Sarv API with retry logic
            const response = await this.makeApiRequest(apiUrl);
            logger_1.logger.info('Click-to-call request completed', {
                from: fromNumber,
                to: toNumber,
                formattedFrom,
                formattedTo,
                status: response.status,
                message: response.message
            });
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error initiating click-to-call request', {
                error: error instanceof Error ? error.message : 'Unknown error',
                from: request.from,
                to: request.to
            });
            if (error instanceof errors_1.ValidationError) {
                throw error;
            }
            // Handle external service errors
            if (axios_1.default.isAxiosError(error)) {
                const errorResponse = error.response?.data;
                throw new errors_1.ExternalServiceError(errorResponse?.message || 'External service error', error.response?.status || 500, errorResponse);
            }
            throw new errors_1.ExternalServiceError('Failed to initiate click-to-call request', 500);
        }
    }
    /**
     * Initiate a click-to-call request to Sarv API (with types)
     */
    async initiateCallWithTypes(request) {
        try {
            logger_1.logger.info('Initiating click-to-call request with types', {
                from: request.from,
                to: request.to,
                fromType: request.fromType,
                toType: request.toType
            });
            // Build API URL with types
            const apiUrl = this.buildApiUrlWithTypes(request);
            logger_1.logger.debug('Making request to Sarv API with types', { url: apiUrl });
            // Make request to Sarv API with retry logic
            const response = await this.makeApiRequest(apiUrl);
            logger_1.logger.info('Click-to-call request with types completed', {
                from: request.from,
                to: request.to,
                fromType: request.fromType,
                toType: request.toType,
                status: response.status,
                message: response.message
            });
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error initiating click-to-call request with types', {
                error: error instanceof Error ? error.message : 'Unknown error',
                from: request.from,
                to: request.to,
                fromType: request.fromType,
                toType: request.toType
            });
            if (error instanceof errors_1.ValidationError) {
                throw error;
            }
            // Handle external service errors
            if (axios_1.default.isAxiosError(error)) {
                const errorResponse = error.response?.data;
                throw new errors_1.ExternalServiceError(errorResponse?.message || 'External service error', error.response?.status || 500, errorResponse);
            }
            throw new errors_1.ExternalServiceError('Failed to initiate click-to-call request', 500);
        }
    }
    /**
     * Convert phone number string to integer for Sarv API
     */
    convertPhoneToNumber(phoneNumber) {
        if (!phoneNumber) {
            throw new errors_1.ValidationError('Phone number is required');
        }
        // Remove all non-digit characters
        const cleaned = phoneNumber.replace(/\D/g, '');
        // Remove country code if present (91 for India)
        let number = cleaned;
        if (number.startsWith('91') && number.length > 10) {
            number = number.substring(2);
        }
        // Convert to integer
        const result = parseInt(number, 10);
        if (isNaN(result) || result <= 0) {
            throw new errors_1.ValidationError('Invalid phone number format');
        }
        return result;
    }
    /**
     * Validate phone number format
     */
    validatePhoneNumber(phoneNumber) {
        if (!phoneNumber || typeof phoneNumber !== 'string') {
            return false;
        }
        // Remove all non-digit characters except +
        const cleaned = phoneNumber.replace(/[^\d+]/g, '');
        // Check if it starts with + (international format)
        if (cleaned.startsWith('+')) {
            // International format: + followed by 10-15 digits
            return /^\+[1-9]\d{9,14}$/.test(cleaned);
        }
        else {
            // National format: 10-15 digits, not starting with 0
            return /^[1-9]\d{9,14}$/.test(cleaned);
        }
    }
    /**
     * Format phone number for API
     */
    formatPhoneNumber(phoneNumber) {
        if (!phoneNumber) {
            throw new errors_1.ValidationError('Phone number is required');
        }
        // Remove all non-digit characters except +
        let cleaned = phoneNumber.replace(/[^\d+]/g, '');
        // If it doesn't start with +, assume it's a national number and add +91 for India
        if (!cleaned.startsWith('+')) {
            // If it starts with 0, remove it
            if (cleaned.startsWith('0')) {
                cleaned = cleaned.substring(1);
            }
            // Add +91 for Indian numbers
            cleaned = '+91' + cleaned;
        }
        return cleaned;
    }
    /**
     * Build Sarv API URL
     */
    buildApiUrl(from, to) {
        const params = new URLSearchParams({
            user_id: this.config.userId,
            token: this.config.token,
            from: from.toString(),
            to: to.toString()
        });
        return `${this.config.baseUrl}/clickToCall/para?${params.toString()}`;
    }
    /**
     * Build Sarv API URL with types
     */
    buildApiUrlWithTypes(request) {
        const params = new URLSearchParams({
            user_id: this.config.userId,
            token: this.config.token,
            from: request.from.toString(),
            to: request.to.toString()
        });
        // Add type parameters if provided
        if (request.fromType) {
            params.append('fromType', request.fromType);
        }
        if (request.toType) {
            params.append('toType', request.toType);
        }
        return `${this.config.baseUrl}/clickToCall/para?${params.toString()}`;
    }
    /**
     * Make API request with retry logic
     */
    async makeApiRequest(url, retryCount = 0) {
        try {
            const response = await axios_1.default.get(url, {
                timeout: this.timeout,
                headers: {
                    'Accept': 'application/json',
                    'User-Agent': 'ConvergentView-Portal/1.0'
                }
            });
            return response.data;
        }
        catch (error) {
            logger_1.logger.error(`API request failed (attempt ${retryCount + 1})`, {
                url,
                error: error instanceof Error ? error.message : 'Unknown error',
                retryCount
            });
            // Retry logic for network errors
            if (retryCount < this.maxRetries && this.shouldRetry(error)) {
                const delay = Math.pow(2, retryCount) * 1000; // Exponential backoff
                logger_1.logger.info(`Retrying API request in ${delay}ms`, { retryCount: retryCount + 1 });
                await new Promise(resolve => setTimeout(resolve, delay));
                return this.makeApiRequest(url, retryCount + 1);
            }
            // If it's an axios error with response, return the error response
            if (axios_1.default.isAxiosError(error) && error.response) {
                return error.response.data;
            }
            // For network errors or other issues, throw
            throw error;
        }
    }
    /**
     * Determine if we should retry the request
     */
    shouldRetry(error) {
        if (axios_1.default.isAxiosError(error)) {
            // Retry on network errors, timeouts, and 5xx errors
            return !error.response || (error.response.status >= 500 && error.response.status < 600);
        }
        return false;
    }
    /**
     * Get click-to-call statistics
     */
    async getStats(dateFrom, dateTo) {
        try {
            logger_1.logger.debug('Getting click-to-call statistics', { dateFrom, dateTo });
            // This would typically query a database for call history
            // For now, returning mock data
            const stats = {
                totalCalls: 0,
                successfulCalls: 0,
                failedCalls: 0,
                successRate: 0,
                averageResponseTime: 0
            };
            logger_1.logger.info('Click-to-call statistics retrieved', stats);
            return stats;
        }
        catch (error) {
            logger_1.logger.error('Error getting click-to-call statistics', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
    /**
     * Get call history
     */
    async getCallHistory(filters) {
        try {
            logger_1.logger.debug('Getting call history', { filters });
            // This would typically query a database for call history
            // For now, returning empty array
            const history = [];
            logger_1.logger.info('Call history retrieved', { count: history.length });
            return history;
        }
        catch (error) {
            logger_1.logger.error('Error getting call history', {
                error: error instanceof Error ? error.message : 'Unknown error',
                filters
            });
            throw error;
        }
    }
    /**
     * Validate phone number and return formatted result
     */
    async validatePhone(phoneNumber) {
        try {
            logger_1.logger.debug('Validating phone number', { phoneNumber });
            const isValid = this.validatePhoneNumber(phoneNumber);
            let formatted = '';
            let error = '';
            if (isValid) {
                try {
                    formatted = this.formatPhoneNumber(phoneNumber);
                }
                catch (formatError) {
                    error = formatError instanceof Error ? formatError.message : 'Formatting error';
                }
            }
            else {
                error = 'Invalid phone number format';
            }
            const result = {
                isValid,
                formatted,
                error: error || undefined
            };
            logger_1.logger.info('Phone validation completed', result);
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error validating phone number', {
                error: error instanceof Error ? error.message : 'Unknown error',
                phoneNumber
            });
            throw error;
        }
    }
}
exports.ClickToCallService = ClickToCallService;
