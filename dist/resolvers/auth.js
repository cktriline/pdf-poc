"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.me = exports.changePassword = exports.logoutUser = exports.refreshToken = exports.loginUser = exports.registerUser = void 0;
const graphql_errors_1 = require("../utils/graphql-errors");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
const auth_1 = require("../schemas/auth");
const logger_1 = require("../utils/logger");
const mysql_1 = require("../database/mysql");
/**
 * Generate JWT token
 */
const generateToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, environment_1.jwtConfig.secret, {
        expiresIn: environment_1.jwtConfig.expiresIn,
    });
};
/**
 * Generate refresh token
 */
const generateRefreshToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, environment_1.jwtConfig.secret, {
        expiresIn: environment_1.jwtConfig.refreshExpiresIn,
    });
};
/**
 * Hash password
 */
const hashPassword = async (password) => {
    return bcryptjs_1.default.hash(password, 12);
};
/**
 * Verify password
 */
const verifyPassword = async (password, hash) => {
    return bcryptjs_1.default.compare(password, hash);
};
/**
 * Register a new user
 */
const registerUser = async (parent, args, context) => {
    try {
        const validatedInput = auth_1.registerSchema.parse(args.input);
        // Check if user already exists (by unique_id or email)
        const existingUser = await (0, mysql_1.executeQueryOne)('SELECT id FROM user WHERE unique_id = ? OR email = ?', [validatedInput.uniqueId, validatedInput.email]);
        if (existingUser) {
            throw new graphql_errors_1.UserInputError('User with this Unique ID or email already exists');
        }
        // Hash password
        const hashedPassword = await hashPassword(validatedInput.password);
        // Create user
        const result = await (0, mysql_1.executeInsert)(`INSERT INTO user (unique_id, email, password, first_name, last_name, portal_slug, role_id, is_active, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`, [
            validatedInput.uniqueId,
            validatedInput.email,
            hashedPassword,
            validatedInput.firstName,
            validatedInput.lastName,
            validatedInput.portalSlug,
            validatedInput.roleId,
            true,
            context.user?.id || null, // Super Admin who is creating the user
        ]);
        const userId = result.insertId;
        // Get created user with role information
        const user = await (0, mysql_1.executeQueryOne)(`SELECT u.id, u.unique_id, u.email, u.first_name, u.last_name, u.portal_slug, u.role_id, u.is_active, u.created_at, u.updated_at,
              r.name as role_name, r.display_name as role_display_name, r.level as role_level
       FROM user u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`, [userId]);
        if (!user) {
            throw new Error('Failed to create user');
        }
        // Generate tokens
        const token = generateToken({ userId: user.id, uniqueId: user.unique_id, email: user.email, role: user.role_name });
        const refreshToken = generateRefreshToken({ userId: user.id, uniqueId: user.unique_id, email: user.email });
        // Store refresh token in cache
        // TODO: Store refresh token in database or implement caching later
        logger_1.logger.info('User registered successfully', { userId: user.id, uniqueId: user.unique_id, email: user.email });
        return {
            token,
            refreshToken,
            user: {
                id: user.id,
                uniqueId: user.unique_id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                portalSlug: user.portal_slug,
                role: user.role_name ? {
                    id: user.role_id,
                    name: user.role_name,
                    displayName: user.role_display_name,
                    level: user.role_level,
                } : null,
                isActive: user.is_active,
                createdAt: user.created_at,
                updatedAt: user.updated_at,
            },
        };
    }
    catch (error) {
        logger_1.logger.error('User registration failed:', { error });
        throw error;
    }
};
exports.registerUser = registerUser;
/**
 * Login user
 */
const loginUser = async (parent, args, context) => {
    try {
        const validatedInput = auth_1.loginSchema.parse(args.input);
        // Find user by unique_id
        const user = await (0, mysql_1.executeQueryOne)(`SELECT u.id, u.unique_id, u.email, u.password, u.first_name, u.last_name, u.portal_slug, u.role_id, u.is_active, u.created_at, u.updated_at,
              r.name as role_name, r.display_name as role_display_name, r.level as role_level
       FROM user u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.unique_id = ?`, [validatedInput.uniqueId]);
        if (!user) {
            throw new graphql_errors_1.AuthenticationError('Invalid credentials');
        }
        if (!user.is_active) {
            throw new graphql_errors_1.AuthenticationError('Account is deactivated');
        }
        // Verify password
        const isValidPassword = await verifyPassword(validatedInput.password, user.password || '');
        if (!isValidPassword) {
            throw new graphql_errors_1.AuthenticationError('Invalid credentials');
        }
        // Generate tokens
        const token = generateToken({ userId: user.id, uniqueId: user.unique_id, email: user.email, role: user.role_name });
        const refreshToken = generateRefreshToken({ userId: user.id, uniqueId: user.unique_id, email: user.email });
        // Store refresh token in cache
        // TODO: Store refresh token in database or implement caching later
        logger_1.logger.info('User logged in successfully', { userId: user.id, uniqueId: user.unique_id, email: user.email });
        return {
            token,
            refreshToken,
            user: {
                id: user.id,
                uniqueId: user.unique_id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                portalSlug: user.portal_slug,
                role: user.role_name ? {
                    id: user.role_id,
                    name: user.role_name,
                    displayName: user.role_display_name,
                    level: user.role_level,
                } : null,
                isActive: user.is_active,
                createdAt: user.created_at,
                updatedAt: user.updated_at,
            },
        };
    }
    catch (error) {
        logger_1.logger.error('User login failed:', { error });
        throw error;
    }
};
exports.loginUser = loginUser;
/**
 * Refresh token
 */
const refreshToken = async (parent, args, context) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(args.refreshToken, environment_1.jwtConfig.secret);
        // Get user with role information
        const user = await (0, mysql_1.executeQueryOne)(`SELECT u.id, u.unique_id, u.email, u.first_name, u.last_name, u.portal_slug, u.role_id, u.is_active, u.created_at, u.updated_at,
              r.name as role_name, r.display_name as role_display_name, r.level as role_level
       FROM user u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`, [decoded.userId]);
        if (!user || !user.is_active) {
            throw new graphql_errors_1.AuthenticationError('User not found or inactive');
        }
        // Generate new tokens
        const newToken = generateToken({ userId: user.id, uniqueId: user.unique_id, email: user.email, role: user.role_name });
        const newRefreshToken = generateRefreshToken({ userId: user.id, uniqueId: user.unique_id, email: user.email });
        // Update refresh token in cache
        // TODO: Store refresh token in database or implement caching later
        logger_1.logger.info('Token refreshed successfully', { userId: user.id, uniqueId: user.unique_id });
        return {
            token: newToken,
            refreshToken: newRefreshToken,
            user: {
                id: user.id,
                uniqueId: user.unique_id,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                portalSlug: user.portal_slug,
                role: user.role_name ? {
                    id: user.role_id,
                    name: user.role_name,
                    displayName: user.role_display_name,
                    level: user.role_level,
                } : null,
                isActive: user.is_active,
                createdAt: user.created_at,
                updatedAt: user.updated_at,
            },
        };
    }
    catch (error) {
        logger_1.logger.error('Token refresh failed:', { error });
        throw new graphql_errors_1.AuthenticationError('Invalid refresh token');
    }
};
exports.refreshToken = refreshToken;
/**
 * Logout user
 */
const logoutUser = async (parent, args, context) => {
    if (!context.user) {
        throw new graphql_errors_1.AuthenticationError('Authentication required');
    }
    try {
        // Remove refresh token from cache
        // TODO: Remove refresh token from database or implement caching later
        logger_1.logger.info('User logged out successfully', { userId: context.user.id });
        return true;
    }
    catch (error) {
        logger_1.logger.error('User logout failed:', { error });
        throw error;
    }
};
exports.logoutUser = logoutUser;
/**
 * Change password
 */
const changePassword = async (parent, args, context) => {
    if (!context.user) {
        throw new graphql_errors_1.AuthenticationError('Authentication required');
    }
    try {
        const validatedInput = auth_1.changePasswordSchema.parse(args.input);
        // Get user with password
        const user = await (0, mysql_1.executeQueryOne)('SELECT id, password FROM user WHERE id = ?', [context.user.id]);
        if (!user) {
            throw new graphql_errors_1.AuthenticationError('User not found');
        }
        // Verify current password
        const isValidPassword = await verifyPassword(validatedInput.currentPassword, user.password || '');
        if (!isValidPassword) {
            throw new graphql_errors_1.UserInputError('Current password is incorrect');
        }
        // Hash new password
        const hashedPassword = await hashPassword(validatedInput.newPassword);
        // Update password
        await (0, mysql_1.executeQuery)('UPDATE user SET password = ?, updated_at = NOW() WHERE id = ?', [hashedPassword, context.user.id]);
        logger_1.logger.info('Password changed successfully', { userId: context.user.id });
        return true;
    }
    catch (error) {
        logger_1.logger.error('Password change failed:', { error });
        throw error;
    }
};
exports.changePassword = changePassword;
/**
 * Get current user
 */
const me = async (parent, args, context) => {
    if (!context.user) {
        throw new graphql_errors_1.AuthenticationError('Authentication required');
    }
    return {
        id: context.user.id,
        uniqueId: context.user.unique_id,
        email: context.user.email,
        firstName: context.user.first_name,
        lastName: context.user.last_name,
        portalSlug: context.user.portal_slug,
        role: context.user.role,
        isActive: context.user.is_active,
        createdAt: context.user.created_at,
        updatedAt: context.user.updated_at,
    };
};
exports.me = me;
