"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiAcDetailController = void 0;
const cati_ac_detail_service_1 = require("../services/cati-ac-detail.service");
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const logger_1 = require("../utils/logger");
/**
 * Controller for CATI AC Detail operations
 */
class CatiAcDetailController {
    service;
    constructor() {
        this.service = new cati_ac_detail_service_1.CatiAcDetailService();
    }
    /**
     * Get AC detail by AC code
     * GET /api/cati/ac-details/:acCode
     */
    getAcDetailByCode = async (req, res) => {
        try {
            const { acCode } = req.params;
            logger_1.logger.info('Getting AC detail by code request', {
                acCode,
                userId: req.user?.id
            });
            if (!acCode) {
                response_1.ResponseHelper.badRequest(res, messages_1.MessageHelper.getError('CATI', 'AC_CODE_REQUIRED'));
                return;
            }
            const acCodeNumber = parseInt(acCode);
            if (isNaN(acCodeNumber)) {
                response_1.ResponseHelper.badRequest(res, 'AC code must be a valid number');
                return;
            }
            const acDetail = await this.service.getAcDetailByCode(acCodeNumber);
            if (!acDetail) {
                response_1.ResponseHelper.notFound(res, messages_1.MessageHelper.getError('CATI', 'AC_DETAIL_NOT_FOUND'));
                return;
            }
            response_1.ResponseHelper.success(res, acDetail, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAIL_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error in getAcDetailByCode:', {
                error,
                acCode: req.params.acCode,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get all AC details with filters and pagination
     * GET /api/cati/ac-details
     */
    getAllAcDetails = async (req, res) => {
        try {
            const { zone_code_custom, zone_name_custom, zone_code, zone_name, district_code, district_name, pc_code, pc_name, ac_code, ac_name, mla_name, winner_2014, winner_2019_ae, agency_id, min_electorate, max_electorate, min_total_data, max_total_data, min_complete_data, max_complete_data, min_success_interview, max_success_interview, page = 1, limit = 10, sort_by = 'ac_name', sort_order = 'ASC' } = req.query;
            logger_1.logger.info('Getting all AC details request', {
                query: req.query,
                userId: req.user?.id
            });
            // Build filters
            const filters = {};
            if (zone_code_custom)
                filters.zone_code_custom = parseInt(zone_code_custom);
            if (zone_name_custom)
                filters.zone_name_custom = zone_name_custom;
            if (zone_code)
                filters.zone_code = parseInt(zone_code);
            if (zone_name)
                filters.zone_name = zone_name;
            if (district_code)
                filters.district_code = parseInt(district_code);
            if (district_name)
                filters.district_name = district_name;
            if (pc_code)
                filters.pc_code = parseInt(pc_code);
            if (pc_name)
                filters.pc_name = pc_name;
            if (ac_code)
                filters.ac_code = parseInt(ac_code);
            if (ac_name)
                filters.ac_name = ac_name;
            if (mla_name)
                filters.mla_name = mla_name;
            if (winner_2014)
                filters.winner_2014 = winner_2014;
            if (winner_2019_ae)
                filters.winner_2019_ae = winner_2019_ae;
            if (agency_id)
                filters.agency_id = parseInt(agency_id);
            if (min_electorate)
                filters.min_electorate = parseInt(min_electorate);
            if (max_electorate)
                filters.max_electorate = parseInt(max_electorate);
            if (min_total_data)
                filters.min_total_data = parseInt(min_total_data);
            if (max_total_data)
                filters.max_total_data = parseInt(max_total_data);
            if (min_complete_data)
                filters.min_complete_data = parseInt(min_complete_data);
            if (max_complete_data)
                filters.max_complete_data = parseInt(max_complete_data);
            if (min_success_interview)
                filters.min_success_interview = parseInt(min_success_interview);
            if (max_success_interview)
                filters.max_success_interview = parseInt(max_success_interview);
            // Check if any filters are applied first
            const hasFilters = Object.keys(filters).length > 0;
            // Build pagination with appropriate default limit
            const pagination = {
                page: parseInt(page) || 1,
                limit: parseInt(limit) || (hasFilters ? 10 : 50), // Higher default when no filters
                offset: 0
            };
            // Validate pagination with appropriate limits based on filters
            if (pagination.page < 1)
                pagination.page = 1;
            const defaultLimit = hasFilters ? 10 : 50;
            const maxLimit = hasFilters ? 100 : 500; // Allow higher limit when no filters
            if (pagination.limit < 1 || pagination.limit > maxLimit) {
                pagination.limit = defaultLimit;
            }
            pagination.offset = (pagination.page - 1) * pagination.limit;
            const result = await this.service.getAllAcDetails(filters, pagination, sort_by, sort_order);
            const response = {
                data: result.data,
                pagination: {
                    page: pagination.page,
                    limit: pagination.limit,
                    total: result.total,
                    totalPages: result.totalPages
                }
            };
            response_1.ResponseHelper.success(res, response, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAILS_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error in getAllAcDetails:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get AC detail summary statistics
     * GET /api/cati/ac-details/summary
     */
    getAcDetailSummary = async (req, res) => {
        try {
            logger_1.logger.info('Getting AC detail summary request', {
                userId: req.user?.id
            });
            const summary = await this.service.getAcDetailSummary();
            response_1.ResponseHelper.success(res, summary, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAIL_SUMMARY_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error in getAcDetailSummary:', {
                error,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Check if AC code exists
     * GET /api/cati/ac-details/check/:acCode
     */
    checkAcCodeExists = async (req, res) => {
        try {
            const { acCode } = req.params;
            logger_1.logger.info('Checking AC code existence request', {
                acCode,
                userId: req.user?.id
            });
            if (!acCode) {
                response_1.ResponseHelper.badRequest(res, messages_1.MessageHelper.getError('CATI', 'AC_CODE_REQUIRED'));
                return;
            }
            const acCodeNumber = parseInt(acCode);
            if (isNaN(acCodeNumber)) {
                response_1.ResponseHelper.badRequest(res, 'AC code must be a valid number');
                return;
            }
            const exists = await this.service.checkAcCodeExists(acCodeNumber);
            const response = {
                acCode: acCodeNumber,
                exists
            };
            response_1.ResponseHelper.success(res, response, messages_1.MessageHelper.getSuccess('CATI', 'AC_CODE_CHECK_COMPLETED'));
        }
        catch (error) {
            logger_1.logger.error('Error in checkAcCodeExists:', {
                error,
                acCode: req.params.acCode,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get AC details by district
     * GET /api/cati/ac-details/district/:districtCode
     */
    getAcDetailsByDistrict = async (req, res) => {
        try {
            const { districtCode } = req.params;
            logger_1.logger.info('Getting AC details by district request', {
                districtCode,
                userId: req.user?.id
            });
            if (!districtCode) {
                response_1.ResponseHelper.badRequest(res, messages_1.MessageHelper.getError('CATI', 'DISTRICT_CODE_REQUIRED'));
                return;
            }
            const districtCodeNumber = parseInt(districtCode);
            if (isNaN(districtCodeNumber)) {
                response_1.ResponseHelper.badRequest(res, 'District code must be a valid number');
                return;
            }
            const acDetails = await this.service.getAcDetailsByDistrict(districtCodeNumber);
            response_1.ResponseHelper.success(res, acDetails, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAILS_BY_DISTRICT_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error in getAcDetailsByDistrict:', {
                error,
                districtCode: req.params.districtCode,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get AC details by zone
     * GET /api/cati/ac-details/zone/:zoneCode
     */
    getAcDetailsByZone = async (req, res) => {
        try {
            const { zoneCode } = req.params;
            logger_1.logger.info('Getting AC details by zone request', {
                zoneCode,
                userId: req.user?.id
            });
            if (!zoneCode) {
                response_1.ResponseHelper.badRequest(res, 'Zone code is required');
                return;
            }
            const zoneCodeNumber = parseInt(zoneCode);
            if (isNaN(zoneCodeNumber)) {
                response_1.ResponseHelper.badRequest(res, 'Zone code must be a valid number');
                return;
            }
            const acDetails = await this.service.getAcDetailsByZone(zoneCodeNumber);
            response_1.ResponseHelper.success(res, acDetails, 'AC details by zone retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error in getAcDetailsByZone:', {
                error,
                zoneCode: req.params.zoneCode,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Search AC details
     * GET /api/cati/ac-details/search
     */
    searchAcDetails = async (req, res) => {
        try {
            const { q: searchTerm, zone_code_custom, zone_name_custom, zone_code, zone_name, district_code, district_name, pc_code, pc_name, ac_code, ac_name, mla_name, winner_2014, winner_2019_ae, agency_id, min_electorate, max_electorate, min_total_data, max_total_data, min_complete_data, max_complete_data, min_success_interview, max_success_interview, page = 1, limit = 10 } = req.query;
            logger_1.logger.info('Searching AC details request', {
                searchTerm,
                query: req.query,
                userId: req.user?.id
            });
            if (!searchTerm) {
                response_1.ResponseHelper.badRequest(res, messages_1.MessageHelper.getError('CATI', 'SEARCH_TERM_REQUIRED'));
                return;
            }
            // Build filters
            const filters = {};
            if (zone_code_custom)
                filters.zone_code_custom = parseInt(zone_code_custom);
            if (zone_name_custom)
                filters.zone_name_custom = zone_name_custom;
            if (zone_code)
                filters.zone_code = parseInt(zone_code);
            if (zone_name)
                filters.zone_name = zone_name;
            if (district_code)
                filters.district_code = parseInt(district_code);
            if (district_name)
                filters.district_name = district_name;
            if (pc_code)
                filters.pc_code = parseInt(pc_code);
            if (pc_name)
                filters.pc_name = pc_name;
            if (ac_code)
                filters.ac_code = parseInt(ac_code);
            if (ac_name)
                filters.ac_name = ac_name;
            if (mla_name)
                filters.mla_name = mla_name;
            if (winner_2014)
                filters.winner_2014 = winner_2014;
            if (winner_2019_ae)
                filters.winner_2019_ae = winner_2019_ae;
            if (agency_id)
                filters.agency_id = parseInt(agency_id);
            if (min_electorate)
                filters.min_electorate = parseInt(min_electorate);
            if (max_electorate)
                filters.max_electorate = parseInt(max_electorate);
            if (min_total_data)
                filters.min_total_data = parseInt(min_total_data);
            if (max_total_data)
                filters.max_total_data = parseInt(max_total_data);
            if (min_complete_data)
                filters.min_complete_data = parseInt(min_complete_data);
            if (max_complete_data)
                filters.max_complete_data = parseInt(max_complete_data);
            if (min_success_interview)
                filters.min_success_interview = parseInt(min_success_interview);
            if (max_success_interview)
                filters.max_success_interview = parseInt(max_success_interview);
            // Build pagination
            const pagination = {
                page: parseInt(page) || 1,
                limit: parseInt(limit) || 10,
                offset: 0
            };
            // Validate pagination
            if (pagination.page < 1)
                pagination.page = 1;
            if (pagination.limit < 1 || pagination.limit > 100)
                pagination.limit = 10;
            pagination.offset = (pagination.page - 1) * pagination.limit;
            const result = await this.service.searchAcDetails(searchTerm, filters, pagination);
            const response = {
                searchTerm,
                data: result.data,
                pagination: {
                    page: pagination.page,
                    limit: pagination.limit,
                    total: result.total,
                    totalPages: result.totalPages
                }
            };
            response_1.ResponseHelper.success(res, response, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAILS_SEARCH_COMPLETED'));
        }
        catch (error) {
            logger_1.logger.error('Error in searchAcDetails:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get AC details with interview statistics
     * GET /api/cati/ac-details/interview-stats
     */
    getAcDetailsWithInterviewStats = async (req, res) => {
        try {
            const { zone_code_custom, zone_name_custom, zone_code, zone_name, district_code, district_name, pc_code, pc_name, ac_code, ac_name, mla_name, winner_2014, winner_2019_ae, agency_id, min_electorate, max_electorate, min_total_data, max_total_data, min_complete_data, max_complete_data, min_success_interview, max_success_interview, page = 1, limit = 10 } = req.query;
            logger_1.logger.info('Getting AC details with interview stats request', {
                query: req.query,
                userId: req.user?.id
            });
            // Build filters
            const filters = {};
            if (zone_code_custom)
                filters.zone_code_custom = parseInt(zone_code_custom);
            if (zone_name_custom)
                filters.zone_name_custom = zone_name_custom;
            if (zone_code)
                filters.zone_code = parseInt(zone_code);
            if (zone_name)
                filters.zone_name = zone_name;
            if (district_code)
                filters.district_code = parseInt(district_code);
            if (district_name)
                filters.district_name = district_name;
            if (pc_code)
                filters.pc_code = parseInt(pc_code);
            if (pc_name)
                filters.pc_name = pc_name;
            if (ac_code)
                filters.ac_code = parseInt(ac_code);
            if (ac_name)
                filters.ac_name = ac_name;
            if (mla_name)
                filters.mla_name = mla_name;
            if (winner_2014)
                filters.winner_2014 = winner_2014;
            if (winner_2019_ae)
                filters.winner_2019_ae = winner_2019_ae;
            if (agency_id)
                filters.agency_id = parseInt(agency_id);
            if (min_electorate)
                filters.min_electorate = parseInt(min_electorate);
            if (max_electorate)
                filters.max_electorate = parseInt(max_electorate);
            if (min_total_data)
                filters.min_total_data = parseInt(min_total_data);
            if (max_total_data)
                filters.max_total_data = parseInt(max_total_data);
            if (min_complete_data)
                filters.min_complete_data = parseInt(min_complete_data);
            if (max_complete_data)
                filters.max_complete_data = parseInt(max_complete_data);
            if (min_success_interview)
                filters.min_success_interview = parseInt(min_success_interview);
            if (max_success_interview)
                filters.max_success_interview = parseInt(max_success_interview);
            // Build pagination
            const pagination = {
                page: parseInt(page) || 1,
                limit: parseInt(limit) || 10,
                offset: 0
            };
            // Validate pagination
            if (pagination.page < 1)
                pagination.page = 1;
            if (pagination.limit < 1 || pagination.limit > 100)
                pagination.limit = 10;
            pagination.offset = (pagination.page - 1) * pagination.limit;
            const result = await this.service.getAcDetailsWithInterviewStats(filters, pagination);
            const response = {
                data: result.data,
                interviewStats: result.interviewStats,
                pagination: {
                    page: pagination.page,
                    limit: pagination.limit,
                    total: result.total,
                    totalPages: result.totalPages
                }
            };
            response_1.ResponseHelper.success(res, response, messages_1.MessageHelper.getSuccess('CATI', 'AC_DETAILS_WITH_VOTER_STATS_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error in getAcDetailsWithVoterStats:', {
                error,
                query: req.query,
                userId: req.user?.id
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('CATI', 'INTERNAL_ERROR'));
        }
    };
}
exports.CatiAcDetailController = CatiAcDetailController;
