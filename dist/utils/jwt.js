"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeToken = exports.verifyToken = exports.generateRefreshToken = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
/**
 * Generate JWT token
 */
const generateToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, environment_1.jwtConfig.secret, {
        expiresIn: environment_1.jwtConfig.expiresIn,
    });
};
exports.generateToken = generateToken;
/**
 * Generate refresh token
 */
const generateRefreshToken = (payload) => {
    return jsonwebtoken_1.default.sign(payload, environment_1.jwtConfig.secret, {
        expiresIn: environment_1.jwtConfig.refreshExpiresIn,
    });
};
exports.generateRefreshToken = generateRefreshToken;
/**
 * Verify JWT token
 */
const verifyToken = (token) => {
    return jsonwebtoken_1.default.verify(token, environment_1.jwtConfig.secret);
};
exports.verifyToken = verifyToken;
/**
 * Decode JWT token without verification
 */
const decodeToken = (token) => {
    return jsonwebtoken_1.default.decode(token);
};
exports.decodeToken = decodeToken;
