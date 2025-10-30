"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoleDirective = exports.requireRole = exports.createGraphQLContext = exports.requireAuthMiddleware = exports.authenticateMiddleware = void 0;
const graphql_errors_1 = require("../utils/graphql-errors");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
const logger_1 = require("../utils/logger");
const mysql_1 = require("../database/mysql");
/**
 * Extract token from Authorization header
 */
const extractToken = (req) => {
    const authHeader = req.headers.authorization;
    if (!authHeader)
        return null;
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer')
        return null;
    return parts[1] || null;
};
/**
 * Verify JWT token
 */
const verifyToken = (token) => {
    try {
        return jsonwebtoken_1.default.verify(token, environment_1.jwtConfig.secret);
    }
    catch (error) {
        throw new graphql_errors_1.AuthenticationError('Invalid or expired token');
    }
};
/**
 * Get user from database
 */
const getUserById = async (userId) => {
    try {
        const user = await (0, mysql_1.executeQueryOne)(`SELECT u.*, r.name as role_name, r.display_name as role_display_name, r.level as role_level
       FROM user u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.id = ? AND u.is_active = 1`, [userId]);
        if (!user) {
            return null;
        }
        return {
            id: user.id,
            unique_id: user.unique_id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name,
            portal_slug: user.portal_slug,
            role_id: user.role_id,
            is_active: user.is_active,
            last_login_at: user.last_login_at,
            password_changed_at: user.password_changed_at,
            created_by: user.created_by,
            created_at: user.created_at,
            updated_at: user.updated_at,
            password: user.password,
            mobile: user.mobile,
            agency: user.agency,
            role: user.role_name ? {
                id: user.role_id,
                name: user.role_name,
                display_name: user.role_display_name || '',
                level: user.role_level || 0
            } : undefined,
            phone: user.phone,
            avatar_url: user.avatar_url,
            timezone: user.timezone,
            language: user.language,
            preferences: user.preferences,
            role_name: user.role_name,
            role_display_name: user.role_display_name,
            role_level: user.role_level,
        };
    }
    catch (error) {
        logger_1.logger.error('Failed to get user from database', { userId, error });
        return null;
    }
};
/**
 * Express middleware for authentication
 */
const authenticateMiddleware = async (req, res, next) => {
    try {
        const token = extractToken(req);
        if (!token) {
            return next();
        }
        const payload = verifyToken(token);
        const user = await getUserById(payload.userId);
        req.user = user;
        next();
    }
    catch (error) {
        logger_1.logger.error('Authentication middleware error', { error });
        next();
    }
};
exports.authenticateMiddleware = authenticateMiddleware;
/**
 * Express middleware for required authentication
 */
const requireAuthMiddleware = async (req, res, next) => {
    try {
        const token = extractToken(req);
        if (!token) {
            res.status(401).json({
                success: false,
                error: 'Authentication required',
                timestamp: new Date().toISOString(),
            });
            return;
        }
        const payload = verifyToken(token);
        const user = await getUserById(payload.userId);
        req.user = user;
        next();
    }
    catch (error) {
        logger_1.logger.error('Required authentication middleware error', { error });
        res.status(401).json({
            success: false,
            error: 'Invalid or expired token',
            timestamp: new Date().toISOString(),
        });
    }
};
exports.requireAuthMiddleware = requireAuthMiddleware;
/**
 * GraphQL context creator for authentication
 */
const createGraphQLContext = async (req, res) => {
    const requestId = req.headers['x-request-id'] || `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    try {
        const token = extractToken(req);
        let user = undefined;
        if (token) {
            const payload = verifyToken(token);
            user = await getUserById(payload.userId) || undefined;
        }
        return {
            req: req,
            res,
            user,
            requestId,
        };
    }
    catch (error) {
        logger_1.logger.error('GraphQL context creation error', { error, requestId });
        return {
            req: req,
            res,
            user: undefined,
            requestId,
        };
    }
};
exports.createGraphQLContext = createGraphQLContext;
/**
 * Role-based authorization middleware
 */
const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({
                success: false,
                error: 'Authentication required',
                timestamp: new Date().toISOString(),
            });
            return;
        }
        if (!req.user?.role?.name || !allowedRoles.includes(req.user.role.name)) {
            res.status(403).json({
                success: false,
                error: 'Insufficient permissions',
                timestamp: new Date().toISOString(),
            });
            return;
        }
        next();
    };
};
exports.requireRole = requireRole;
/**
 * GraphQL directive for role-based authorization
 */
const requireRoleDirective = (allowedRoles) => {
    return (next, _source, _args, context) => {
        if (!context.user) {
            throw new graphql_errors_1.AuthenticationError('Authentication required');
        }
        if (!context.user.role?.name || !allowedRoles.includes(context.user.role.name)) {
            throw new graphql_errors_1.AuthenticationError('Insufficient permissions');
        }
        return next();
    };
};
exports.requireRoleDirective = requireRoleDirective;
