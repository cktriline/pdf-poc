"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExternalServiceError = exports.CacheConnectionError = exports.DatabaseConnectionError = exports.DatabaseError = exports.InvalidFileTypeError = exports.FileSizeExceededError = exports.FileUploadError = exports.FileNotFoundError = exports.FeatureAlreadyExistsError = exports.FeatureNotFoundError = exports.CannotDeleteRoleInUseError = exports.RoleAlreadyExistsError = exports.RoleNotFoundError = exports.CannotCreateHigherRoleError = exports.CannotDeleteSelfError = exports.InsufficientPermissionsError = exports.UserAlreadyExistsError = exports.UserNotFoundError = exports.InvalidTokenError = exports.TokenExpiredError = exports.InvalidCredentialsError = exports.AuthenticationError = exports.ServiceUnavailableError = exports.RateLimitError = exports.ConflictError = exports.NotFoundError = exports.ForbiddenError = exports.UnauthorizedError = exports.ValidationError = exports.AppError = void 0;
exports.isOperationalError = isOperationalError;
exports.toAppError = toAppError;
const messages_1 = require("../constants/messages");
/**
 * Custom Error Classes
 *
 * Provides specific error types for better error handling and response formatting
 */
class AppError extends Error {
    statusCode;
    isOperational;
    requestId;
    constructor(message, statusCode = 500, isOperational = true, requestId) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.requestId = requestId || '';
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    constructor(message, requestId) {
        super(message, 422, true, requestId);
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
class UnauthorizedError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('UNAUTHORIZED'), 401, true, requestId);
        this.name = 'UnauthorizedError';
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('FORBIDDEN'), 403, true, requestId);
        this.name = 'ForbiddenError';
    }
}
exports.ForbiddenError = ForbiddenError;
class NotFoundError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('NOT_FOUND'), 404, true, requestId);
        this.name = 'NotFoundError';
    }
}
exports.NotFoundError = NotFoundError;
class ConflictError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('CONFLICT'), 409, true, requestId);
        this.name = 'ConflictError';
    }
}
exports.ConflictError = ConflictError;
class RateLimitError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('RATE_LIMIT_EXCEEDED'), 429, true, requestId);
        this.name = 'RateLimitError';
    }
}
exports.RateLimitError = RateLimitError;
class ServiceUnavailableError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getGeneralError('SERVICE_UNAVAILABLE'), 503, true, requestId);
        this.name = 'ServiceUnavailableError';
    }
}
exports.ServiceUnavailableError = ServiceUnavailableError;
// =============================================================================
// AUTHENTICATION ERRORS
// =============================================================================
class AuthenticationError extends UnauthorizedError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('AUTH', 'AUTHENTICATION_REQUIRED'), requestId);
        this.name = 'AuthenticationError';
    }
}
exports.AuthenticationError = AuthenticationError;
class InvalidCredentialsError extends UnauthorizedError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('AUTH', 'INVALID_CREDENTIALS'), requestId);
        this.name = 'InvalidCredentialsError';
    }
}
exports.InvalidCredentialsError = InvalidCredentialsError;
class TokenExpiredError extends UnauthorizedError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('AUTH', 'TOKEN_EXPIRED'), requestId);
        this.name = 'TokenExpiredError';
    }
}
exports.TokenExpiredError = TokenExpiredError;
class InvalidTokenError extends UnauthorizedError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('AUTH', 'INVALID_TOKEN'), requestId);
        this.name = 'InvalidTokenError';
    }
}
exports.InvalidTokenError = InvalidTokenError;
// =============================================================================
// USER MANAGEMENT ERRORS
// =============================================================================
class UserNotFoundError extends NotFoundError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('USER', 'NOT_FOUND'), requestId);
        this.name = 'UserNotFoundError';
    }
}
exports.UserNotFoundError = UserNotFoundError;
class UserAlreadyExistsError extends ConflictError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('USER', 'ALREADY_EXISTS'), requestId);
        this.name = 'UserAlreadyExistsError';
    }
}
exports.UserAlreadyExistsError = UserAlreadyExistsError;
class InsufficientPermissionsError extends ForbiddenError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('USER', 'INSUFFICIENT_PERMISSIONS'), requestId);
        this.name = 'InsufficientPermissionsError';
    }
}
exports.InsufficientPermissionsError = InsufficientPermissionsError;
class CannotDeleteSelfError extends ForbiddenError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('USER', 'CANNOT_DELETE_SELF'), requestId);
        this.name = 'CannotDeleteSelfError';
    }
}
exports.CannotDeleteSelfError = CannotDeleteSelfError;
class CannotCreateHigherRoleError extends ForbiddenError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('USER', 'CANNOT_CREATE_HIGHER_ROLE'), requestId);
        this.name = 'CannotCreateHigherRoleError';
    }
}
exports.CannotCreateHigherRoleError = CannotCreateHigherRoleError;
// =============================================================================
// ROLE MANAGEMENT ERRORS
// =============================================================================
class RoleNotFoundError extends NotFoundError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('ROLE', 'NOT_FOUND'), requestId);
        this.name = 'RoleNotFoundError';
    }
}
exports.RoleNotFoundError = RoleNotFoundError;
class RoleAlreadyExistsError extends ConflictError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('ROLE', 'ALREADY_EXISTS'), requestId);
        this.name = 'RoleAlreadyExistsError';
    }
}
exports.RoleAlreadyExistsError = RoleAlreadyExistsError;
class CannotDeleteRoleInUseError extends ConflictError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('ROLE', 'CANNOT_DELETE_IN_USE'), requestId);
        this.name = 'CannotDeleteRoleInUseError';
    }
}
exports.CannotDeleteRoleInUseError = CannotDeleteRoleInUseError;
// =============================================================================
// FEATURE MANAGEMENT ERRORS
// =============================================================================
class FeatureNotFoundError extends NotFoundError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('FEATURE', 'NOT_FOUND'), requestId);
        this.name = 'FeatureNotFoundError';
    }
}
exports.FeatureNotFoundError = FeatureNotFoundError;
class FeatureAlreadyExistsError extends ConflictError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('FEATURE', 'ALREADY_EXISTS'), requestId);
        this.name = 'FeatureAlreadyExistsError';
    }
}
exports.FeatureAlreadyExistsError = FeatureAlreadyExistsError;
// =============================================================================
// FILE MANAGEMENT ERRORS
// =============================================================================
class FileNotFoundError extends NotFoundError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('FILE', 'NOT_FOUND'), requestId);
        this.name = 'FileNotFoundError';
    }
}
exports.FileNotFoundError = FileNotFoundError;
class FileUploadError extends AppError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('FILE', 'UPLOAD_FAILED'), 500, true, requestId);
        this.name = 'FileUploadError';
    }
}
exports.FileUploadError = FileUploadError;
class FileSizeExceededError extends ValidationError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getValidation('FILE', 'SIZE_TOO_LARGE'), requestId);
        this.name = 'FileSizeExceededError';
    }
}
exports.FileSizeExceededError = FileSizeExceededError;
class InvalidFileTypeError extends ValidationError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('FILE', 'INVALID_TYPE'), requestId);
        this.name = 'InvalidFileTypeError';
    }
}
exports.InvalidFileTypeError = InvalidFileTypeError;
// =============================================================================
// DATABASE ERRORS
// =============================================================================
class DatabaseError extends AppError {
    constructor(message, requestId) {
        super(message || 'Database operation failed', 500, true, requestId);
        this.name = 'DatabaseError';
    }
}
exports.DatabaseError = DatabaseError;
class DatabaseConnectionError extends ServiceUnavailableError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('SYSTEM', 'DATABASE_CONNECTION_FAILED'), requestId);
        this.name = 'DatabaseConnectionError';
    }
}
exports.DatabaseConnectionError = DatabaseConnectionError;
class CacheConnectionError extends ServiceUnavailableError {
    constructor(message, requestId) {
        super(message || messages_1.MessageHelper.getError('SYSTEM', 'CACHE_CONNECTION_FAILED'), requestId);
        this.name = 'CacheConnectionError';
    }
}
exports.CacheConnectionError = CacheConnectionError;
class ExternalServiceError extends AppError {
    details;
    constructor(message, statusCode = 502, details, requestId) {
        super(message, statusCode, true, requestId);
        this.name = 'ExternalServiceError';
        this.details = details;
    }
}
exports.ExternalServiceError = ExternalServiceError;
// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================
/**
 * Check if error is operational (expected) or programming error
 */
function isOperationalError(error) {
    if (error instanceof AppError) {
        return error.isOperational;
    }
    return false;
}
/**
 * Convert error to AppError if it's not already
 */
function toAppError(error, requestId) {
    if (error instanceof AppError) {
        return error;
    }
    // Handle specific error types
    if (error.code === 'ER_DUP_ENTRY') {
        return new ConflictError('Duplicate entry found', requestId);
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
        return new NotFoundError('Referenced record not found', requestId);
    }
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return new ConflictError('Cannot delete record that is referenced by other records', requestId);
    }
    // Default to internal server error
    return new AppError(error.message || 'An unexpected error occurred', 500, false, requestId);
}
exports.default = AppError;
