"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeAnalyticsConnection = exports.executeAnalyticsTransaction = exports.executeAnalyticsUpdate = exports.executeAnalyticsInsert = exports.executeAnalyticsQueryOne = exports.executeAnalyticsQueryNonPrepared = exports.executeAnalyticsQuery = exports.testAnalyticsConnection = exports.analyticsPool = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const environment_1 = require("@/config/environment");
const logger_1 = require("@/utils/logger");
/**
 * Analytics database connection pool configuration
 */
const analyticsConfig = {
    host: environment_1.databaseConfig.analytics.host,
    port: environment_1.databaseConfig.analytics.port,
    user: environment_1.databaseConfig.analytics.username,
    password: environment_1.databaseConfig.analytics.password,
    database: environment_1.databaseConfig.analytics.database,
    ssl: environment_1.databaseConfig.analytics.ssl ? { rejectUnauthorized: false } : undefined,
    waitForConnections: true,
    connectionLimit: 20,
    queueLimit: 0,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true,
    charset: 'utf8mb4',
    timezone: 'Z',
};
/**
 * Analytics database connection pool
 */
exports.analyticsPool = promise_1.default.createPool(analyticsConfig);
/**
 * Test analytics database connection
 */
const testAnalyticsConnection = async () => {
    try {
        const connection = await exports.analyticsPool.getConnection();
        await connection.ping();
        connection.release();
        logger_1.logger.info('Analytics database connection established successfully');
        return true;
    }
    catch (error) {
        logger_1.logger.error('Failed to connect to analytics database:', { error });
        return false;
    }
};
exports.testAnalyticsConnection = testAnalyticsConnection;
/**
 * Execute a query and return results
 */
const executeAnalyticsQuery = async (query, params = []) => {
    try {
        const [results] = await exports.analyticsPool.execute(query, params);
        return results;
    }
    catch (error) {
        logger_1.logger.error('Analytics query execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeAnalyticsQuery = executeAnalyticsQuery;
/**
 * Execute a query using query() instead of execute() (non-prepared statement)
 * Use this for queries that have issues with MySQL prepared statements
 */
const executeAnalyticsQueryNonPrepared = async (query, params = []) => {
    try {
        const [results] = await exports.analyticsPool.query(query, params);
        return results;
    }
    catch (error) {
        logger_1.logger.error('Analytics query (non-prepared) execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeAnalyticsQueryNonPrepared = executeAnalyticsQueryNonPrepared;
/**
 * Execute a query and return the first result
 */
const executeAnalyticsQueryOne = async (query, params = []) => {
    try {
        const results = await (0, exports.executeAnalyticsQuery)(query, params);
        return results.length > 0 ? results[0] : null;
    }
    catch (error) {
        logger_1.logger.error('Analytics query one execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeAnalyticsQueryOne = executeAnalyticsQueryOne;
/**
 * Execute an insert query and return the insert ID and affected rows
 */
const executeAnalyticsInsert = async (query, params = []) => {
    try {
        const [result] = await exports.analyticsPool.execute(query, params);
        return {
            insertId: result.insertId,
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('Analytics insert execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeAnalyticsInsert = executeAnalyticsInsert;
/**
 * Execute an update query and return the affected rows
 */
const executeAnalyticsUpdate = async (query, params = []) => {
    try {
        const [result] = await exports.analyticsPool.execute(query, params);
        return {
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('Analytics update execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeAnalyticsUpdate = executeAnalyticsUpdate;
/**
 * Execute a transaction
 */
const executeAnalyticsTransaction = async (callback) => {
    const connection = await exports.analyticsPool.getConnection();
    try {
        await connection.beginTransaction();
        const result = await callback(connection);
        await connection.commit();
        return result;
    }
    catch (error) {
        await connection.rollback();
        throw error;
    }
    finally {
        connection.release();
    }
};
exports.executeAnalyticsTransaction = executeAnalyticsTransaction;
/**
 * Close analytics database connection pool
 */
const closeAnalyticsConnection = async () => {
    try {
        await exports.analyticsPool.end();
        logger_1.logger.info('Analytics database connection pool closed');
    }
    catch (error) {
        logger_1.logger.error('Failed to close analytics database connection pool:', { error });
    }
};
exports.closeAnalyticsConnection = closeAnalyticsConnection;
