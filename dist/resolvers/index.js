"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = exports.health = void 0;
const database_1 = require("../database");
const logger_1 = require("../utils/logger");
/**
 * Health check resolver
 */
const health = async (_, __, context) => {
    try {
        const dbHealth = await (0, database_1.healthCheckDatabases)();
        const uptime = process.uptime();
        return {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            databases: dbHealth,
            uptime,
            version: process.env.npm_package_version || '1.0.0',
        };
    }
    catch (error) {
        logger_1.logger.error('Health check failed', { error });
        return {
            status: 'unhealthy',
            timestamp: new Date().toISOString(),
            databases: {
                mysql: false,
                clickhouse: false,
                valkey: false,
                overall: false,
            },
            uptime: process.uptime(),
            version: process.env.npm_package_version || '1.0.0',
        };
    }
};
exports.health = health;
/**
 * Export all resolvers
 */
exports.resolvers = {
    Query: {
        health: exports.health,
    },
    Mutation: {},
    Subscription: {},
};
