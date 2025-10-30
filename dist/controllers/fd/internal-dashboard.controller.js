"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.internalDashboardController = exports.InternalDashboardController = void 0;
const internal_dashboard_service_1 = require("../../services/fd/internal-dashboard.service");
const response_1 = require("../../utils/response");
const error_handler_1 = require("../../utils/error-handler");
const logger_1 = require("../../utils/logger");
/**
 * Internal Dashboard Controller
 * Handles HTTP requests for the Internal Dashboard module
 */
class InternalDashboardController {
    service;
    constructor() {
        this.service = new internal_dashboard_service_1.InternalDashboardService();
    }
    /**
     * Get internal dashboard data
     * GET /api/fd/internal-dashboard
     */
    getDashboardData = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { page = 1, limit = 50, ...filters } = req.query;
            const result = await this.service.getDashboardData({
                page: parseInt(page) || 1,
                limit: parseInt(limit) || 50,
                ...filters
            });
            logger_1.logger.info('Internal dashboard data retrieved successfully', {
                recordCount: result.data.length,
                pagination: result.pagination,
                totals: result.totals
            });
            return response_1.ResponseHelper.success(res, result, result.message);
        }
        catch (error) {
            logger_1.logger.error('Error retrieving internal dashboard data:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve dashboard data', 500);
        }
    });
    /**
     * Get dashboard statistics
     * GET /api/fd/internal-dashboard/statistics
     */
    getStatistics = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getStatistics();
            logger_1.logger.info('Internal dashboard statistics retrieved successfully', {
                totalClientData: result.total_client_data,
                totalPMTData: result.total_pmt_data,
                totalACs: result.total_acs
            });
            return response_1.ResponseHelper.success(res, result, 'Dashboard statistics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving dashboard statistics:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve dashboard statistics', 500);
        }
    });
    /**
     * Get AC details by AC code
     * GET /api/fd/internal-dashboard/ac/:acCode
     */
    getACDetails = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { acCode } = req.params;
            const acCodeNum = parseInt(acCode);
            if (isNaN(acCodeNum) || acCodeNum < 1) {
                return response_1.ResponseHelper.error(res, 'Invalid AC code', 400);
            }
            const result = await this.service.getACDetails(acCodeNum);
            if (!result) {
                return response_1.ResponseHelper.error(res, 'AC not found', 404);
            }
            logger_1.logger.info('AC details retrieved successfully', {
                acCode: acCodeNum,
                acName: result.ac_name
            });
            return response_1.ResponseHelper.success(res, result, 'AC details retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving AC details:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve AC details', 500);
        }
    });
    /**
     * Get color coding rules
     * GET /api/fd/internal-dashboard/color-rules
     */
    getColorCodingRules = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const rules = this.service.getColorCodingRules();
            logger_1.logger.info('Color coding rules retrieved successfully');
            return response_1.ResponseHelper.success(res, rules, 'Color coding rules retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving color coding rules:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve color coding rules', 500);
        }
    });
    /**
     * Get filter options
     * GET /api/fd/internal-dashboard/filter-options
     */
    getFilterOptions = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const options = await this.service.getFilterOptions();
            logger_1.logger.info('Filter options retrieved successfully', {
                acCount: options.ac_codes.length,
                districtCount: options.districts.length,
                pcCount: options.pc_codes.length,
                agencyCount: options.agencies.length
            });
            return response_1.ResponseHelper.success(res, options, 'Filter options retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving filter options:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve filter options', 500);
        }
    });
    /**
     * Get AC progress status
     * GET /api/fd/internal-dashboard/progress
     */
    getACProgressStatus = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getACProgressStatus();
            logger_1.logger.info('AC progress status retrieved successfully', {
                totalACs: result.length,
                completed: result.filter(r => r.status === 'completed').length,
                inProgress: result.filter(r => r.status === 'in_progress').length,
                yetToBegin: result.filter(r => r.status === 'yet_to_begin').length
            });
            return response_1.ResponseHelper.success(res, result, 'AC progress status retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving AC progress status:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve AC progress status', 500);
        }
    });
    /**
     * Get data quality metrics
     * GET /api/fd/internal-dashboard/quality-metrics
     */
    getDataQualityMetrics = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getDataQualityMetrics();
            logger_1.logger.info('Data quality metrics retrieved successfully', {
                totalRecords: result.total_records,
                validRecords: result.valid_records,
                qualityPercentage: result.quality_percentage
            });
            return response_1.ResponseHelper.success(res, result, 'Data quality metrics retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving data quality metrics:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve data quality metrics', 500);
        }
    });
    /**
     * Get dashboard summary
     * GET /api/fd/internal-dashboard/summary
     */
    getDashboardSummary = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const result = await this.service.getDashboardSummary();
            logger_1.logger.info('Dashboard summary retrieved successfully', {
                totalTargetSample: result.total_target_sample,
                totalValidClient: result.total_valid_client,
                totalValidPMT: result.total_valid_pmt,
                dataSyncStatus: result.data_sync_status
            });
            return response_1.ResponseHelper.success(res, result, 'Dashboard summary retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving dashboard summary:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve dashboard summary', 500);
        }
    });
    /**
     * Export dashboard data
     * GET /api/fd/internal-dashboard/export
     */
    exportData = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { format = 'csv', ...filters } = req.query;
            // Validate filters
            this.service.validateFilters(filters);
            const result = await this.service.getExportData(filters, format);
            if (format === 'csv') {
                res.setHeader('Content-Type', 'text/csv');
                res.setHeader('Content-Disposition', `attachment; filename="internal-dashboard-${new Date().toISOString().split('T')[0]}.csv"`);
                return res.send(result);
            }
            else if (format === 'excel') {
                // For Excel, you would typically use a library like xlsx
                res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
                res.setHeader('Content-Disposition', `attachment; filename="internal-dashboard-${new Date().toISOString().split('T')[0]}.xlsx"`);
                return res.json(result);
            }
            else {
                return response_1.ResponseHelper.success(res, 'Export data generated successfully', result);
            }
        }
        catch (error) {
            logger_1.logger.error('Error exporting data:', error);
            return response_1.ResponseHelper.error(res, 'Failed to export data', 500);
        }
    });
    /**
     * Get dashboard cards data
     * GET /api/fd/internal-dashboard/cards
     */
    getDashboardCards = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const statistics = await this.service.getStatistics();
            const summary = await this.service.getDashboardSummary();
            const cards = {
                total_client_data: {
                    value: statistics.total_client_data,
                    formatted: statistics.formatted_client_data,
                    label: 'Interviews Valid (Client)',
                    color: '#28a745'
                },
                total_pmt_data: {
                    value: statistics.total_pmt_data,
                    formatted: statistics.formatted_pmt_data,
                    label: 'Interviews Valid (PMT)',
                    color: '#007bff'
                },
                total_acs: {
                    value: statistics.total_acs,
                    formatted: statistics.total_acs.toLocaleString('en-IN'),
                    label: 'Total ACs',
                    color: '#6c757d'
                },
                completion_percentage: {
                    value: summary.completion_percentage,
                    formatted: `${summary.completion_percentage}%`,
                    label: 'Completion Percentage',
                    color: summary.completion_percentage >= 80 ? '#28a745' : summary.completion_percentage >= 60 ? '#ffc107' : '#dc3545'
                },
                data_sync_status: {
                    value: summary.data_sync_status,
                    label: 'Data Sync Status',
                    color: summary.data_sync_status === 'good' ? '#28a745' : summary.data_sync_status === 'warning' ? '#ffc107' : '#dc3545'
                }
            };
            logger_1.logger.info('Dashboard cards data retrieved successfully');
            return response_1.ResponseHelper.success(res, cards, 'Dashboard cards data retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving dashboard cards:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve dashboard cards', 500);
        }
    });
    /**
     * Get AC comparison data
     * GET /api/fd/internal-dashboard/comparison
     */
    getACComparison = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const { ac_codes } = req.query;
            if (!ac_codes || !Array.isArray(ac_codes)) {
                return response_1.ResponseHelper.error(res, 'AC codes array is required', 400);
            }
            const comparisons = [];
            for (const acCode of ac_codes) {
                const acCodeNum = parseInt(acCode);
                if (!isNaN(acCodeNum)) {
                    const result = await this.service.getACDetails(acCodeNum);
                    if (result) {
                        comparisons.push(result);
                    }
                }
            }
            logger_1.logger.info('AC comparison data retrieved successfully', {
                requestedACs: ac_codes.length,
                foundACs: comparisons.length
            });
            return response_1.ResponseHelper.success(res, comparisons, 'AC comparison data retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving AC comparison:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve AC comparison', 500);
        }
    });
    /**
     * Get real-time updates
     * GET /api/fd/internal-dashboard/realtime
     */
    getRealTimeUpdates = (0, error_handler_1.asyncHandler)(async (req, res, next) => {
        try {
            const summary = await this.service.getDashboardSummary();
            const qualityMetrics = await this.service.getDataQualityMetrics();
            const realTimeData = {
                timestamp: new Date().toISOString(),
                summary,
                quality_metrics: qualityMetrics,
                last_updated: summary.last_updated,
                data_freshness: this.calculateDataFreshness(summary.last_updated)
            };
            logger_1.logger.info('Real-time updates retrieved successfully');
            return response_1.ResponseHelper.success(res, realTimeData, 'Real-time updates retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('Error retrieving real-time updates:', error);
            return response_1.ResponseHelper.error(res, 'Failed to retrieve real-time updates', 500);
        }
    });
    /**
     * Calculate data freshness
     */
    calculateDataFreshness(lastUpdated) {
        const now = new Date();
        const updated = new Date(lastUpdated);
        const diffMinutes = Math.floor((now.getTime() - updated.getTime()) / (1000 * 60));
        if (diffMinutes < 5)
            return 'very_fresh';
        if (diffMinutes < 15)
            return 'fresh';
        if (diffMinutes < 60)
            return 'recent';
        return 'stale';
    }
}
exports.InternalDashboardController = InternalDashboardController;
// Export controller instance
exports.internalDashboardController = new InternalDashboardController();
