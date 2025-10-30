"use strict";
/**
 * Authentication Controller - Refactored with Enterprise Architecture
 * Handles user authentication, registration, and token management
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.logout = exports.refreshToken = exports.registerUser = exports.mobileLogin = exports.login = exports.authController = exports.AuthController = void 0;
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const service_container_1 = require("../container/service-container");
/**
 * Authentication Controller with proper enterprise architecture
 */
class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService || (0, service_container_1.getAuthService)();
    }
    /**
     * @swagger
     * /api/auth/login:
     *   post:
     *     summary: User login
     *     tags: [Authentication]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/LoginInput'
     *     responses:
     *       200:
     *         description: Login successful
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginResponse'
     *       401:
     *         description: Invalid credentials
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    login = async (req, res, next) => {
        try {
            const result = await this.authService.login(req.body);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('AUTH', 'LOGIN_SUCCESS'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/auth/mobile-login:
     *   post:
     *     summary: User login with mobile number
     *     description: Authenticate user using unique ID and mobile number instead of password
     *     tags: [Authentication]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - uniqueId
     *               - mobile
     *             properties:
     *               uniqueId:
     *                 type: string
     *                 example: "USER001"
     *                 description: "User's unique identifier"
     *               mobile:
     *                 type: string
     *                 example: "+1234567890"
     *                 description: "User's mobile phone number"
     *     responses:
     *       200:
     *         description: Mobile login successful
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginResponse'
     *       401:
     *         description: Invalid credentials
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    mobileLogin = async (req, res, next) => {
        try {
            const result = await this.authService.mobileLogin(req.body);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('AUTH', 'LOGIN_SUCCESS'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/auth/register:
     *   post:
     *     summary: Register new user
     *     description: Register a new user (Super Admin, Portal Admin, or Admin role required)
     *     tags: [Authentication]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/RegisterUserInput'
     *     responses:
     *       201:
     *         description: User registered successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginResponse'
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       403:
     *         description: Super Admin, Portal Admin, or Admin role required
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       409:
     *         description: User already exists
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    registerUser = async (req, res, next) => {
        try {
            // Check if user has Super Admin or Portal Admin role
            const allowedRoles = ['super_admin', 'portal_admin', 'admin'];
            if (!req.user || !allowedRoles.includes(req.user.role?.name || '')) {
                return response_1.ResponseHelper.forbidden(res, messages_1.MessageHelper.getError('AUTH', 'INSUFFICIENT_PERMISSIONS'));
            }
            const result = await this.authService.registerUser(req.body, req.user.id);
            return response_1.ResponseHelper.created(res, result, messages_1.MessageHelper.getSuccess('USER', 'CREATE_SUCCESS'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/auth/refresh:
     *   post:
     *     summary: Refresh authentication token
     *     tags: [Authentication]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/RefreshTokenInput'
     *     responses:
     *       200:
     *         description: Token refreshed successfully
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/LoginResponse'
     *       401:
     *         description: Invalid refresh token
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       400:
     *         description: Validation error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    refreshToken = async (req, res, next) => {
        try {
            const { refreshToken } = req.body;
            const result = await this.authService.refreshToken(refreshToken);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('AUTH', 'TOKEN_REFRESHED'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/auth/logout:
     *   post:
     *     summary: User logout
     *     tags: [Authentication]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: Logout successful
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Success'
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    logout = async (req, res, next) => {
        try {
            if (!req.user) {
                return response_1.ResponseHelper.unauthorized(res, messages_1.MessageHelper.getError('AUTH', 'UNAUTHENTICATED'));
            }
            await this.authService.logout(req.user.id);
            return response_1.ResponseHelper.success(res, { message: 'Logged out successfully' }, messages_1.MessageHelper.getSuccess('AUTH', 'LOGOUT_SUCCESS'));
        }
        catch (error) {
            next(error);
        }
    };
    /**
     * @swagger
     * /api/auth/me:
     *   get:
     *     summary: Get current user profile
     *     tags: [Authentication]
     *     security:
     *       - bearerAuth: []
     *     responses:
     *       200:
     *         description: User profile retrieved successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                 data:
     *                   $ref: '#/components/schemas/User'
     *                 message:
     *                   type: string
     *                 timestamp:
     *                   type: string
     *       401:
     *         description: Unauthorized
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    getCurrentUser = async (req, res, next) => {
        try {
            if (!req.user) {
                return response_1.ResponseHelper.unauthorized(res, messages_1.MessageHelper.getError('AUTH', 'UNAUTHENTICATED'));
            }
            const result = await this.authService.getCurrentUser(req.user.id);
            return response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.getSuccess('USER', 'PROFILE_RETRIEVED'));
        }
        catch (error) {
            next(error);
        }
    };
}
exports.AuthController = AuthController;
// Export singleton instance
exports.authController = new AuthController();
// Export individual methods for backward compatibility
exports.login = exports.authController.login;
exports.mobileLogin = exports.authController.mobileLogin;
exports.registerUser = exports.authController.registerUser;
exports.refreshToken = exports.authController.refreshToken;
exports.logout = exports.authController.logout;
exports.getCurrentUser = exports.authController.getCurrentUser;
