"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dimensionDefinitionSchema = exports.metricDefinitionSchema = exports.dashboardConfigSchema = exports.dataExportSchema = exports.realtimeAnalyticsSchema = exports.analyticsQuerySchema = exports.dateRangeSchema = void 0;
const zod_1 = require("zod");
/**
 * Date range schema
 */
exports.dateRangeSchema = zod_1.z.object({
    startDate: zod_1.z.string().datetime('Invalid start date format'),
    endDate: zod_1.z.string().datetime('Invalid end date format'),
}).refine((data) => new Date(data.startDate) < new Date(data.endDate), {
    message: 'Start date must be before end date',
    path: ['startDate'],
});
/**
 * Analytics query schema
 */
exports.analyticsQuerySchema = zod_1.z.object({
    startDate: zod_1.z.string().datetime('Invalid start date format'),
    endDate: zod_1.z.string().datetime('Invalid end date format'),
    metrics: zod_1.z.array(zod_1.z.string()).min(1, 'At least one metric is required'),
    dimensions: zod_1.z.array(zod_1.z.string()).optional(),
    filters: zod_1.z.record(zod_1.z.unknown()).optional(),
    groupBy: zod_1.z.array(zod_1.z.string()).optional(),
    orderBy: zod_1.z.string().optional(),
    limit: zod_1.z.number().int().min(1).max(1000).default(100),
}).refine((data) => new Date(data.startDate) < new Date(data.endDate), {
    message: 'Start date must be before end date',
    path: ['startDate'],
});
/**
 * Real-time analytics subscription schema
 */
exports.realtimeAnalyticsSchema = zod_1.z.object({
    metrics: zod_1.z.array(zod_1.z.string()).min(1, 'At least one metric is required'),
    dimensions: zod_1.z.array(zod_1.z.string()).optional(),
    filters: zod_1.z.record(zod_1.z.unknown()).optional(),
    updateInterval: zod_1.z.number().int().min(1000).max(60000).default(5000), // 1-60 seconds
});
/**
 * Data export schema
 */
exports.dataExportSchema = zod_1.z.object({
    query: exports.analyticsQuerySchema,
    format: zod_1.z.enum(['csv', 'json', 'xlsx']).default('csv'),
    filename: zod_1.z.string().optional(),
});
/**
 * Dashboard configuration schema
 */
exports.dashboardConfigSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
    description: zod_1.z.string().max(500).optional(),
    widgets: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        type: zod_1.z.enum(['chart', 'table', 'metric', 'gauge']),
        title: zod_1.z.string(),
        query: exports.analyticsQuerySchema,
        position: zod_1.z.object({
            x: zod_1.z.number().int().min(0),
            y: zod_1.z.number().int().min(0),
            width: zod_1.z.number().int().min(1).max(12),
            height: zod_1.z.number().int().min(1).max(12),
        }),
        config: zod_1.z.record(zod_1.z.unknown()).optional(),
    })).min(1, 'At least one widget is required'),
    isPublic: zod_1.z.boolean().default(false),
});
/**
 * Metric definition schema
 */
exports.metricDefinitionSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
    description: zod_1.z.string().max(500).optional(),
    type: zod_1.z.enum(['count', 'sum', 'avg', 'min', 'max', 'distinct']),
    field: zod_1.z.string().min(1),
    table: zod_1.z.string().min(1),
    filters: zod_1.z.record(zod_1.z.unknown()).optional(),
    aggregation: zod_1.z.enum(['daily', 'hourly', 'weekly', 'monthly']).default('daily'),
});
/**
 * Dimension definition schema
 */
exports.dimensionDefinitionSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
    description: zod_1.z.string().max(500).optional(),
    field: zod_1.z.string().min(1),
    table: zod_1.z.string().min(1),
    type: zod_1.z.enum(['string', 'number', 'date', 'boolean']),
    filters: zod_1.z.record(zod_1.z.unknown()).optional(),
});
