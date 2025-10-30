"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileSharingSchema = exports.fileDownloadSchema = exports.fileDeletionSchema = exports.fileUpdateSchema = exports.fileSearchSchema = exports.fileMetadataSchema = exports.multipleFileUploadSchema = exports.fileUploadSchema = void 0;
const zod_1 = require("zod");
/**
 * File upload schema
 */
exports.fileUploadSchema = zod_1.z.object({
    fieldname: zod_1.z.string().min(1),
    originalname: zod_1.z.string().min(1),
    encoding: zod_1.z.string(),
    mimetype: zod_1.z.string().min(1),
    size: zod_1.z.number().int().min(1),
    destination: zod_1.z.string().optional(),
    filename: zod_1.z.string().min(1),
    path: zod_1.z.string().optional(),
});
/**
 * Multiple file upload schema
 */
exports.multipleFileUploadSchema = zod_1.z.object({
    files: zod_1.z.array(exports.fileUploadSchema).min(1, 'At least one file is required'),
    category: zod_1.z.string().min(1).max(50).optional(),
    description: zod_1.z.string().max(500).optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
});
/**
 * File metadata schema
 */
exports.fileMetadataSchema = zod_1.z.object({
    filename: zod_1.z.string().min(1),
    originalName: zod_1.z.string().min(1),
    mimetype: zod_1.z.string().min(1),
    size: zod_1.z.number().int().min(1),
    category: zod_1.z.string().min(1).max(50).optional(),
    description: zod_1.z.string().max(500).optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
    uploadedBy: zod_1.z.string().uuid().optional(),
    uploadedAt: zod_1.z.string().datetime().optional(),
});
/**
 * File search schema
 */
exports.fileSearchSchema = zod_1.z.object({
    query: zod_1.z.string().optional(),
    category: zod_1.z.string().optional(),
    mimetype: zod_1.z.string().optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
    uploadedBy: zod_1.z.string().uuid().optional(),
    dateFrom: zod_1.z.string().datetime().optional(),
    dateTo: zod_1.z.string().datetime().optional(),
    sortBy: zod_1.z.enum(['filename', 'uploadedAt', 'size', 'mimetype']).default('uploadedAt'),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc'),
    page: zod_1.z.number().int().min(1).default(1),
    limit: zod_1.z.number().int().min(1).max(100).default(20),
});
/**
 * File update schema
 */
exports.fileUpdateSchema = zod_1.z.object({
    filename: zod_1.z.string().min(1).optional(),
    category: zod_1.z.string().min(1).max(50).optional(),
    description: zod_1.z.string().max(500).optional(),
    tags: zod_1.z.array(zod_1.z.string()).optional(),
});
/**
 * File deletion schema
 */
exports.fileDeletionSchema = zod_1.z.object({
    fileIds: zod_1.z.array(zod_1.z.string().uuid()).min(1, 'At least one file ID is required'),
    permanent: zod_1.z.boolean().default(false),
});
/**
 * File download schema
 */
exports.fileDownloadSchema = zod_1.z.object({
    fileId: zod_1.z.string().uuid(),
    asAttachment: zod_1.z.boolean().default(true),
});
/**
 * File sharing schema
 */
exports.fileSharingSchema = zod_1.z.object({
    fileId: zod_1.z.string().uuid(),
    shareWith: zod_1.z.array(zod_1.z.string().email()).min(1, 'At least one email is required'),
    permissions: zod_1.z.enum(['read', 'write', 'admin']).default('read'),
    expiresAt: zod_1.z.string().datetime().optional(),
});
