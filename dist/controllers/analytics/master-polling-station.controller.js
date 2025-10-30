"use strict";
/**
 * Master Polling Station Controller
 * Handles Master Polling Station related API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterPollingStationController = void 0;
const service_container_1 = require("../../container/service-container");
const response_1 = require("../../utils/response");
const async_handler_1 = require("../../utils/async-handler");
const master_polling_station_dto_1 = require("../../dto/master-polling-station.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MasterPollingStationController {
    masterPollingStationService;
    constructor(masterPollingStationService) {
        this.masterPollingStationService = masterPollingStationService || (0, service_container_1.getMasterPollingStationService)();
    }
    /**
     * Get Master Polling Station list with filtering and pagination
     */
    getMasterPollingStationList = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const queryDto = (0, class_transformer_1.plainToClass)(master_polling_station_dto_1.MasterPollingStationListQueryDto, req.query);
            const errors = await (0, class_validator_1.validate)(queryDto);
            if (errors.length > 0) {
                return response_1.ResponseHelper.validationError(res, 'Validation failed');
            }
            const { page = 1, limit = 20, ...filters } = queryDto;
            const result = await this.masterPollingStationService.getMasterPollingStationList({
                ...filters,
                page: Number(page),
                limit: Number(limit)
            });
            return response_1.ResponseHelper.success(res, result, 'Master Polling Station list retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterPollingStationList controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get specific Master Polling Station details by ID
     */
    getMasterPollingStationById = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return response_1.ResponseHelper.error(res, 'Invalid ID', 400);
            }
            const pollingStation = await this.masterPollingStationService.getMasterPollingStationById(Number(id));
            if (!pollingStation) {
                return response_1.ResponseHelper.error(res, 'Master Polling Station not found', 404);
            }
            return response_1.ResponseHelper.success(res, pollingStation, 'Master Polling Station details retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterPollingStationById controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master Polling Station filter options
     */
    getMasterPollingStationFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const filters = await this.masterPollingStationService.getMasterPollingStationFilters();
            return response_1.ResponseHelper.success(res, filters, 'Master Polling Station filters retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterPollingStationFilters controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master Polling Station by AC Code
     */
    getMasterPollingStationByACCode = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { ac_code } = req.params;
            if (!ac_code || isNaN(Number(ac_code))) {
                return response_1.ResponseHelper.error(res, 'Invalid AC code', 400);
            }
            const pollingStations = await this.masterPollingStationService.getMasterPollingStationByACCode(Number(ac_code));
            return response_1.ResponseHelper.success(res, pollingStations, 'Master Polling Station by AC code retrieved successfully');
        }
        catch (error) {
            console.error('Error in getMasterPollingStationByACCode controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master Polling Station by Polling Station Name
     */
    getMasterPollingStationByName = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const polling_station_name = req.params.polling_station_name;
            if (!polling_station_name || polling_station_name.trim() === '') {
                return res.status(400).json({
                    success: false,
                    error: 'Polling station name is required',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationService.getMasterPollingStationByName(polling_station_name);
            if (!result || result.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Master Polling Station not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: result,
                message: 'Master Polling Station retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationByName controller:', { error, polling_station_name: req.params.polling_station_name });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Get Master Polling Station by Polling Station Number
     */
    getMasterPollingStationByNo = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const polling_station_no = req.params.polling_station_no;
            if (!polling_station_no || polling_station_no.trim() === '') {
                return res.status(400).json({
                    success: false,
                    error: 'Polling station number is required',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationService.getMasterPollingStationByNo(polling_station_no);
            if (!result || result.length === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Master Polling Station not found',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            res.json({
                success: true,
                data: result,
                message: 'Master Polling Station retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationByNo controller:', { error, polling_station_no: req.params.polling_station_no });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    getMasterPollingStationSearch = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { ac_code, polling_station_no, polling_station_name, page = 1, limit = 20 } = req.query;
            if (ac_code && isNaN(Number(ac_code))) {
                return res.status(400).json({
                    success: false,
                    error: 'AC code must be a number',
                    timestamp: new Date().toISOString(),
                    requestId: req.headers['x-request-id'] || 'unknown'
                });
            }
            const result = await this.masterPollingStationService.getMasterPollingStationSearch({
                ac_code: ac_code ? Number(ac_code) : undefined,
                polling_station_no: polling_station_no,
                polling_station_name: polling_station_name,
                page: Number(page),
                limit: Number(limit)
            });
            res.json({
                success: true,
                data: result,
                message: 'Master Polling Station search results retrieved successfully',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
        catch (error) {
            console.error('Error in getMasterPollingStationSearch controller:', { error, query: req.query });
            res.status(500).json({
                success: false,
                error: 'Internal server error',
                timestamp: new Date().toISOString(),
                requestId: req.headers['x-request-id'] || 'unknown'
            });
        }
    });
    /**
     * Update Master Polling Station by ID
     */
    updateMasterPollingStation = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return response_1.ResponseHelper.error(res, 'Invalid ID', 400);
            }
            // Validate request body
            const updateDto = (0, class_transformer_1.plainToClass)(master_polling_station_dto_1.MasterPollingStationUpdateDto, req.body);
            const errors = await (0, class_validator_1.validate)(updateDto);
            if (errors.length > 0) {
                const errorMessages = errors.map(error => Object.values(error.constraints || {})).flat();
                return response_1.ResponseHelper.validationError(res, 'Validation failed', errorMessages);
            }
            // Check if at least one field is provided for update
            const updateData = req.body;
            const hasUpdateFields = Object.keys(updateData).some(key => ['polling_station_name', 'polling_station_name_l2', 'gps', 'gps_lat', 'gps_lng'].includes(key));
            if (!hasUpdateFields) {
                return response_1.ResponseHelper.error(res, 'At least one field must be provided for update', 400);
            }
            const success = await this.masterPollingStationService.updateMasterPollingStation(Number(id), updateData);
            if (!success) {
                return response_1.ResponseHelper.error(res, 'Failed to update Master Polling Station', 500);
            }
            return response_1.ResponseHelper.success(res, null, 'Master Polling Station updated successfully');
        }
        catch (error) {
            console.error('Error in updateMasterPollingStation controller:', error);
            if (error.message === 'Master Polling Station not found') {
                return response_1.ResponseHelper.error(res, 'Master Polling Station not found', 404);
            }
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get Master Polling Station data for update form
     */
    getMasterPollingStationForUpdate = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { id } = req.params;
            if (!id || isNaN(Number(id))) {
                return response_1.ResponseHelper.error(res, 'Invalid ID', 400);
            }
            const pollingStation = await this.masterPollingStationService.getMasterPollingStationById(Number(id));
            if (!pollingStation) {
                return response_1.ResponseHelper.error(res, 'Master Polling Station not found', 404);
            }
            // Return only the fields that can be updated
            const updateFormData = {
                id: pollingStation.id,
                polling_station_name: pollingStation.polling_station_name,
                polling_station_name_l2: pollingStation.polling_station_name_l2,
                gps: pollingStation.gps,
                gps_lat: pollingStation.gps_lat,
                gps_lng: pollingStation.gps_lng
            };
            return response_1.ResponseHelper.success(res, updateFormData, 'Master Polling Station data retrieved for update form');
        }
        catch (error) {
            console.error('Error in getMasterPollingStationForUpdate controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
}
exports.MasterPollingStationController = MasterPollingStationController;
