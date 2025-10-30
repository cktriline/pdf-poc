"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeMySQLConnection = exports.executeTransaction = exports.executeDelete = exports.executeUpdate = exports.executeInsert = exports.executeQueryOne = exports.executeQuery = exports.testMySQLConnection = exports.mysqlPool = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const environment_1 = require("../config/environment");
const logger_1 = require("../utils/logger");
/**
 * MySQL connection pool configuration
 */
const mysqlConfig = {
    host: environment_1.databaseConfig.mysql.host,
    port: environment_1.databaseConfig.mysql.port,
    user: environment_1.databaseConfig.mysql.username,
    password: environment_1.databaseConfig.mysql.password,
    database: environment_1.databaseConfig.mysql.database,
    ssl: environment_1.databaseConfig.mysql.ssl ? { rejectUnauthorized: false } : false,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0,
    acquireTimeout: 30000,
    timeout: 30000,
    charset: 'utf8mb4',
    timezone: 'Z',
    idleTimeout: 60000,
    reconnect: true,
};
/**
 * MySQL connection pool
 */
exports.mysqlPool = promise_1.default.createPool({
    ...mysqlConfig,
    ssl: mysqlConfig.ssl ? { rejectUnauthorized: false } : undefined
});
// Add connection event handlers for better monitoring
exports.mysqlPool.on('connection', (connection) => {
    logger_1.logger.info('New MySQL connection established', { threadId: connection.threadId });
});
// Test the connection pool
exports.mysqlPool.getConnection()
    .then((connection) => {
    logger_1.logger.info('MySQL pool connection test successful', { threadId: connection.threadId });
    connection.release();
})
    .catch((err) => {
    logger_1.logger.error('Failed to get connection from pool:', { error: err.message });
});
/**
 * Test MySQL connection
 */
const testMySQLConnection = async () => {
    try {
        const connection = await exports.mysqlPool.getConnection();
        await connection.ping();
        connection.release();
        logger_1.logger.info('MySQL connection established successfully');
        return true;
    }
    catch (error) {
        logger_1.logger.error('Failed to connect to MySQL:', error);
        return false;
    }
};
exports.testMySQLConnection = testMySQLConnection;
/**
 * Execute a query with parameters
 */
const executeQuery = async (query, params = []) => {
    const maxRetries = 3;
    let lastError;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            // Use query instead of execute to avoid prepared statement issues
            const [rows] = await exports.mysqlPool.query(query, params);
            return rows;
        }
        catch (error) {
            lastError = error;
            // If it's a connection error and we have retries left, wait and retry
            if ((error.code === 'ECONNRESET' || error.code === 'PROTOCOL_CONNECTION_LOST') && attempt < maxRetries) {
                logger_1.logger.warn(`MySQL query failed (attempt ${attempt}/${maxRetries}), retrying...`, {
                    error: error.message,
                    code: error.code,
                    query: query.substring(0, 100) + '...'
                });
                await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
                continue;
            }
            logger_1.logger.error('MySQL query execution failed:', { query, params, error, attempt });
            throw error;
        }
    }
    throw lastError;
};
exports.executeQuery = executeQuery;
/**
 * Execute a query and return the first result
 */
const executeQueryOne = async (query, params = []) => {
    const maxRetries = 3;
    let lastError;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            // Use query instead of execute to avoid prepared statement issues
            const [rows] = await exports.mysqlPool.query(query, params);
            const results = rows;
            return results.length > 0 ? results[0] : null;
        }
        catch (error) {
            lastError = error;
            // If it's a connection error and we have retries left, wait and retry
            if ((error.code === 'ECONNRESET' || error.code === 'PROTOCOL_CONNECTION_LOST') && attempt < maxRetries) {
                logger_1.logger.warn(`MySQL query failed (attempt ${attempt}/${maxRetries}), retrying...`, {
                    error: error.message,
                    code: error.code,
                    query: query.substring(0, 100) + '...'
                });
                await new Promise(resolve => setTimeout(resolve, 1000 * attempt)); // Exponential backoff
                continue;
            }
            logger_1.logger.error('MySQL query execution failed:', { query, params, error, attempt });
            throw error;
        }
    }
    throw lastError;
};
exports.executeQueryOne = executeQueryOne;
const executeInsert = async (query, params = []) => {
    try {
        const [result] = await exports.mysqlPool.execute(query, params);
        return {
            insertId: result.insertId,
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('MySQL insert execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeInsert = executeInsert;
/**
 * Execute an update query
 */
const executeUpdate = async (query, params = []) => {
    try {
        const [result] = await exports.mysqlPool.execute(query, params);
        return {
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('MySQL update execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeUpdate = executeUpdate;
/**
 * Execute a delete query
 */
const executeDelete = async (query, params = []) => {
    try {
        const [result] = await exports.mysqlPool.execute(query, params);
        return {
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('MySQL delete execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeDelete = executeDelete;
/**
 * Execute a transaction
 */
const executeTransaction = async (callback) => {
    const connection = await exports.mysqlPool.getConnection();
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
exports.executeTransaction = executeTransaction;
/**
 * Close MySQL connection pool
 */
const closeMySQLConnection = async () => {
    try {
        await exports.mysqlPool.end();
        logger_1.logger.info('MySQL connection pool closed');
    }
    catch (error) {
        logger_1.logger.error('Error closing MySQL connection pool:', error);
    }
};
exports.closeMySQLConnection = closeMySQLConnection;
