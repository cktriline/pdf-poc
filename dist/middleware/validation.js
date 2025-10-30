"use strict";
/**
 * Validation Middleware
 * PRIMARY USED IN PMT DASHBOARD - Request validation using DTOs
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDto = validateDto;
exports.validateQuery = validateQuery;
exports.validateBody = validateBody;
exports.validateParams = validateParams;
exports.validateBusinessRules = validateBusinessRules;
exports.sanitizeInput = sanitizeInput;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const response_1 = require("../utils/response");
const logger_1 = require("../utils/logger");
/**
 * Validation middleware factory that creates middleware for specific DTO classes
 */
function validateDto(dtoClass) {
    return async (req, res, next) => {
        try {
            // Transform the request body/query to DTO instance
            const dto = (0, class_transformer_1.plainToClass)(dtoClass, req.method === 'GET' ? req.query : req.body);
            // Validate the DTO
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                const validationErrors = formatValidationErrors(errors);
                logger_1.logger.warn('Validation failed', {
                    path: req.path,
                    method: req.method,
                    errors: validationErrors,
                    body: req.body,
                    query: req.query
                });
                return response_1.ResponseHelper.validationError(res, 'Validation failed', validationErrors);
            }
            // Replace the request body/query with the validated and transformed DTO
            if (req.method === 'GET') {
                req.query = dto;
            }
            else {
                req.body = dto;
            }
            next();
        }
        catch (error) {
            logger_1.logger.error('Validation middleware error:', { error, path: req.path });
            return response_1.ResponseHelper.error(res, 'Validation error', 500);
        }
    };
}
/**
 * Format validation errors for response
 */
function formatValidationErrors(errors) {
    return errors.map(error => ({
        field: error.property,
        value: error.value,
        constraints: error.constraints,
        children: error.children?.length > 0 ? formatValidationErrors(error.children) : undefined
    }));
}
/**
 * Middleware to validate query parameters specifically
 */
function validateQuery(dtoClass) {
    return async (req, res, next) => {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtoClass, req.query);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                const validationErrors = formatValidationErrors(errors);
                logger_1.logger.warn('Query validation failed', {
                    path: req.path,
                    method: req.method,
                    errors: validationErrors,
                    query: req.query
                });
                return response_1.ResponseHelper.validationError(res, 'Query validation failed', validationErrors);
            }
            req.query = dto;
            next();
        }
        catch (error) {
            logger_1.logger.error('Query validation middleware error:', { error, path: req.path });
            return response_1.ResponseHelper.error(res, 'Query validation error', 500);
        }
    };
}
/**
 * Middleware to validate request body specifically
 */
function validateBody(dtoClass) {
    return async (req, res, next) => {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtoClass, req.body);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                const validationErrors = formatValidationErrors(errors);
                logger_1.logger.warn('Body validation failed', {
                    path: req.path,
                    method: req.method,
                    errors: validationErrors,
                    body: req.body
                });
                return response_1.ResponseHelper.validationError(res, 'Body validation failed', validationErrors);
            }
            req.body = dto;
            next();
        }
        catch (error) {
            logger_1.logger.error('Body validation middleware error:', { error, path: req.path });
            return response_1.ResponseHelper.error(res, 'Body validation error', 500);
        }
    };
}
/**
 * Middleware to validate route parameters
 */
function validateParams(dtoClass) {
    return async (req, res, next) => {
        try {
            const dto = (0, class_transformer_1.plainToClass)(dtoClass, req.params);
            const errors = await (0, class_validator_1.validate)(dto);
            if (errors.length > 0) {
                const validationErrors = formatValidationErrors(errors);
                logger_1.logger.warn('Params validation failed', {
                    path: req.path,
                    method: req.method,
                    errors: validationErrors,
                    params: req.params
                });
                return response_1.ResponseHelper.validationError(res, 'Params validation failed', validationErrors);
            }
            req.params = dto;
            next();
        }
        catch (error) {
            logger_1.logger.error('Params validation middleware error:', { error, path: req.path });
            return response_1.ResponseHelper.error(res, 'Params validation error', 500);
        }
    };
}
/**
 * Custom validation for specific business rules
 */
function validateBusinessRules(rules) {
    return (req, res, next) => {
        try {
            for (const rule of rules) {
                if (!rule.condition()) {
                    logger_1.logger.warn('Business rule validation failed', {
                        path: req.path,
                        method: req.method,
                        message: rule.message,
                        body: req.body,
                        query: req.query
                    });
                    return response_1.ResponseHelper.validationError(res, rule.message);
                }
            }
            next();
        }
        catch (error) {
            logger_1.logger.error('Business rule validation error:', { error, path: req.path });
            return response_1.ResponseHelper.error(res, 'Business rule validation error', 500);
        }
    };
}
/**
 * Sanitize input middleware
 */
function sanitizeInput(req, res, next) {
    try {
        // Sanitize query parameters
        if (req.query) {
            for (const key in req.query) {
                if (typeof req.query[key] === 'string') {
                    req.query[key] = req.query[key].trim();
                }
            }
        }
        // Sanitize body parameters
        if (req.body) {
            sanitizeObject(req.body);
        }
        // Sanitize params
        if (req.params) {
            sanitizeObject(req.params);
        }
        next();
    }
    catch (error) {
        logger_1.logger.error('Input sanitization error:', { error, path: req.path });
        return response_1.ResponseHelper.error(res, 'Input sanitization error', 500);
    }
}
/**
 * Recursively sanitize object properties
 */
function sanitizeObject(obj) {
    if (typeof obj !== 'object' || obj === null)
        return;
    for (const key in obj) {
        if (typeof obj[key] === 'string') {
            obj[key] = obj[key].trim();
        }
        else if (typeof obj[key] === 'object') {
            sanitizeObject(obj[key]);
        }
    }
}
