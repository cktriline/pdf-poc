"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.healthCheckDatabases = exports.closeDatabases = exports.initializeDatabases = void 0;
const mysql_1 = require("./mysql");
const analytics_1 = require("./analytics");
const cati_1 = require("./cati");
const logger_1 = require("../utils/logger");
/**
 * Initialize all database connections
 */
const initializeDatabases = async () => {
    try {
        logger_1.logger.info('Initializing database connections...');
        const [mysqlConnected, analyticsConnected, catiConnected] = await Promise.allSettled([
            (0, mysql_1.testMySQLConnection)(),
            (0, analytics_1.testAnalyticsConnection)(),
            (0, cati_1.testCatiConnection)(),
        ]);
        const mysqlSuccess = mysqlConnected.status === 'fulfilled' && mysqlConnected.value;
        const analyticsSuccess = analyticsConnected.status === 'fulfilled' && analyticsConnected.value;
        const catiSuccess = catiConnected.status === 'fulfilled' && catiConnected.value;
        if (!mysqlSuccess) {
            logger_1.logger.error('Failed to connect to MySQL');
        }
        if (!analyticsSuccess) {
            logger_1.logger.error('Failed to connect to Analytics database');
        }
        if (!catiSuccess) {
            logger_1.logger.error('Failed to connect to CATI database');
        }
        const allConnected = mysqlSuccess && analyticsSuccess && catiSuccess;
        if (allConnected) {
            logger_1.logger.info('All database connections established successfully');
        }
        else {
            logger_1.logger.warn('Some database connections failed to establish');
        }
        return allConnected;
    }
    catch (error) {
        logger_1.logger.error('Error initializing databases:', error);
        return false;
    }
};
exports.initializeDatabases = initializeDatabases;
/**
 * Close all database connections
 */
const closeDatabases = async () => {
    try {
        logger_1.logger.info('Closing database connections...');
        await Promise.allSettled([
            (0, mysql_1.closeMySQLConnection)(),
            (0, analytics_1.closeAnalyticsConnection)(),
            (0, cati_1.closeCatiConnection)(),
        ]);
        logger_1.logger.info('All database connections closed');
    }
    catch (error) {
        logger_1.logger.error('Error closing databases:', error);
    }
};
exports.closeDatabases = closeDatabases;
/**
 * Health check for all databases
 */
const healthCheckDatabases = async () => {
    try {
        const [mysqlHealth, analyticsHealth, catiHealth] = await Promise.allSettled([
            (0, mysql_1.testMySQLConnection)(),
            (0, analytics_1.testAnalyticsConnection)(),
            (0, cati_1.testCatiConnection)(),
        ]);
        const mysql = mysqlHealth.status === 'fulfilled' && mysqlHealth.value;
        const analytics = analyticsHealth.status === 'fulfilled' && analyticsHealth.value;
        const cati = catiHealth.status === 'fulfilled' && catiHealth.value;
        const overall = mysql && analytics && cati;
        return {
            mysql,
            analytics,
            cati,
            overall,
        };
    }
    catch (error) {
        logger_1.logger.error('Error during database health check:', error);
        return {
            mysql: false,
            analytics: false,
            cati: false,
            overall: false,
        };
    }
};
exports.healthCheckDatabases = healthCheckDatabases;
// Re-export all database utilities
__exportStar(require("./mysql"), exports);
__exportStar(require("./analytics"), exports);
__exportStar(require("./cati"), exports);
