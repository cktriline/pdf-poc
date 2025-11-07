"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeCatiConnection = exports.executeCatiTransaction = exports.executeCatiDelete = exports.executeCatiUpdate = exports.executeCatiInsert = exports.executeCatiQueryOne = exports.executeCatiQuery = exports.testCatiConnection = exports.catiPool = void 0;
const promise_1 = __importDefault(require("mysql2/promise"));
const environment_1 = require("@/config/environment");
const logger_1 = require("@/utils/logger");
/**
 * CATI database connection pool configuration
 */
const catiConfig = {
    host: environment_1.databaseConfig.cati.host,
    port: environment_1.databaseConfig.cati.port,
    user: environment_1.databaseConfig.cati.username,
    password: environment_1.databaseConfig.cati.password,
    database: environment_1.databaseConfig.cati.database,
    ssl: environment_1.databaseConfig.cati.ssl ? { rejectUnauthorized: false } : undefined,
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
 * CATI database connection pool
 */
exports.catiPool = promise_1.default.createPool(catiConfig);
/**
 * Test CATI database connection
 */
const testCatiConnection = async () => {
    try {
        const connection = await exports.catiPool.getConnection();
        await connection.ping();
        connection.release();
        logger_1.logger.info('CATI database connection established successfully');
        return true;
    }
    catch (error) {
        logger_1.logger.error('Failed to connect to CATI database:', { error });
        return false;
    }
};
exports.testCatiConnection = testCatiConnection;
/**
 * Execute a query and return results
 */
const executeCatiQuery = async (query, params = []) => {
    try {
        const [results] = await exports.catiPool.query(query, params);
        return results;
    }
    catch (error) {
        logger_1.logger.error('CATI query execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeCatiQuery = executeCatiQuery;
/**
 * Execute a query and return the first result
 */
const executeCatiQueryOne = async (query, params = []) => {
    try {
        const results = await (0, exports.executeCatiQuery)(query, params);
        return results.length > 0 ? results[0] : null;
    }
    catch (error) {
        logger_1.logger.error('CATI query one execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeCatiQueryOne = executeCatiQueryOne;
/**
 * Execute an insert query and return the insert ID and affected rows
 */
const executeCatiInsert = async (query, params = []) => {
    try {
        const [result] = await exports.catiPool.query(query, params);
        return {
            insertId: result.insertId,
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('CATI insert execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeCatiInsert = executeCatiInsert;
/**
 * Execute an update query and return affected rows
 */
const executeCatiUpdate = async (query, params = []) => {
    try {
        const [result] = await exports.catiPool.query(query, params);
        return {
            affectedRows: result.affectedRows,
            changedRows: result.changedRows
        };
    }
    catch (error) {
        logger_1.logger.error('CATI update execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeCatiUpdate = executeCatiUpdate;
/**
 * Execute a delete query and return affected rows
 */
const executeCatiDelete = async (query, params = []) => {
    try {
        const [result] = await exports.catiPool.query(query, params);
        return {
            affectedRows: result.affectedRows
        };
    }
    catch (error) {
        logger_1.logger.error('CATI delete execution failed:', { query, params, error });
        throw error;
    }
};
exports.executeCatiDelete = executeCatiDelete;
/**
 * Execute a transaction
 */
const executeCatiTransaction = async (callback) => {
    const connection = await exports.catiPool.getConnection();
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
exports.executeCatiTransaction = executeCatiTransaction;
/**
 * Close CATI database connection pool
 */
const closeCatiConnection = async () => {
    try {
        await exports.catiPool.end();
        logger_1.logger.info('CATI database connection pool closed');
    }
    catch (error) {
        logger_1.logger.error('Failed to close CATI database connection pool:', { error });
    }
};
exports.closeCatiConnection = closeCatiConnection;
