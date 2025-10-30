"use strict";
/**
 * Master Polling Station Dynamic Controller
 *
 * Handles HTTP requests for Master Polling Station Dynamic API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterPollingStationDynamicController = void 0;
const async_handler_1 = require("../../utils/async-handler");
const master_polling_station_dynamic_dto_1 = require("../../dto/master-polling-station-dynamic.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MasterPollingStationDynamicController {
    masterPollingStationDynamicService;
    constructor(masterPollingStationDynamicService) {
        this.masterPollingStationDynamicService = masterPollingStationDynamicService;
    }
    /**
     * Get Master Polling Station Dynamic list with search and filtering
     * Returns all 10 required fields with search by name, number, and AC code filter
     */
    getMasterPollingStationDynamicList = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            // Validate query parameters
            const queryDto = (0, class_transformer_1.plainToClass)(master_polling_station_dynamic_dto_1.MasterPollingStationDynamicListQueryDto, req.query);
            const validationErrors = await (0, class_validator_1.validate)(queryDto);
            if (validationErrors.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Validation failed',
                    details: validationErrors.map(err => ({
                        field: err.property,
                        errors: Object.values(err.constraints || {})
                    })),
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationDynamicService.getMasterPollingStationDynamicList({
                polling_station_name: queryDto.polling_station_name,
                polling_station_no: queryDto.polling_station_no,
                ac_code: queryDto.ac_code,
                page: queryDto.page || 1,
                limit: queryDto.limit || 20
            });
            res.json({
                success: true,
                data: result.polling_stations, // Return array directly as per sample response
                pagination: {
                    total: result.total_count,
                    page: result.current_page,
                    total_pages: result.total_pages,
                    has_next: result.has_next,
                    has_previous: result.has_previous
                },
                message: 'Master Polling Station Dynamic list retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationDynamicList controller:', { error, query: req.query });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master Polling Station Dynamic filter options for dropdowns
     * Returns AC codes with counts for filtering
     */
    getMasterPollingStationDynamicFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const result = await this.masterPollingStationDynamicService.getMasterPollingStationDynamicFilters();
            res.json({
                success: true,
                data: result,
                message: 'Master Polling Station Dynamic filters retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationDynamicFilters controller:', { error });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master Polling Station Dynamic search results with specific filters
     * Returns 9 fields with search by polling_station_no, polling_station_name, and ac_code
     */
    getMasterPollingStationDynamicSearch = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            // Validate query parameters
            const searchDto = (0, class_transformer_1.plainToClass)(master_polling_station_dynamic_dto_1.MasterPollingStationDynamicSearchQueryDto, req.query);
            const validationErrors = await (0, class_validator_1.validate)(searchDto);
            if (validationErrors.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Validation failed',
                    details: validationErrors.map(err => ({
                        field: err.property,
                        errors: Object.values(err.constraints || {})
                    })),
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationDynamicService.getMasterPollingStationDynamicSearch({
                polling_station_no: searchDto.polling_station_no,
                polling_station_name: searchDto.polling_station_name,
                ac_code: searchDto.ac_code,
                page: searchDto.page || 1,
                limit: searchDto.limit || 20
            });
            res.json({
                success: true,
                data: result.polling_stations, // Return array directly as per existing format
                message: 'Master Polling Station Dynamic search results retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationDynamicSearch controller:', { error, query: req.query });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master Polling Station Dynamic data for update form
     * GET /api/dashboard/master-polling-station-dynamic/update?id={id}
     */
    getMasterPollingStationDynamicForUpdate = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const pollingStation = await this.masterPollingStationDynamicService.getMasterPollingStationDynamicForUpdate(id);
            if (!pollingStation) {
                return res.status(404).json({
                    success: false,
                    error: 'Master Polling Station Dynamic not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: pollingStation,
                message: 'Master Polling Station Dynamic data retrieved for update form',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationDynamicForUpdate controller:', { error, id: req.query.id });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Update Master Polling Station Dynamic data
     * PUT /api/dashboard/master-polling-station-dynamic/update?id={id}
     */
    updateMasterPollingStationDynamic = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const id = parseInt(req.query.id);
            if (isNaN(id)) {
                return res.status(400).json({
                    success: false,
                    error: 'Invalid ID',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            // Validate request body
            const updateDto = (0, class_transformer_1.plainToClass)(master_polling_station_dynamic_dto_1.MasterPollingStationDynamicUpdateDto, req.body);
            const errors = await (0, class_validator_1.validate)(updateDto);
            if (errors.length > 0) {
                return res.status(400).json({
                    success: false,
                    error: 'Validation failed',
                    details: errors.map(error => ({
                        property: error.property,
                        constraints: error.constraints
                    })),
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            // Check if at least one field is provided for update
            const updateData = req.body;
            const hasUpdateFields = Object.keys(updateData).some(key => ['polling_station_name', 'polling_station_name_l2', 'polling_station_location', 'valid_interview_limit'].includes(key));
            if (!hasUpdateFields) {
                return res.status(400).json({
                    success: false,
                    error: 'At least one field must be provided for update',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationDynamicService.updateMasterPollingStationDynamic(id, updateData);
            if (result) {
                res.json({
                    success: true,
                    data: { id, updated: true },
                    message: 'Master Polling Station Dynamic updated successfully',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            else {
                res.status(404).json({
                    success: false,
                    error: 'Master Polling Station Dynamic not found or no changes made',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
        }
        catch (error) {
            console.error('Error in updateMasterPollingStationDynamic controller:', { error, id: req.query.id, body: req.body });
            if (error.message && error.message.includes('not found')) {
                return res.status(404).json({
                    success: false,
                    error: error.message,
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
}
exports.MasterPollingStationDynamicController = MasterPollingStationDynamicController;
