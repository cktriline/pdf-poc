"use strict";
/**
 * GPS Map Controller
 * Handles GPS Map related API endpoints
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GPSMapController = void 0;
const service_container_1 = require("../../container/service-container");
const response_1 = require("../../utils/response");
const async_handler_1 = require("../../utils/async-handler");
const gps_map_dto_1 = require("../../dto/gps-map.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class GPSMapController {
    gpsMapService;
    constructor(gpsMapService) {
        this.gpsMapService = gpsMapService || (0, service_container_1.getGPSMapService)();
    }
    /**
     * Get GPS Map data for visualization
     */
    getGPSMapData = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const queryDto = (0, class_transformer_1.plainToClass)(gps_map_dto_1.GPSMapDataDto, req.query);
            const errors = await (0, class_validator_1.validate)(queryDto);
            if (errors.length > 0) {
                return response_1.ResponseHelper.error(res, 'Validation failed', 400);
            }
            const { page = 1, limit = 2000, ...filters } = queryDto;
            const result = await this.gpsMapService.getGPSMapData({
                ...filters,
                page: Number(page),
                limit: Number(limit)
            });
            return response_1.ResponseHelper.success(res, result, 'GPS Map data retrieved successfully');
        }
        catch (error) {
            console.error('Error in getGPSMapData controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get GPS Map filter options
     */
    getGPSMapFilters = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const filters = await this.gpsMapService.getGPSSearchFilters();
            return response_1.ResponseHelper.success(res, filters, 'GPS Map filters retrieved successfully');
        }
        catch (error) {
            console.error('Error in getGPSMapFilters controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get polling station GPS data
     */
    getPollingStationGPS = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { ac_code, ps_code } = req.params;
            if (!ac_code || !ps_code || isNaN(Number(ac_code)) || isNaN(Number(ps_code))) {
                return response_1.ResponseHelper.error(res, 'Invalid AC code or PS code', 400);
            }
            const pollingStation = await this.gpsMapService.getPollingStationGPS(Number(ac_code), Number(ps_code));
            if (!pollingStation) {
                return response_1.ResponseHelper.error(res, 'Polling station GPS data not found', 404);
            }
            return response_1.ResponseHelper.success(res, pollingStation, 'Polling station GPS data retrieved successfully');
        }
        catch (error) {
            console.error('Error in getPollingStationGPS controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
    /**
     * Get interview detail for GPS map marker
     */
    getInterviewDetail = (0, async_handler_1.asyncHandler)(async (req, res) => {
        try {
            const { server_id } = req.params;
            if (!server_id || isNaN(Number(server_id))) {
                return response_1.ResponseHelper.error(res, 'Invalid server ID', 400);
            }
            const interviewDetail = await this.gpsMapService.getInterviewDetail(Number(server_id));
            if (!interviewDetail) {
                return response_1.ResponseHelper.error(res, 'Interview detail not found', 404);
            }
            return response_1.ResponseHelper.success(res, interviewDetail, 'Interview detail retrieved successfully');
        }
        catch (error) {
            console.error('Error in getInterviewDetail controller:', error);
            return response_1.ResponseHelper.error(res, 'Internal server error', 500);
        }
    });
}
exports.GPSMapController = GPSMapController;
