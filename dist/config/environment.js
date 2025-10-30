"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimitConfig = exports.corsConfig = exports.uploadConfig = exports.jwtConfig = exports.externalApiConfig = exports.databaseConfig = exports.env = void 0;
const zod_1 = require("zod");
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
/**
 * Environment configuration schema with validation
 */
const environmentSchema = zod_1.z.object({
    // Server Configuration
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
    PORT: zod_1.z.coerce.number().min(1).max(65535).default(4001),
    HOST: zod_1.z.string().default('0.0.0.0'),
    // Database Configuration
    MYSQL_HOST: zod_1.z.string().min(1),
    MYSQL_PORT: zod_1.z.coerce.number().min(1).max(65535).default(3306),
    MYSQL_DATABASE: zod_1.z.string().min(1),
    MYSQL_USERNAME: zod_1.z.string().min(1),
    MYSQL_PASSWORD: zod_1.z.string().min(1),
    MYSQL_SSL: zod_1.z.coerce.boolean().default(false),
    // Analytics Database Configuration
    ANALYTICS_DB_HOST: zod_1.z.string().min(1),
    ANALYTICS_DB_PORT: zod_1.z.coerce.number().min(1).max(65535).default(3306),
    ANALYTICS_DB_USERNAME: zod_1.z.string().min(1),
    ANALYTICS_DB_PASSWORD: zod_1.z.string().min(1),
    ANALYTICS_DB_DATABASE: zod_1.z.string().min(1),
    ANALYTICS_DB_SSL: zod_1.z.coerce.boolean().default(false),
    // CATI Database Configuration
    CATI_DB_HOST: zod_1.z.string().min(1),
    CATI_DB_PORT: zod_1.z.coerce.number().min(1).max(65535).default(3306),
    CATI_DB_USERNAME: zod_1.z.string().min(1),
    CATI_DB_PASSWORD: zod_1.z.string().min(1),
    CATI_DB_DATABASE: zod_1.z.string().min(1),
    CATI_DB_SSL: zod_1.z.coerce.boolean().default(false),
    // JWT Configuration
    JWT_SECRET: zod_1.z.string().min(32),
    JWT_EXPIRES_IN: zod_1.z.string().default('30d'),
    JWT_REFRESH_EXPIRES_IN: zod_1.z.string().default('30d'),
    // File Upload Configuration
    MAX_FILE_SIZE: zod_1.z.coerce.number().default(10485760), // 10MB
    UPLOAD_PATH: zod_1.z.string().default('./uploads'),
    ALLOWED_FILE_TYPES: zod_1.z.string().default('image/jpeg,image/png,image/gif,application/pdf,text/csv'),
    // External API Configuration
    EXTERNAL_API_BASE_URL: zod_1.z.string().url().optional(),
    EXTERNAL_API_KEY: zod_1.z.string().optional(),
    // Sarv Click-to-Call Configuration
    SARV_CTC_BASE_URL: zod_1.z.string().url(),
    SARV_CTC_USER_ID: zod_1.z.string().min(1),
    SARV_CTC_TOKEN: zod_1.z.string().min(1),
    // CORS Configuration
    CORS_ORIGIN: zod_1.z.string().default('http://localhost:3000'),
    CORS_CREDENTIALS: zod_1.z.coerce.boolean().default(true),
    // Logging Configuration
    LOG_LEVEL: zod_1.z.enum(['error', 'warn', 'info', 'debug']).default('info'),
    LOG_FORMAT: zod_1.z.enum(['combined', 'common', 'dev', 'short', 'tiny']).default('combined'),
    // Rate Limiting
    RATE_LIMIT_WINDOW_MS: zod_1.z.coerce.number().default(900000), // 15 minutes
    RATE_LIMIT_MAX_REQUESTS: zod_1.z.coerce.number().default(100),
});
/**
 * Parse and validate environment variables
 */
const parseEnvironment = () => {
    try {
        return environmentSchema.parse(process.env);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            const errorMessages = error.errors.map((err) => `${err.path.join('.')}: ${err.message}`);
            throw new Error(`Environment validation failed:\n${errorMessages.join('\n')}`);
        }
        throw error;
    }
};
/**
 * Exported environment configuration
 */
exports.env = parseEnvironment();
/**
 * Database connection configurations
 */
exports.databaseConfig = {
    mysql: {
        host: exports.env.MYSQL_HOST,
        port: exports.env.MYSQL_PORT,
        database: exports.env.MYSQL_DATABASE,
        username: exports.env.MYSQL_USERNAME,
        password: exports.env.MYSQL_PASSWORD,
        ssl: exports.env.MYSQL_SSL,
    },
    analytics: {
        host: exports.env.ANALYTICS_DB_HOST,
        port: exports.env.ANALYTICS_DB_PORT,
        database: exports.env.ANALYTICS_DB_DATABASE,
        username: exports.env.ANALYTICS_DB_USERNAME,
        password: exports.env.ANALYTICS_DB_PASSWORD,
        ssl: exports.env.ANALYTICS_DB_SSL,
    },
    cati: {
        host: exports.env.CATI_DB_HOST,
        port: exports.env.CATI_DB_PORT,
        database: exports.env.CATI_DB_DATABASE,
        username: exports.env.CATI_DB_USERNAME,
        password: exports.env.CATI_DB_PASSWORD,
        ssl: exports.env.CATI_DB_SSL,
    },
};
/**
 * External API configurations
 */
exports.externalApiConfig = {
    sarvCtc: {
        baseUrl: exports.env.SARV_CTC_BASE_URL,
        userId: exports.env.SARV_CTC_USER_ID,
        token: exports.env.SARV_CTC_TOKEN,
    },
};
/**
 * JWT configuration
 */
exports.jwtConfig = {
    secret: exports.env.JWT_SECRET,
    expiresIn: exports.env.JWT_EXPIRES_IN,
    refreshExpiresIn: exports.env.JWT_REFRESH_EXPIRES_IN,
};
/**
 * File upload configuration
 */
exports.uploadConfig = {
    maxFileSize: exports.env.MAX_FILE_SIZE,
    uploadPath: exports.env.UPLOAD_PATH,
    allowedFileTypes: exports.env.ALLOWED_FILE_TYPES.split(','),
};
/**
 * CORS configuration
*/
exports.corsConfig = {
    origin: exports.env.CORS_ORIGIN,
    credentials: exports.env.CORS_CREDENTIALS,
};
/**
 * Rate limiting configuration
*/
exports.rateLimitConfig = {
    windowMs: exports.env.RATE_LIMIT_WINDOW_MS,
    maxRequests: exports.env.RATE_LIMIT_MAX_REQUESTS,
};
