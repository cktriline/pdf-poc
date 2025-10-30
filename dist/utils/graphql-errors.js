"use strict";
/**
 * GraphQL Error classes for Apollo Server v4+
 * These replace the deprecated apollo-server-express errors
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = exports.ValidationError = exports.UserInputError = exports.ForbiddenError = exports.AuthenticationError = exports.GraphQLError = void 0;
class GraphQLError extends Error {
    extensions;
    constructor(message, extensions) {
        super(message);
        this.name = 'GraphQLError';
        this.extensions = extensions || {};
    }
}
exports.GraphQLError = GraphQLError;
class AuthenticationError extends GraphQLError {
    constructor(message = 'Authentication required') {
        super(message, { code: 'UNAUTHENTICATED' });
        this.name = 'AuthenticationError';
    }
}
exports.AuthenticationError = AuthenticationError;
class ForbiddenError extends GraphQLError {
    constructor(message = 'Access forbidden') {
        super(message, { code: 'FORBIDDEN' });
        this.name = 'ForbiddenError';
    }
}
exports.ForbiddenError = ForbiddenError;
class UserInputError extends GraphQLError {
    constructor(message, extensions) {
        super(message, { code: 'BAD_USER_INPUT', ...extensions });
        this.name = 'UserInputError';
    }
}
exports.UserInputError = UserInputError;
class ValidationError extends GraphQLError {
    constructor(message, extensions) {
        super(message, { code: 'VALIDATION_ERROR', ...extensions });
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
class NotFoundError extends GraphQLError {
    constructor(message = 'Resource not found') {
        super(message, { code: 'NOT_FOUND' });
        this.name = 'NotFoundError';
    }
}
exports.NotFoundError = NotFoundError;
