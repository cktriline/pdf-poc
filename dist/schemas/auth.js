"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProfileSchema = exports.refreshTokenSchema = exports.changePasswordSchema = exports.passwordResetSchema = exports.passwordResetRequestSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
/**
 * User registration schema (for Super Admin to register users)
 */
exports.registerSchema = zod_1.z.object({
    uniqueId: zod_1.z.string()
        .min(3, 'Unique ID must be at least 3 characters')
        .max(20, 'Unique ID must be at most 20 characters')
        .regex(/^[A-Za-z0-9]+$/, 'Unique ID can only contain alphanumeric characters'),
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
    firstName: zod_1.z.string().min(1, 'First name is required').max(50),
    lastName: zod_1.z.string().min(1, 'Last name is required').max(50),
    roleId: zod_1.z.number().int().positive('Role ID must be a positive integer'),
    portalSlug: zod_1.z.string().min(1, 'Portal slug is required').max(50),
    mobile: zod_1.z.string()
        .min(1, 'Mobile number is required')
        .max(15, 'Mobile number too long')
        .regex(/^[0-9+\-\s()]+$/, 'Invalid mobile number format'),
    agency: zod_1.z.number().int().positive('Agency ID must be a positive integer').optional(),
}).refine((data) => {
    // Agency is required for ppm, ppmt, dqmt, dqm, ss roles
    const rolesRequiringAgency = ['ppm', 'ppmt', 'dqmt', 'dqm', 'ss'];
    // Note: This validation will need to be enhanced to check against actual role names
    return true; // For now, always pass - will be enhanced with role checking
}, {
    message: 'Agency is required for PPM, PPMT, DQMT, DQM, and SS roles',
    path: ['agency']
});
/**
 * User login schema (using unique ID)
 */
exports.loginSchema = zod_1.z.object({
    uniqueId: zod_1.z.string()
        .min(3, 'Unique ID must be at least 3 characters')
        .max(20, 'Unique ID must be at most 20 characters')
        .regex(/^[A-Za-z0-9]+$/, 'Unique ID can only contain alphanumeric characters'),
    password: zod_1.z.string().min(1, 'Password is required'),
});
/**
 * Password reset request schema (using unique ID)
 */
exports.passwordResetRequestSchema = zod_1.z.object({
    uniqueId: zod_1.z.string()
        .min(3, 'Unique ID must be at least 3 characters')
        .max(20, 'Unique ID must be at most 20 characters')
        .regex(/^[A-Za-z0-9]+$/, 'Unique ID can only contain alphanumeric characters'),
});
/**
 * Password reset schema
 */
exports.passwordResetSchema = zod_1.z.object({
    token: zod_1.z.string().min(1, 'Reset token is required'),
    password: zod_1.z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
});
/**
 * Change password schema
 */
exports.changePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1, 'Current password is required'),
    newPassword: zod_1.z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
});
/**
 * Refresh token schema
 */
exports.refreshTokenSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(1, 'Refresh token is required'),
});
/**
 * User profile update schema
 */
exports.updateProfileSchema = zod_1.z.object({
    firstName: zod_1.z.string().min(1).max(50).optional(),
    lastName: zod_1.z.string().min(1).max(50).optional(),
    email: zod_1.z.string().email().optional(),
});
