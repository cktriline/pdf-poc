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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const server_1 = require("@apollo/server");
const express4_1 = require("@apollo/server/express4");
const drainHttpServer_1 = require("@apollo/server/plugin/drainHttpServer");
const http_1 = require("http");
const schema_1 = require("@graphql-tools/schema");
const graphql_1 = require("@/schemas/graphql");
const index_1 = require("@/resolvers/index");
const auth_1 = require("@/middleware/auth");
const database_1 = require("@/database");
const environment_1 = require("@/config/environment");
const swagger_1 = require("@/config/swagger");
const logger_1 = require("@/utils/logger");
const response_1 = require("@/utils/response");
// Import routes
const auth_routes_1 = __importDefault(require("@/routes/auth.routes"));
const role_management_routes_1 = __importDefault(require("@/routes/role-management.routes"));
const user_management_routes_1 = __importDefault(require("@/routes/user-management.routes"));
const system_routes_1 = __importDefault(require("@/routes/system.routes"));
const analytics_routes_1 = __importDefault(require("@/routes/analytics.routes"));
const polling_station_dynamic_routes_1 = __importDefault(require("@/routes/polling-station-dynamic.routes"));
const cati_ac_detail_routes_1 = __importDefault(require("@/routes/cati-ac-detail.routes"));
const cati_survey_calling_interview_routes_1 = __importDefault(require("@/routes/cati-survey-calling-interview.routes"));
const telecaller_performance_routes_1 = __importDefault(require("@/routes/telecaller-performance.routes"));
const telecaller_wise_data_routes_1 = __importDefault(require("@/routes/telecaller-wise-data.routes"));
const telecaller_metrics_routes_1 = __importDefault(require("@/routes/telecaller-metrics.routes"));
const telecaller_summary_routes_1 = __importDefault(require("@/routes/telecaller-summary.routes"));
const cati_dashboard_routes_1 = __importDefault(require("@/routes/cati-dashboard.routes"));
const cati_ac_progress_report_routes_1 = __importDefault(require("@/routes/cati-ac-progress-report.routes"));
const teleform_user_routes_1 = __importDefault(require("@/routes/teleform-user.routes"));
const webhook_routes_1 = __importDefault(require("@/routes/webhook.routes"));
const click_to_call_routes_1 = __importDefault(require("@/routes/click-to-call.routes"));
const findings_routes_1 = __importDefault(require("@/routes/fd/findings.routes"));
const internal_dashboard_routes_1 = __importDefault(require("@/routes/fd/internal-dashboard.routes"));
const interviewaudio_routes_1 = __importDefault(require("@/routes/fd/interviewaudio.routes"));
const dataquality_routes_1 = __importDefault(require("@/routes/dataquality/dataquality.routes"));
const ps_covered_routes_1 = __importDefault(require("@/routes/ps-covered.routes"));
const debug_routes_1 = __importDefault(require("@/routes/debug.routes"));
const qc_assign_ac_routes_1 = __importDefault(require("@/routes/qc-assign-ac.routes"));
const ac_details_routes_1 = __importDefault(require("@/routes/ac-details.routes"));
const instance_routes_1 = __importDefault(require("@/routes/instance.routes"));
const qc_user_wise_data_routes_1 = __importDefault(require("@/routes/qc-user-wise-data.routes"));
/**
 * Create Express app
 */
const app = (0, express_1.default)();
/**
 * Create HTTP server
 */
const httpServer = (0, http_1.createServer)(app);
/**
 * Create GraphQL schema
 */
const schema = (0, schema_1.makeExecutableSchema)({
    typeDefs: graphql_1.typeDefs,
    resolvers: index_1.resolvers,
});
/**
 * Create Apollo Server
 */
const server = new server_1.ApolloServer({
    schema,
    plugins: [
        (0, drainHttpServer_1.ApolloServerPluginDrainHttpServer)({ httpServer }),
    ],
    formatError: (formattedError, error) => {
        logger_1.logger.error('GraphQL Error', { formattedError, error });
        return {
            message: formattedError.message,
            code: formattedError.extensions?.code,
            path: formattedError.path || [],
        };
    },
});
/**
 * Start server
 */
const startServer = async () => {
    try {
        // Initialize databases
        const dbConnected = await (0, database_1.initializeDatabases)();
        if (!dbConnected) {
            logger_1.logger.warn('Some database connections failed, but continuing...');
        }
        // Start Apollo Server
        await server.start();
        // Global middleware
        app.use(response_1.addRequestId); // Add request ID to all requests
        app.use((0, cors_1.default)(environment_1.corsConfig));
        app.use(express_1.default.json({ limit: '10mb' }));
        app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
        // Custom JSON parsing error handler
        app.use((error, req, res, next) => {
            if (error instanceof SyntaxError && error.message.includes('JSON')) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid JSON format in request body. Please check your JSON syntax.',
                    timestamp: new Date().toISOString()
                });
            }
            next(error);
        });
        // Apply GraphQL middleware
        app.use('/graphql', (0, express4_1.expressMiddleware)(server, {
            context: async ({ req, res }) => {
                return (0, auth_1.createGraphQLContext)(req, res);
            },
        }));
        // API Routes
        app.use('/api/auth', auth_routes_1.default);
        app.use('/api/roles', role_management_routes_1.default);
        app.use('/api/users', user_management_routes_1.default);
        app.use('/api', analytics_routes_1.default); // PRIMARY USED IN PMT DASHBOARD - Analytics and QC Reports
        app.use('/api/dashboard/findings', findings_routes_1.default); // PRIMARY USED IN FINDINGS DASHBOARD - Survey findings and analysis
        app.use('/api/polling-station-dynamic', polling_station_dynamic_routes_1.default); // PRIMARY USED IN PMT DASHBOARD - Polling Station Dynamic Management
        app.use('/api/cati/ac-details', cati_ac_detail_routes_1.default); // CATI Database - AC Details Management
        app.use('/api/cati/interviews', cati_survey_calling_interview_routes_1.default); // CATI Database - Survey Calling Interview Management
        app.use('/api/cati/telecaller-performance', telecaller_performance_routes_1.default); // CATI Database - Telecaller Performance Metrics
        app.use('/api/cati/telecaller-wise-data', telecaller_wise_data_routes_1.default); // CATI Database - Telecaller Wise Data with Call Reports
        app.use('/api/cati/telecaller-metrics', telecaller_metrics_routes_1.default); // CATI Database - Comprehensive Telecaller Metrics (Number/Call/Interview Status)
        app.use('/api/cati/telecaller-summary', telecaller_summary_routes_1.default); // CATI Database - Telecaller Summary List (Per-caller detailed metrics)
        app.use('/api/cati/dashboard', cati_dashboard_routes_1.default); // CATI Database - Today's Dashboard Metrics
        app.use('/api/cati/ac-progress-report', cati_ac_progress_report_routes_1.default); // CATI Database - AC Progress Report with Call Metrics
        app.use('/api/teleform-users', teleform_user_routes_1.default); // CATI Database - Teleform User Management
        app.use('/api/webhooks', webhook_routes_1.default); // Deepcall Webhook Integration - Call Reports and Verification
        app.use('/api/click-to-call', click_to_call_routes_1.default); // Sarv Click-to-Call Integration - Phone Call Management
        app.use('/api/fd/internal-dashboard', internal_dashboard_routes_1.default); // Internal Dashboard - PMT vs Client Portal Data Comparison
        app.use('/api/fd/interviewaudio', interviewaudio_routes_1.default); // Interview Audio - Audio QC Management
        app.use('/api', dataquality_routes_1.default); // Data Quality Analytics - QC User Registration and Management
        app.use('/api/ps-covered', ps_covered_routes_1.default); // PRIMARY USED IN PMT DASHBOARD - PS Covered Reports
        app.use('/api/capi', qc_assign_ac_routes_1.default); // QC APIs - Assign AC and Interview Statistics
        app.use('/api/capi', ac_details_routes_1.default); // AC Details - AC list with QC statistics
        app.use('/api/capi', instance_routes_1.default); // Instance - Survey Instance Data Management
        app.use('/api/capi', qc_user_wise_data_routes_1.default); // QC User Wise Data - QC Performance Metrics
        app.use('/api/debug', debug_routes_1.default); // Debug routes for testing
        app.use('/', system_routes_1.default);
        // Swagger Documentation
        app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec, swagger_1.swaggerUiOptions));
        // Serve Swagger JSON
        app.get('/api-docs.json', (_req, res) => {
            res.setHeader('Content-Type', 'application/json');
            res.send(swagger_1.swaggerSpec);
        });
        // Health check endpoint
        app.get('/health', async (_req, res) => {
            try {
                const { healthCheckDatabases } = await Promise.resolve().then(() => __importStar(require('@/database')));
                const dbHealth = await healthCheckDatabases();
                res.json({
                    status: 'healthy',
                    timestamp: new Date().toISOString(),
                    databases: dbHealth,
                    uptime: process.uptime(),
                    version: process.env.npm_package_version || '1.0.0',
                });
            }
            catch (error) {
                logger_1.logger.error('Health check failed', { error });
                res.status(500).json({
                    status: 'unhealthy',
                    timestamp: new Date().toISOString(),
                    error: 'Health check failed',
                });
            }
        });
        // Error handling middleware (must be last)
        app.use(response_1.errorHandler);
        // Start HTTP server
        httpServer.listen(environment_1.env.PORT, environment_1.env.HOST, () => {
            logger_1.logger.info(`Server running on http://${environment_1.env.HOST}:${environment_1.env.PORT}`);
            logger_1.logger.info(`GraphQL endpoint: http://${environment_1.env.HOST}:${environment_1.env.PORT}/graphql`);
            logger_1.logger.info(`API Documentation: http://${environment_1.env.HOST}:${environment_1.env.PORT}/api-docs`);
            logger_1.logger.info(`Health check: http://${environment_1.env.HOST}:${environment_1.env.PORT}/health`);
        });
    }
    catch (error) {
        logger_1.logger.error('Failed to start server', { error });
        process.exit(1);
    }
};
/**
 * Graceful shutdown
 */
const gracefulShutdown = async () => {
    try {
        logger_1.logger.info('Shutting down server...');
        // Close HTTP server
        httpServer.close(() => {
            logger_1.logger.info('HTTP server closed');
        });
        // Close databases
        await (0, database_1.closeDatabases)();
        // Stop Apollo Server
        await server.stop();
        logger_1.logger.info('Server shutdown complete');
        process.exit(0);
    }
    catch (error) {
        logger_1.logger.error('Error during shutdown', { error });
        process.exit(1);
    }
};
// Handle shutdown signals
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);
// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    logger_1.logger.error('Uncaught Exception', { error });
    process.exit(1);
});
// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    logger_1.logger.error('Unhandled Rejection', { reason, promise });
    process.exit(1);
});
// Start the server
startServer();
