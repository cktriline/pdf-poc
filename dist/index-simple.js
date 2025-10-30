"use strict";
/**
 * Simple application entry point that bypasses TypeScript issues
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const http_1 = require("http");
const logger_simple_1 = require("./utils/logger-simple");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
// Basic middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Simple health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        message: 'Server is running'
    });
});
// Simple API endpoint
app.get('/api/test', (req, res) => {
    res.json({
        message: 'API is working',
        timestamp: new Date().toISOString()
    });
});
// Create HTTP server
const httpServer = (0, http_1.createServer)(app);
// Start server
httpServer.listen(PORT, () => {
    logger_simple_1.logger.info(`🚀 Server running on port ${PORT}`);
    logger_simple_1.logger.info(`📊 Health check: http://localhost:${PORT}/health`);
    logger_simple_1.logger.info(`🔗 API test: http://localhost:${PORT}/api/test`);
});
// Graceful shutdown
process.on('SIGTERM', () => {
    logger_simple_1.logger.info('SIGTERM received, shutting down gracefully');
    httpServer.close(() => {
        logger_simple_1.logger.info('Server closed');
        process.exit(0);
    });
});
process.on('SIGINT', () => {
    logger_simple_1.logger.info('SIGINT received, shutting down gracefully');
    httpServer.close(() => {
        logger_simple_1.logger.info('Server closed');
        process.exit(0);
    });
});
