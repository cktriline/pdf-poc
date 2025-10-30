"use strict";
/**
 * Async Handler Utility
 * Wraps async functions to catch errors and pass them to Express error handler
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.asyncHandler = void 0;
/**
 * Async handler wrapper for Express routes
 * Catches async errors and passes them to Express error handler
 */
const asyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};
exports.asyncHandler = asyncHandler;
