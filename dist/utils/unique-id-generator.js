"use strict";
/**
 * Utility for generating unique alphanumeric IDs
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidUniqueId = exports.generateUniqueIdWithTimestamp = exports.generateUniqueId = void 0;
/**
 * Generate a unique alphanumeric ID
 * @param length - Length of the ID (default: 8)
 * @param prefix - Optional prefix for the ID
 * @returns Unique alphanumeric ID
 */
const generateUniqueId = (length = 8, prefix = '') => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = prefix;
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};
exports.generateUniqueId = generateUniqueId;
/**
 * Generate a unique ID with timestamp for better uniqueness
 * @param prefix - Optional prefix for the ID
 * @returns Unique ID with timestamp
 */
const generateUniqueIdWithTimestamp = (prefix = '') => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const randomPart = (0, exports.generateUniqueId)(4);
    return `${prefix}${timestamp}${randomPart}`;
};
exports.generateUniqueIdWithTimestamp = generateUniqueIdWithTimestamp;
/**
 * Validate if a string is a valid unique ID format
 * @param id - ID to validate
 * @returns True if valid, false otherwise
 */
const isValidUniqueId = (id) => {
    const regex = /^[A-Za-z0-9]+$/;
    return regex.test(id) && id.length >= 3 && id.length <= 20;
};
exports.isValidUniqueId = isValidUniqueId;
