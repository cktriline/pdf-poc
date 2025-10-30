"use strict";
/**
 * Enhanced Error Handler
 * PRIMARY USED IN PMT DASHBOARD - Centralized error handling with proper error classes
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProgrammingError = exports.createOperationalError = exports.handleUncaughtException = exports.handleUnhandledRejection = exports.notFoundHandler = exports.asyncHandler = exports.globalErrorHandler = exports.BusinessLogicError = exports.DatabaseError = exports.ConflictError = exports.ForbiddenError = exports.UnauthorizedError = exports.NotFoundError = exports.ValidationError = exports.AppError = void 0;
const response_1 = require("./response");
const logger_1 = require("./logger");
/**
 * Custom error classes for better error handling
 */
class AppError extends Error {
    statusCode;
    isOperational;
    timestamp;
    requestId;
    constructor(message, statusCode = 500, isOperational = true, requestId) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.timestamp = new Date().toISOString();
        this.requestId = requestId;
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    validationErrors;
    constructor(message, validationErrors = [], requestId) {
        super(message, 400, true, requestId);
        this.validationErrors = validationErrors;
    }
}
exports.ValidationError = ValidationError;
class NotFoundError extends AppError {
    constructor(resource, requestId) {
        super(`${resource} not found`, 404, true, requestId);
    }
}
exports.NotFoundError = NotFoundError;
class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized access', requestId) {
        super(message, 401, true, requestId);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message = 'Forbidden access', requestId) {
        super(message, 403, true, requestId);
    }
}
exports.ForbiddenError = ForbiddenError;
class ConflictError extends AppError {
    constructor(message, requestId) {
        super(message, 409, true, requestId);
    }
}
exports.ConflictError = ConflictError;
class DatabaseError extends AppError {
    originalError;
    constructor(message, originalError, requestId) {
        super(message, 500, false, requestId);
        this.originalError = originalError;
    }
}
exports.DatabaseError = DatabaseError;
class BusinessLogicError extends AppError {
    constructor(message, requestId) {
        super(message, 422, true, requestId);
    }
}
exports.BusinessLogicError = BusinessLogicError;
/**
 * Global error handling middleware
 */
const globalErrorHandler = (error, req, res, next) => {
    // Log the error
    logger_1.logger.error('Global Error Handler:', {
        error: error.message,
        stack: error.stack,
        url: req.url,
        method: req.method,
        body: req.body,
        query: req.query,
        params: req.params,
        userAgent: req.get('User-Agent'),
        ip: req.ip,
        timestamp: new Date().toISOString()
    });
    // Handle different types of errors
    if (error instanceof ValidationError) {
        response_1.ResponseHelper.validationError(res, error.message, error.validationErrors);
        return;
    }
    if (error instanceof AppError) {
        response_1.ResponseHelper.error(res, error.message, error.statusCode, error.requestId);
        return;
    }
    // Handle database errors
    if (error.name === 'QueryFailedError' || error.name === 'EntityNotFoundError') {
        response_1.ResponseHelper.error(res, 'Database operation failed', 500);
        return;
    }
    // Handle validation errors from class-validator
    if (error.name === 'ValidationError') {
        response_1.ResponseHelper.validationError(res, 'Validation failed', [error.message]);
        return;
    }
    // Handle JWT errors
    if (error.name === 'JsonWebTokenError') {
        response_1.ResponseHelper.error(res, 'Invalid token', 401);
        return;
    }
    if (error.name === 'TokenExpiredError') {
        response_1.ResponseHelper.error(res, 'Token expired', 401);
        return;
    }
    // Handle syntax errors (including JSON parsing errors)
    if (error.name === 'SyntaxError') {
        if (error.message.includes('JSON')) {
            response_1.ResponseHelper.error(res, 'Invalid JSON format in request body. Please check your JSON syntax.', 400);
        }
        else {
            response_1.ResponseHelper.error(res, 'Invalid request format', 400);
        }
        return;
    }
    // Default server error
    response_1.ResponseHelper.error(res, 'Internal server error', 500);
};
exports.globalErrorHandler = globalErrorHandler;
/**
 * Async error wrapper to catch async errors
 */
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
/**
 * 404 handler for undefined routes
 */
const notFoundHandler = (req, res, next) => {
    const error = new NotFoundError(`Route ${req.originalUrl} not found`);
    next(error);
};
exports.notFoundHandler = notFoundHandler;
/**
 * Error handler for unhandled promise rejections
 */
const handleUnhandledRejection = (reason, promise) => {
    logger_1.logger.error('Unhandled Promise Rejection:', {
        reason: reason instanceof Error ? reason.message : reason,
        stack: reason instanceof Error ? reason.stack : undefined,
        promise: promise.toString(),
        timestamp: new Date().toISOString()
    });
};
exports.handleUnhandledRejection = handleUnhandledRejection;
/**
 * Error handler for uncaught exceptions
 */
const handleUncaughtException = (error) => {
    logger_1.logger.error('Uncaught Exception:', {
        error: error.message,
        stack: error.stack,
        timestamp: new Date().toISOString()
    });
    // Exit the process after logging
    process.exit(1);
};
exports.handleUncaughtException = handleUncaughtException;
/**
 * Utility function to create operational errors
 */
const createOperationalError = (message, statusCode = 500) => {
    return new AppError(message, statusCode, true);
};
exports.createOperationalError = createOperationalError;
/**
 * Utility function to create programming errors
 */
const createProgrammingError = (message) => {
    return new AppError(message, 500, false);
};
exports.createProgrammingError = createProgrammingError;
