"use strict";
/**
 * Analytics Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for analytics functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const analytics_repository_1 = require("../repositories/analytics.repository");
const base_service_1 = require("./base.service");
class AnalyticsService extends base_service_1.BaseService {
    analyticsRepository;
    constructor() {
        super();
        this.analyticsRepository = new analytics_repository_1.AnalyticsRepository();
    }
    async getDashboardOverview() {
        try {
            this.logInfo('Getting dashboard overview');
            const overview = await this.analyticsRepository.getDashboardOverview();
            this.logInfo('Dashboard overview retrieved successfully', {
                totalValidInterviews: overview.total_valid_interviews,
                totalSample: overview.total_sample_to_be_achieved
            });
            return overview;
        }
        catch (error) {
            this.handleServiceError(error, 'getDashboardOverview');
        }
    }
    async getStatusBreakdown() {
        try {
            this.logInfo('Getting status breakdown');
            const statusBreakdown = await this.analyticsRepository.getStatusBreakdown();
            this.logInfo('Status breakdown retrieved successfully');
            return statusBreakdown;
        }
        catch (error) {
            this.handleServiceError(error, 'getStatusBreakdown');
        }
    }
    async getACProgress(minSamplePerAC = 10, acSample = 150) {
        try {
            this.logInfo('Getting AC progress', {
                minSamplePerAC,
                acSample
            });
            const acProgress = await this.analyticsRepository.getACProgress(minSamplePerAC, acSample);
            this.logInfo('AC progress retrieved successfully');
            return acProgress;
        }
        catch (error) {
            this.handleServiceError(error, 'getACProgress');
        }
    }
    async getPollingStationsProgress(psSample = 15) {
        try {
            this.logInfo('AnalyticsService: Getting polling stations progress', {
                psSample
            });
            const pollingStations = await this.analyticsRepository.getPollingStationsProgress(psSample);
            this.logInfo('AnalyticsService: Polling stations progress retrieved successfully');
            return pollingStations;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting polling stations progress:');
        }
    }
    async getSurveyDates() {
        try {
            this.logInfo('AnalyticsService: Getting survey dates');
            const surveyDates = await this.analyticsRepository.getSurveyDates();
            this.logInfo('AnalyticsService: Survey dates retrieved successfully');
            return surveyDates;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting survey dates:');
        }
    }
    async getSampleStatistics() {
        try {
            this.logInfo('AnalyticsService: Getting sample statistics');
            const sampleStatistics = await this.analyticsRepository.getSampleStatistics();
            this.logInfo('AnalyticsService: Sample statistics retrieved successfully');
            return sampleStatistics;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting sample statistics:');
        }
    }
    async getQCFailReport(agencyId = 1) {
        try {
            this.logInfo('AnalyticsService: Getting QC fail report', { agencyId });
            const qcFailReport = await this.analyticsRepository.getQCFailReport(agencyId);
            this.logInfo('AnalyticsService: QC fail report retrieved successfully');
            return qcFailReport;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting QC fail report:');
        }
    }
    async getReQCFailReport(agencyId = 1) {
        try {
            this.logInfo('AnalyticsService: Getting Re-QC fail report', { agencyId });
            const reqcFailReport = await this.analyticsRepository.getReQCFailReport(agencyId);
            this.logInfo('AnalyticsService: Re-QC fail report retrieved successfully');
            return reqcFailReport;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting Re-QC fail report:');
        }
    }
    async getCombinedQCReport(agencyId = 1) {
        try {
            this.logInfo('AnalyticsService: Getting combined QC report', { agencyId });
            // Get QC Fail Report data
            const qcData = await this.getQCFailReport(agencyId);
            // Get Re-QC Fail Report data  
            const reqcData = await this.getReQCFailReport(agencyId);
            // Calculate summary statistics
            const totalQcInterviews = qcData.grand_total.completed_interviews;
            const totalReqcInterviews = reqcData.grand_total.completed_interviews;
            const totalInterviews = totalQcInterviews + totalReqcInterviews;
            const totalPassed = qcData.grand_total.passed + reqcData.grand_total.passed;
            const overallPassRate = totalInterviews > 0 ? Math.round((totalPassed / totalInterviews) * 100 * 10) / 10 : 0;
            const overallRejectRate = Math.round((100 - overallPassRate) * 10) / 10;
            const summary = {
                total_qc_interviews: totalQcInterviews,
                total_reqc_interviews: totalReqcInterviews,
                overall_pass_rate: overallPassRate,
                overall_reject_rate: overallRejectRate
            };
            const responseData = {
                qc_fail_report: qcData,
                reqc_fail_report: reqcData,
                summary
            };
            this.logInfo('AnalyticsService: Combined QC report retrieved successfully');
            return responseData;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting combined QC report:');
        }
    }
    async getGPSMapData(filters) {
        try {
            this.logInfo('AnalyticsService: Getting GPS map data', { filters });
            const gpsData = await this.analyticsRepository.getGPSMapData(filters);
            this.logInfo('AnalyticsService: GPS map data retrieved successfully', {
                totalCount: gpsData.total_count,
                filteredCount: gpsData.filtered_count
            });
            return gpsData;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting GPS map data:');
        }
    }
    async getInterviewDetail(serverId, fId) {
        try {
            this.logInfo('AnalyticsService: Getting interview detail', { serverId, fId });
            const interviewDetail = await this.analyticsRepository.getInterviewDetail(serverId, fId);
            // Add computed fields
            const formatGPS = (gps) => {
                if (!gps || gps === '0,0')
                    return 'GPS not available';
                const coords = gps.split(',');
                if (coords.length >= 2) {
                    const lat = parseFloat(coords[0]);
                    const lng = parseFloat(coords[1]);
                    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
                }
                return gps;
            };
            const getMarkerColor = (status) => {
                switch (status) {
                    case 10: return '#28a745'; // Valid - Green
                    case 20: return '#dc3545'; // Rejected - Red
                    case 25: return '#fd7e14'; // Rejected by QC - Orange
                    case 30: return '#ffc107'; // GPS Pending - Yellow
                    case 40:
                    case 50:
                    case 60:
                    case 70:
                    case 80: return '#17a2b8'; // Under QC - Blue
                    default: return '#6c757d'; // Unknown - Gray
                }
            };
            const getStatusValue = (status) => {
                switch (status) {
                    case 10: return 'Valid';
                    case 20: return 'Rejected';
                    case 25: return 'Rejected by QC';
                    case 30: return 'GPS Pending';
                    case 40: return 'Under QC';
                    case 50: return 'QC Completed';
                    case 60: return 'Re-QC Assigned';
                    case 70: return 'Re-QC In Progress';
                    case 80: return 'Re-QC Completed';
                    default: return 'Unknown';
                }
            };
            const enhancedInterviewDetail = {
                ...interviewDetail,
                formatted_gps: formatGPS(interviewDetail.gps),
                marker_color: getMarkerColor(interviewDetail.status),
                status_label: getStatusValue(interviewDetail.status)
            };
            this.logInfo('AnalyticsService: Interview detail retrieved successfully', {
                serverId,
                status: interviewDetail.status
            });
            return enhancedInterviewDetail;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting interview detail:');
        }
    }
    async getGenderWiseDemographic(agencyFilter) {
        try {
            this.logInfo('AnalyticsService: Getting gender-wise demographic', { agencyFilter: agencyFilter?.condition });
            const genderWiseDemographic = await this.analyticsRepository.getGenderWiseDemographic(agencyFilter);
            this.logInfo('AnalyticsService: Gender-wise demographic retrieved successfully', {
                totalConstituencies: genderWiseDemographic.constituencies.length,
                totalSample: genderWiseDemographic.summary.total_sample_achieved,
                agencyFilter: agencyFilter?.condition
            });
            return genderWiseDemographic;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting gender-wise demographic:');
        }
    }
    async getAgeWiseDemographic(agencyFilter) {
        try {
            this.logInfo('AnalyticsService: Getting age-wise demographic', { agencyFilter: agencyFilter?.condition });
            const rawData = await this.analyticsRepository.getAgeWiseDemographic(agencyFilter);
            // Business logic: Format constituencies data with proper structure
            const constituencies = rawData.constituencies.map((row) => ({
                ac_code: row.ac_code,
                ac_name: row.ac_name,
                sample_achieved: row.sample_achieved,
                age_groups: {
                    '18_24': {
                        quota: row.age_18_24_min_sample,
                        covered: row.age_18_24_covered,
                        balance: row.age_18_24_min_sample - row.age_18_24_covered
                    },
                    '25_34': {
                        quota: row.age_25_34_min_sample,
                        covered: row.age_25_34_covered,
                        balance: row.age_25_34_min_sample - row.age_25_34_covered
                    },
                    '35_50': {
                        quota: row.age_35_50_min_sample,
                        covered: row.age_35_50_covered,
                        balance: row.age_35_50_min_sample - row.age_35_50_covered
                    },
                    '50_above': {
                        quota: row.age_50_above_min_sample,
                        covered: row.age_50_above_covered,
                        balance: row.age_50_above_min_sample - row.age_50_above_covered
                    }
                }
            }));
            const response = {
                summary: rawData.summary,
                constituencies
            };
            this.logInfo('AnalyticsService: Age-wise demographic retrieved successfully', {
                totalConstituencies: constituencies.length,
                totalSample: rawData.summary.total_sample_achieved
            });
            return response;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting age-wise demographic:');
        }
    }
    async getReligionWiseDemographic(agencyFilter) {
        try {
            this.logInfo('AnalyticsService: Getting religion-wise demographic', { agencyFilter: agencyFilter?.condition });
            const religionWiseDemographic = await this.analyticsRepository.getReligionWiseDemographic(agencyFilter);
            this.logInfo('AnalyticsService: Religion-wise demographic retrieved successfully', {
                totalConstituencies: religionWiseDemographic.ac_data.length,
                totalSample: religionWiseDemographic.summary.total_sample
            });
            return religionWiseDemographic;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting religion-wise demographic:');
        }
    }
    async getSocialCategoryWiseDemographic(agencyFilter) {
        try {
            this.logInfo('AnalyticsService: Getting social category-wise demographic', { agencyFilter: agencyFilter?.condition });
            const socialCategoryWiseDemographic = await this.analyticsRepository.getSocialCategoryWiseDemographic(agencyFilter);
            this.logInfo('AnalyticsService: Social category-wise demographic retrieved successfully', {
                totalConstituencies: socialCategoryWiseDemographic.ac_data.length,
                totalSample: socialCategoryWiseDemographic.summary.total_sample
            });
            return socialCategoryWiseDemographic;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting social category-wise demographic:');
        }
    }
    async getCasteWiseDemographic(agencyFilter) {
        try {
            this.logInfo('AnalyticsService: Getting caste-wise demographic', { agencyFilter: agencyFilter?.condition });
            const rawData = await this.analyticsRepository.getCasteWiseDemographic(agencyFilter);
            // Business logic: Data is already properly formatted in repository
            const response = {
                summary: rawData.summary,
                constituencies: rawData.constituencies
            };
            this.logInfo('AnalyticsService: Caste-wise demographic retrieved successfully', {
                totalConstituencies: rawData.constituencies.length,
                totalSample: rawData.summary.total_sample_achieved,
                totalCastes: rawData.summary.total_castes
            });
            return response;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting caste-wise demographic:');
        }
    }
    // Reports methods are now in separate reports.service.ts file
    async getSampleSizeSetting() {
        try {
            this.logInfo('AnalyticsService: Getting sample size setting');
            const sampleSizeSetting = await this.analyticsRepository.getSampleSizeSetting();
            this.logInfo('AnalyticsService: Sample size setting retrieved successfully');
            return sampleSizeSetting;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting sample size setting:');
        }
    }
    async getSurveyDatesSetting() {
        try {
            this.logInfo('AnalyticsService: Getting survey dates setting');
            const surveyDatesSetting = await this.analyticsRepository.getSurveyDatesSetting();
            this.logInfo('AnalyticsService: Survey dates setting retrieved successfully');
            return surveyDatesSetting;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting survey dates setting:');
        }
    }
    async getProjectThemeSetting() {
        try {
            this.logInfo('AnalyticsService: Getting project theme setting');
            const projectThemeSetting = await this.analyticsRepository.getProjectThemeSetting();
            this.logInfo('AnalyticsService: Project theme setting retrieved successfully');
            return projectThemeSetting;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting project theme setting:');
        }
    }
    async getQuestionTypeSetting() {
        try {
            this.logInfo('AnalyticsService: Getting question type setting');
            const questionTypeSetting = await this.analyticsRepository.getQuestionTypeSetting();
            this.logInfo('AnalyticsService: Question type setting retrieved successfully');
            return questionTypeSetting;
        }
        catch (error) {
            this.handleServiceError(error, 'Error getting question type setting:');
        }
    }
}
exports.AnalyticsService = AnalyticsService;
