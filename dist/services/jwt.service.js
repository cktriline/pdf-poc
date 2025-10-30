"use strict";
/**
 * JWT Service
 * Handles JWT token generation and verification
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWTService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const base_service_1 = require("./base.service");
class JWTService extends base_service_1.BaseService {
    accessTokenSecret;
    refreshTokenSecret;
    accessTokenExpiry;
    refreshTokenExpiry;
    constructor() {
        super();
        this.accessTokenSecret = process.env.JWT_SECRET || 'your-secret-key';
        this.refreshTokenSecret = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key';
        this.accessTokenExpiry = process.env.JWT_EXPIRES_IN || process.env.JWT_EXPIRY || '30d';
        this.refreshTokenExpiry = process.env.JWT_REFRESH_EXPIRY || '7d';
        this.logInfo('JWT Service initialized', {
            accessTokenExpiry: this.accessTokenExpiry,
            refreshTokenExpiry: this.refreshTokenExpiry
        });
    }
    /**
     * Generate access token
     */
    generateToken(payload) {
        try {
            const token = jsonwebtoken_1.default.sign(payload, this.accessTokenSecret, {
                expiresIn: this.accessTokenExpiry,
                issuer: 'convergentview-portal',
                audience: 'convergentview-users'
            });
            this.logInfo('Access token generated', { userId: payload.userId });
            return token;
        }
        catch (error) {
            this.logError('Error generating access token', { error, payload: { ...payload, userId: payload.userId } });
            throw error;
        }
    }
    /**
     * Generate refresh token
     */
    generateRefreshToken(payload) {
        try {
            const refreshPayload = {
                ...payload,
                type: 'refresh'
            };
            const token = jsonwebtoken_1.default.sign(refreshPayload, this.refreshTokenSecret, {
                expiresIn: this.refreshTokenExpiry,
                issuer: 'convergentview-portal',
                audience: 'convergentview-users'
            });
            this.logInfo('Refresh token generated', { userId: payload.userId });
            return token;
        }
        catch (error) {
            this.logError('Error generating refresh token', { error, payload: { ...payload, userId: payload.userId } });
            throw error;
        }
    }
    /**
     * Verify access token
     */
    verifyToken(token) {
        try {
            const decoded = jsonwebtoken_1.default.verify(token, this.accessTokenSecret, {
                issuer: 'convergentview-portal',
                audience: 'convergentview-users'
            });
            this.logInfo('Access token verified', { userId: decoded.userId });
            return decoded;
        }
        catch (error) {
            this.logError('Error verifying access token', { error });
            throw error;
        }
    }
    /**
     * Verify refresh token
     */
    verifyRefreshToken(token) {
        try {
            const decoded = jsonwebtoken_1.default.verify(token, this.refreshTokenSecret, {
                issuer: 'convergentview-portal',
                audience: 'convergentview-users'
            });
            // Verify this is a refresh token
            if (decoded.type !== 'refresh') {
                throw new Error('Invalid token type');
            }
            this.logInfo('Refresh token verified', { userId: decoded.userId });
            return {
                userId: decoded.userId,
                uniqueId: decoded.uniqueId,
                email: decoded.email
            };
        }
        catch (error) {
            this.logError('Error verifying refresh token', { error });
            throw error;
        }
    }
    /**
     * Decode token without verification (for debugging)
     */
    decodeToken(token) {
        try {
            return jsonwebtoken_1.default.decode(token);
        }
        catch (error) {
            this.logError('Error decoding token', { error });
            throw error;
        }
    }
    /**
     * Check if token is expired
     */
    isTokenExpired(token) {
        try {
            const decoded = jsonwebtoken_1.default.decode(token);
            if (!decoded || !decoded.exp) {
                return true;
            }
            const currentTime = Math.floor(Date.now() / 1000);
            return decoded.exp < currentTime;
        }
        catch (error) {
            this.logError('Error checking token expiry', { error });
            return true;
        }
    }
    /**
     * Get token expiry time
     */
    getTokenExpiry(token) {
        try {
            const decoded = jsonwebtoken_1.default.decode(token);
            if (!decoded || !decoded.exp) {
                return null;
            }
            return new Date(decoded.exp * 1000);
        }
        catch (error) {
            this.logError('Error getting token expiry', { error });
            return null;
        }
    }
}
exports.JWTService = JWTService;
