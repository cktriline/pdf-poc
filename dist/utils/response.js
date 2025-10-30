"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseHelper = void 0;
exports.generateRequestId = generateRequestId;
exports.addRequestId = addRequestId;
exports.asyncHandler = asyncHandler;
exports.errorHandler = errorHandler;
const uuid_1 = require("uuid");
const messages_1 = require("../constants/messages");
/**
 * Generate request ID for tracking
 */
function generateRequestId() {
    return `req_${Date.now().toString(36)}_${(0, uuid_1.v4)().substring(0, 8)}`;
}
/**
 * Response Helper Class
 */
class ResponseHelper {
    /**
     * Send success response
     */
    static success(res, data, message, statusCode = 200, requestId) {
        const response = {
            success: true,
            ...(data !== undefined && { data }),
            message: message || messages_1.MessageHelper.getGeneralSuccess('OPERATION_COMPLETED'),
            timestamp: new Date().toISOString(),
        };
        if (requestId) {
            response.requestId = requestId;
        }
        res.status(statusCode).json(response);
    }
    /**
     * Send error response
     */
    static error(res, error, statusCode = 500, requestId) {
        const response = {
            success: false,
            error,
            timestamp: new Date().toISOString(),
        };
        if (requestId) {
            response.requestId = requestId;
        }
        res.status(statusCode).json(response);
    }
    /**
     * Send success response with pagination
     */
    static successWithPagination(res, data, pagination, message, requestId) {
        const response = {
            success: true,
            data,
            message: message || messages_1.MessageHelper.getGeneralSuccess('DATA_RETRIEVED'),
            timestamp: new Date().toISOString(),
            pagination: {
                page: pagination.page,
                limit: pagination.limit,
                total: pagination.total,
                totalPages: Math.ceil(pagination.total / pagination.limit),
            },
        };
        if (requestId) {
            response.requestId = requestId;
        }
        res.json(response);
    }
    /**
     * Send created response
     */
    static created(res, data, message, requestId) {
        this.success(res, data, message, 201, requestId);
    }
    /**
     * Send bad request response
     */
    static badRequest(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('BAD_REQUEST'), 400, requestId);
    }
    /**
     * Send unauthorized response
     */
    static unauthorized(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('UNAUTHORIZED'), 401, requestId);
    }
    /**
     * Send forbidden response
     */
    static forbidden(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('FORBIDDEN'), 403, requestId);
    }
    /**
     * Send not found response
     */
    static notFound(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('NOT_FOUND'), 404, requestId);
    }
    /**
     * Send conflict response
     */
    static conflict(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('CONFLICT'), 409, requestId);
    }
    /**
     * Send internal server error response
     */
    static internalError(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('INTERNAL_SERVER_ERROR'), 500, requestId);
    }
    /**
     * Send validation error response
     */
    static validationError(res, message, errors, requestId) {
        const response = {
            success: false,
            error: message,
            message: 'Validation failed',
            timestamp: new Date().toISOString(),
            requestId
        };
        if (errors) {
            if (Array.isArray(errors)) {
                response.error = JSON.stringify(errors);
            }
            else {
                response.error = errors;
            }
        }
        res.status(422).json(response);
    }
    /**
     * Send rate limit exceeded response
     */
    static rateLimitExceeded(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('RATE_LIMIT_EXCEEDED'), 429, requestId);
    }
    /**
     * Send service unavailable response
     */
    static serviceUnavailable(res, error, requestId) {
        this.error(res, error || messages_1.MessageHelper.getGeneralError('SERVICE_UNAVAILABLE'), 503, requestId);
    }
    /**
     * Send external service error response
     */
    static externalServiceError(res, message, statusCode = 502, details, requestId) {
        const response = {
            success: false,
            error: message,
            message: 'External service error',
            timestamp: new Date().toISOString(),
            requestId
        };
        if (details) {
            response.data = { details };
        }
        res.status(statusCode).json(response);
    }
}
exports.ResponseHelper = ResponseHelper;
/**
 * Express middleware to add request ID to all requests
 */
function addRequestId(req, _res, next) {
    req.requestId = generateRequestId();
    next();
}
/**
 * Express middleware to handle async errors
 */
function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}
/**
 * Global error handler middleware
 */
function errorHandler(error, req, res, _next) {
    const requestId = req.requestId || generateRequestId();
    // Log error
    console.error('Error:', {
        error: error.message,
        stack: error.stack,
        requestId,
        url: req.url,
        method: req.method,
    });
    // Handle specific error types
    if (error.name === 'ValidationError') {
        ResponseHelper.validationError(res, error.message, requestId);
    }
    else if (error.name === 'UnauthorizedError') {
        ResponseHelper.unauthorized(res, 'Authentication required', requestId);
    }
    else if (error.name === 'ForbiddenError') {
        ResponseHelper.forbidden(res, 'Insufficient permissions', requestId);
    }
    else if (error.name === 'NotFoundError') {
        ResponseHelper.notFound(res, error.message, requestId);
    }
    else if (error.name === 'ConflictError') {
        ResponseHelper.conflict(res, error.message, requestId);
    }
    else {
        ResponseHelper.internalError(res, undefined, requestId);
    }
}
exports.default = ResponseHelper;
