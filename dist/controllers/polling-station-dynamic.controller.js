"use strict";
/**
 * Master Polling Station Dynamic Controller
 * PRIMARY USED IN PMT DASHBOARD - API endpoints for polling station dynamic functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.pollingStationDynamicController = exports.MasterPollingStationDynamicController = void 0;
const polling_station_dynamic_service_1 = require("../services/polling-station-dynamic.service");
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
class MasterPollingStationDynamicController {
    pollingStationDynamicService;
    constructor() {
        this.pollingStationDynamicService = new polling_station_dynamic_service_1.MasterPollingStationDynamicService();
    }
    /**
     * Get all polling station dynamic records with filtering and pagination
     * GET /api/polling-station-dynamic
     */
    async getAll(req, res) {
        try {
            const filters = req.query;
            const result = await this.pollingStationDynamicService.findAll(filters);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_LIST_RETRIEVED_SUCCESSFULLY);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_LIST_RETRIEVAL_FAILED, 500);
        }
    }
    /**
     * Get polling station dynamic record by ID
     * GET /api/polling-station-dynamic/:id
     */
    async getById(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.INVALID_ID_FORMAT);
                return;
            }
            const result = await this.pollingStationDynamicService.findById(id);
            if (!result) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NOT_FOUND);
                return;
            }
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_RETRIEVED_SUCCESSFULLY);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_RETRIEVAL_FAILED, 500);
        }
    }
    /**
     * Create new polling station dynamic record
     * POST /api/polling-station-dynamic
     */
    async create(req, res) {
        try {
            const data = req.body;
            const result = await this.pollingStationDynamicService.create(data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_CREATED_SUCCESSFULLY, 201);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_CREATION_FAILED, 500);
        }
    }
    /**
     * Update polling station dynamic record
     * PUT /api/polling-station-dynamic/:id
     */
    async update(req, res) {
        try {
            const id = parseInt(req.params.id);
            const data = req.body;
            if (isNaN(id)) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.INVALID_ID_FORMAT);
                return;
            }
            const result = await this.pollingStationDynamicService.update(id, data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_UPDATED_SUCCESSFULLY);
        }
        catch (error) {
            const statusCode = error instanceof Error && error.message.includes('not found') ? 404 : 500;
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_UPDATE_FAILED, statusCode);
        }
    }
    /**
     * Delete polling station dynamic record
     * DELETE /api/polling-station-dynamic/:id
     */
    async delete(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.INVALID_ID_FORMAT);
                return;
            }
            const deleted = await this.pollingStationDynamicService.delete(id);
            if (!deleted) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NOT_FOUND);
                return;
            }
            response_1.ResponseHelper.success(res, { id }, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_DELETED_SUCCESSFULLY);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_DELETION_FAILED, 500);
        }
    }
    /**
     * Bulk update polling station dynamic records
     * PUT /api/polling-station-dynamic/bulk-update
     */
    async bulkUpdate(req, res) {
        try {
            const data = req.body;
            const result = await this.pollingStationDynamicService.bulkUpdate(data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_BULK_UPDATE_SUCCESSFUL);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_BULK_UPDATE_FAILED, 500);
        }
    }
    /**
     * Bulk delete polling station dynamic records
     * DELETE /api/polling-station-dynamic/bulk-delete
     */
    async bulkDelete(req, res) {
        try {
            const data = req.body;
            const result = await this.pollingStationDynamicService.bulkDelete(data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_BULK_DELETE_SUCCESSFUL);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_BULK_DELETE_FAILED, 500);
        }
    }
    /**
     * Calculate valid interview for polling stations
     * POST /api/polling-station-dynamic/calculate-valid-interview
     */
    async calculateValidInterview(req, res) {
        try {
            const data = req.query;
            const result = await this.pollingStationDynamicService.calculateValidInterview(data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_VALID_INTERVIEW_CALCULATED);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_VALID_INTERVIEW_CALCULATION_FAILED, 500);
        }
    }
    /**
     * Download PS list
     * GET /api/polling-station-dynamic/download-ps-list
     */
    async downloadPSList(req, res) {
        try {
            const filters = req.query;
            const result = await this.pollingStationDynamicService.downloadPSList(filters);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_PS_LIST_DOWNLOADED);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_PS_LIST_DOWNLOAD_FAILED, 500);
        }
    }
    /**
     * Upload PS list
     * POST /api/polling-station-dynamic/upload-ps-list
     */
    async uploadPSList(req, res) {
        try {
            const data = req.body;
            const result = await this.pollingStationDynamicService.uploadPSList(data);
            response_1.ResponseHelper.success(res, result, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_PS_LIST_UPLOADED);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_PS_LIST_UPLOAD_FAILED, 500);
        }
    }
    /**
     * Get polling station full name (utility endpoint)
     * GET /api/polling-station-dynamic/:id/full-name
     */
    async getFullName(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.INVALID_ID_FORMAT);
                return;
            }
            const record = await this.pollingStationDynamicService.findById(id);
            if (!record) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NOT_FOUND);
                return;
            }
            const fullName = this.pollingStationDynamicService.getPollingStationFullName(record);
            response_1.ResponseHelper.success(res, { full_name: fullName }, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_FULL_NAME_RETRIEVED);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_FULL_NAME_RETRIEVAL_FAILED, 500);
        }
    }
    /**
     * Get PS name and code (utility endpoint)
     * GET /api/polling-station-dynamic/:id/name-and-code
     */
    async getNameAndCode(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.INVALID_ID_FORMAT);
                return;
            }
            const record = await this.pollingStationDynamicService.findById(id);
            if (!record) {
                response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NOT_FOUND);
                return;
            }
            const nameAndCode = this.pollingStationDynamicService.getPSNameAndCode(record);
            response_1.ResponseHelper.success(res, { name_and_code: nameAndCode }, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NAME_AND_CODE_RETRIEVED);
        }
        catch (error) {
            response_1.ResponseHelper.error(res, messages_1.MessageHelper.POLLING_STATION_DYNAMIC_NAME_AND_CODE_RETRIEVAL_FAILED, 500);
        }
    }
    /**
     * Validate GPS coordinates (utility endpoint)
     * POST /api/polling-station-dynamic/validate-gps
     */
    async validateGPS(req, res) {
        try {
            const { gps } = req.body;
            if (!gps) {
                response_1.ResponseHelper.error(res, 'GPS coordinates are required');
                return;
            }
            const isValid = this.pollingStationDynamicService.validateGPS(gps);
            response_1.ResponseHelper.success(res, { valid: isValid, gps }, isValid ? 'GPS coordinates are valid' : 'GPS coordinates are invalid');
        }
        catch (error) {
            response_1.ResponseHelper.error(res, 'GPS validation failed', 500);
        }
    }
}
exports.MasterPollingStationDynamicController = MasterPollingStationDynamicController;
// Export controller instance
exports.pollingStationDynamicController = new MasterPollingStationDynamicController();
