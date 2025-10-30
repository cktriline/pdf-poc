"use strict";
/**
 * Base Repository
 * PRIMARY USED IN PMT DASHBOARD - Common repository functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const logger_1 = require("../utils/logger");
const mysql_1 = require("../database/mysql");
class BaseRepository {
    logError(method, error, context) {
        logger_1.logger.error(`Repository Error in ${method}:`, {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined,
            context
        });
    }
    logInfo(method, message, context) {
        logger_1.logger.info(`Repository ${method}: ${message}`, context);
    }
    logDebug(method, message, context) {
        logger_1.logger.info(`Repository ${method} [DEBUG]: ${message}`, context);
    }
    handleDatabaseError(error, method) {
        this.logError(method, error);
        if (error.code === 'ER_DUP_ENTRY') {
            throw new Error('Duplicate entry found');
        }
        else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            throw new Error('Referenced record not found');
        }
        else if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            throw new Error('Cannot delete referenced record');
        }
        else {
            throw new Error(`Database error in ${method}`);
        }
    }
    validateId(id, fieldName = 'ID') {
        if (!id) {
            throw new Error(`${fieldName} is required`);
        }
        const parsedId = typeof id === 'string' ? parseInt(id, 10) : id;
        if (isNaN(parsedId) || parsedId <= 0) {
            throw new Error(`Invalid ${fieldName}: must be a positive number`);
        }
        return parsedId;
    }
    validateRequired(value, fieldName) {
        if (value === undefined || value === null || value === '') {
            throw new Error(`${fieldName} is required`);
        }
    }
    sanitizeString(value) {
        if (!value)
            return null;
        return value.trim() || null;
    }
    sanitizeNumber(value) {
        if (value === undefined || value === null || value === '')
            return null;
        const parsed = typeof value === 'string' ? parseInt(value, 10) : value;
        return isNaN(parsed) ? null : parsed;
    }
    buildWhereClause(conditions, params) {
        if (conditions.length === 0)
            return '';
        return `WHERE ${conditions.join(' AND ')}`;
    }
    buildOrderByClause(orderBy) {
        if (orderBy.length === 0)
            return '';
        const clauses = orderBy.map(({ field, direction }) => `${field} ${direction}`);
        return `ORDER BY ${clauses.join(', ')}`;
    }
    buildLimitClause(limit, offset) {
        if (!limit)
            return '';
        let clause = `LIMIT ${limit}`;
        if (offset && offset > 0) {
            clause += ` OFFSET ${offset}`;
        }
        return clause;
    }
    // Database query methods
    async executeQuery(query, params) {
        try {
            return await (0, mysql_1.executeQuery)(query, params);
        }
        catch (error) {
            this.handleDatabaseError(error, 'executeQuery');
        }
    }
    async executeQueryOne(query, params) {
        try {
            return await (0, mysql_1.executeQueryOne)(query, params);
        }
        catch (error) {
            this.handleDatabaseError(error, 'executeQueryOne');
        }
    }
    async executeInsert(query, params) {
        try {
            return await (0, mysql_1.executeInsert)(query, params);
        }
        catch (error) {
            this.handleDatabaseError(error, 'executeInsert');
        }
    }
    async executeUpdate(query, params) {
        try {
            return await (0, mysql_1.executeUpdate)(query, params);
        }
        catch (error) {
            this.handleDatabaseError(error, 'executeUpdate');
        }
    }
    async executeDelete(query, params) {
        try {
            return await (0, mysql_1.executeDelete)(query, params);
        }
        catch (error) {
            this.handleDatabaseError(error, 'executeDelete');
        }
    }
}
exports.BaseRepository = BaseRepository;
