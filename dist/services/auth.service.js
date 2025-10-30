"use strict";
/**
 * Authentication Service
 * Business logic layer for authentication operations
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const base_service_1 = require("./base.service");
const jwt_service_1 = require("./jwt.service");
const user_repository_1 = require("../repositories/user.repository");
const errors_1 = require("../utils/errors");
class AuthService extends base_service_1.BaseService {
    jwtService;
    userRepository;
    constructor(jwtService, userRepository) {
        super();
        this.jwtService = jwtService || new jwt_service_1.JWTService();
        this.userRepository = userRepository || new user_repository_1.UserRepository();
    }
    /**
     * Authenticate user and generate tokens
     */
    async login(credentials) {
        this.logInfo('Attempting user login', { uniqueId: credentials.uniqueId });
        // Find user by unique ID
        const user = await this.userRepository.findByUniqueId(credentials.uniqueId);
        if (!user) {
            throw new errors_1.AppError('Invalid credentials', 401);
        }
        // Verify password
        if (!user.password) {
            this.logError('Login failed: User password not found', { uniqueId: credentials.uniqueId });
            throw new errors_1.AppError('Invalid credentials', 401);
        }
        const bcrypt = require('bcrypt');
        const isValidPassword = await bcrypt.compare(credentials.password, user.password);
        if (!isValidPassword) {
            throw new errors_1.AppError('Invalid credentials', 401);
        }
        // Update last login
        await this.userRepository.updateLastLogin(user.id);
        // Generate tokens
        const tokenPayload = {
            userId: user.id.toString(),
            uniqueId: user.uniqueId,
            email: user.email,
            role: user.role?.name,
            agency: user.agency,
            mobile: user.mobile,
            firstName: user.firstName,
            lastName: user.lastName,
            portalSlug: user.portalSlug
        };
        const token = this.jwtService.generateToken(tokenPayload);
        const refreshToken = this.jwtService.generateRefreshToken({
            userId: user.id.toString(),
            uniqueId: user.uniqueId,
            email: user.email
        });
        // Remove password from response
        const { password, ...userWithoutPassword } = user;
        this.logInfo('User logged in successfully', {
            userId: user.id.toString(),
            uniqueId: user.uniqueId,
            role: user.role?.name,
            agency: user.agency,
            mobile: user.mobile,
            firstName: user.firstName,
            lastName: user.lastName,
            portalSlug: user.portalSlug,
            email: user.email
        });
        return {
            accessToken: token,
            refreshToken,
            user: userWithoutPassword
        };
    }
    /**
     * Authenticate user using unique ID and mobile number
     */
    async mobileLogin(credentials) {
        this.logInfo('Attempting mobile login', { uniqueId: credentials.uniqueId, mobile: credentials.mobile });
        // Find user by unique ID
        const user = await this.userRepository.findByUniqueId(credentials.uniqueId);
        if (!user) {
            throw new errors_1.AppError('Invalid credentials', 401);
        }
        // Verify mobile number
        if (!user.mobile || user.mobile !== credentials.mobile) {
            this.logError('Mobile login failed: Mobile number mismatch', {
                uniqueId: credentials.uniqueId,
                providedMobile: credentials.mobile,
                storedMobile: user.mobile
            });
            throw new errors_1.AppError('Invalid credentials', 401);
        }
        // Update last login
        await this.userRepository.updateLastLogin(user.id);
        // Generate tokens
        const tokenPayload = {
            userId: user.id.toString(),
            uniqueId: user.uniqueId,
            email: user.email,
            role: user.role?.name,
            agency: user.agency,
            mobile: user.mobile,
            firstName: user.firstName,
            lastName: user.lastName,
            portalSlug: user.portalSlug
        };
        const token = this.jwtService.generateToken(tokenPayload);
        const refreshToken = this.jwtService.generateRefreshToken({
            userId: user.id.toString(),
            uniqueId: user.uniqueId,
            email: user.email,
            agency: user.agency,
            mobile: user.mobile,
            firstName: user.firstName,
            lastName: user.lastName,
            portalSlug: user.portalSlug
        });
        // Remove password from response
        const { password, ...userWithoutPassword } = user;
        this.logInfo('User logged in successfully via mobile', {
            userId: user.id,
            uniqueId: user.uniqueId,
            mobile: user.mobile,
            role: user.role?.name,
            agency: user.agency,
            firstName: user.firstName,
            lastName: user.lastName,
            portalSlug: user.portalSlug
        });
        return {
            accessToken: token,
            refreshToken,
            user: userWithoutPassword
        };
    }
    /**
     * Register new user
     */
    async registerUser(userData, createdBy) {
        try {
            this.logInfo('Attempting user registration', {
                email: userData.email,
                uniqueId: userData.uniqueId,
                createdBy
            });
            // Check if unique ID already exists
            const existingUserByUniqueId = await this.userRepository.findByUniqueId(userData.uniqueId);
            if (existingUserByUniqueId) {
                throw new errors_1.AppError('User with this unique ID already exists', 409);
            }
            // Check if email already exists
            const existingUserByEmail = await this.userRepository.findByEmail(userData.email);
            if (existingUserByEmail) {
                throw new errors_1.AppError('User with this email already exists', 409);
            }
            // Create user
            const newUser = await this.userRepository.create(userData, createdBy);
            // Generate tokens for the new user
            const tokenPayload = {
                userId: newUser.id.toString(),
                uniqueId: newUser.uniqueId,
                email: newUser.email,
                role: newUser.role?.name,
                agency: newUser.agency,
                mobile: newUser.mobile,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                portalSlug: newUser.portalSlug
            };
            const token = this.jwtService.generateToken(tokenPayload);
            const refreshToken = this.jwtService.generateRefreshToken({
                userId: newUser.id.toString(),
                uniqueId: newUser.uniqueId,
                email: newUser.email,
                agency: newUser.agency,
                mobile: newUser.mobile,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                portalSlug: newUser.portalSlug
            });
            // Remove password from response
            const { password, ...userWithoutPassword } = newUser;
            this.logInfo('User registered successfully', {
                newUserId: newUser.id,
                email: newUser.email,
                uniqueId: newUser.uniqueId,
                createdBy
            });
            return {
                accessToken: token,
                refreshToken,
                user: userWithoutPassword
            };
        }
        catch (error) {
            this.handleServiceError(error, 'User registration failed', {
                email: userData.email,
                uniqueId: userData.uniqueId,
                createdBy
            });
        }
    }
    /**
     * Refresh authentication token
     */
    async refreshToken(refreshToken) {
        try {
            this.logInfo('Attempting token refresh');
            // Verify refresh token
            const decoded = this.jwtService.verifyRefreshToken(refreshToken);
            // Get user
            const user = await this.userRepository.findById(parseInt(decoded.userId));
            if (!user || !user.isActive) {
                throw new errors_1.AppError('Invalid refresh token', 401);
            }
            // Generate new tokens
            const tokenPayload = {
                userId: user.id.toString(),
                uniqueId: user.uniqueId,
                email: user.email,
                role: user.role?.name,
                agency: user.agency,
                mobile: user.mobile,
                firstName: user.firstName,
                lastName: user.lastName,
                portalSlug: user.portalSlug
            };
            const newToken = this.jwtService.generateToken(tokenPayload);
            const newRefreshToken = this.jwtService.generateRefreshToken({
                userId: user.id.toString(),
                uniqueId: user.uniqueId,
                email: user.email,
                agency: user.agency,
                mobile: user.mobile,
                firstName: user.firstName,
                lastName: user.lastName,
                portalSlug: user.portalSlug
            });
            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            this.logInfo('Token refreshed successfully', {
                userId: user.id,
                uniqueId: user.uniqueId,
                agency: user.agency,
                mobile: user.mobile,
                firstName: user.firstName,
                lastName: user.lastName,
                portalSlug: user.portalSlug
            });
            return {
                accessToken: newToken,
                refreshToken: newRefreshToken,
                user: userWithoutPassword
            };
        }
        catch (error) {
            this.handleServiceError(error, 'Token refresh failed');
        }
    }
    /**
     * Logout user
     */
    async logout(userId) {
        try {
            this.logInfo('User logout', { userId });
            // TODO: Implement token blacklisting or remove refresh token from database
            // For now, we'll just log the logout event
            this.logInfo('User logged out successfully', { userId });
        }
        catch (error) {
            this.handleServiceError(error, 'Logout failed', { userId });
        }
    }
    /**
     * Get current user profile
     */
    async getCurrentUser(userId) {
        try {
            this.logInfo('Getting current user profile', { userId });
            const user = await this.userRepository.findById(userId);
            if (!user) {
                throw new errors_1.AppError('User not found', 404);
            }
            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            this.logInfo('Current user profile retrieved', {
                userId: user.id,
                uniqueId: user.uniqueId
            });
            return userWithoutPassword;
        }
        catch (error) {
            this.handleServiceError(error, 'Get current user failed', { userId });
        }
    }
}
exports.AuthService = AuthService;
