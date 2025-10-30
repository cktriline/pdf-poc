"use strict";
/**
 * Reports Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for reports functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const reports_repository_1 = require("../repositories/reports.repository");
const base_service_1 = require("./base.service");
class ReportsService extends base_service_1.BaseService {
    reportsRepository;
    constructor() {
        super();
        this.reportsRepository = new reports_repository_1.ReportsRepository();
    }
    async getPerformanceReport(filters) {
        try {
            this.logInfo('ReportsService: Getting performance report', { filters });
            const performanceReport = await this.reportsRepository.getPerformanceReport(filters);
            this.logInfo('ReportsService: Performance report retrieved successfully');
            return performanceReport;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting performance report:');
        }
    }
    async getProgressReport(filters, agencyFilter) {
        try {
            this.logInfo('ReportsService: Getting progress report', { filters, agencyFilter: agencyFilter?.condition });
            const progressReport = await this.reportsRepository.getProgressReport(filters, agencyFilter);
            this.logInfo('ReportsService: Progress report retrieved successfully', { agencyFilter: agencyFilter?.condition });
            return progressReport;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting progress report:');
        }
    }
    async getACListForDropdown(report_days, custom_date, custom_date_end, agency_id, is_ppm_user) {
        try {
            this.logInfo('ReportsService: Getting AC list for dropdown', { report_days, custom_date, custom_date_end, agency_id, is_ppm_user });
            const acList = await this.reportsRepository.getACListForDropdown(report_days, custom_date, custom_date_end, agency_id, is_ppm_user);
            this.logInfo('ReportsService: AC list retrieved successfully', { count: acList.length });
            return acList;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting AC list for dropdown:');
        }
    }
}
exports.ReportsService = ReportsService;
