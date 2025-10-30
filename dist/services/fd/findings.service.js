"use strict";
/**
 * Findings Service
 * Based on finding_api.md documentation
 * Handles business logic for findings API
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FindingsService = void 0;
const logger_1 = require("../../utils/logger");
const findings_repository_1 = require("../../repositories/fd/findings.repository");
const findings_interfaces_1 = require("../../interfaces/fd/findings.interfaces");
class FindingsService {
    findingsRepository;
    constructor() {
        this.findingsRepository = new findings_repository_1.FindingsRepository();
    }
    /**
     * Get chart data for specific parameters
     */
    async getChartData(params) {
        try {
            logger_1.logger.info('Getting chart data with params:', params);
            return await this.findingsRepository.getChartData(params);
        }
        catch (error) {
            logger_1.logger.error('Error in getChartData:', error);
            throw error;
        }
    }
    /**
     * Get filter options
     */
    async getFilterOptions() {
        try {
            logger_1.logger.info('Getting filter options');
            return {
                page_types: findings_interfaces_1.PAGE_TYPES,
                progress_types: findings_interfaces_1.PROGRESS_TYPES,
                weight_types: findings_interfaces_1.WEIGHT_TYPES,
                demographic_options: findings_interfaces_1.DEFAULT_DEMOGRAPHIC_OPTIONS,
                chart_options: findings_interfaces_1.DEFAULT_CHART_CONFIGS
            };
        }
        catch (error) {
            logger_1.logger.error('Error in getFilterOptions:', error);
            throw error;
        }
    }
    /**
     * Get total interviews count
     */
    async getTotalInterviews() {
        try {
            return await this.findingsRepository.getTotalInterviews();
        }
        catch (error) {
            logger_1.logger.error('Error in getTotalInterviews:', error);
            throw error;
        }
    }
    /**
     * Get AC data
     */
    async getACData(filters) {
        try {
            return await this.findingsRepository.getACData(filters);
        }
        catch (error) {
            logger_1.logger.error('Error in getACData:', error);
            throw error;
        }
    }
    /**
     * Get demographic breakdown
     */
    async getDemographicBreakdown(filters) {
        try {
            return await this.findingsRepository.getDemographicBreakdown(filters);
        }
        catch (error) {
            logger_1.logger.error('Error in getDemographicBreakdown:', error);
            throw error;
        }
    }
    /**
     * Get vote share estimates data
     */
    async getVoteShareEstimates(filters) {
        try {
            const { progress_type } = filters;
            const response = {
                page_info: {
                    page_name: 'vote-share-estimates',
                    page_title: this.getPageTitle('vote-share-estimates', progress_type),
                    total_interviews: 50025,
                    progress_type: progress_type || undefined
                }
            };
            if (progress_type) {
                // Get AC/PC/District/Zone level data
                const acData = await this.findingsRepository.getACData(filters);
                response.ac_data = acData;
                // Add pagination if needed
                if (acData.length > 0) {
                    response.pagination = {
                        current_page: filters.page || 1,
                        per_page: filters.per_page || 15,
                        total_count: acData.length, // This should be the actual total count
                        total_pages: Math.ceil(acData.length / (filters.per_page || 15))
                    };
                }
            }
            else {
                // Get state level data with charts and demographic breakdown
                const charts = {};
                // Get 2025 preference data
                const preference2025 = await this.findingsRepository.getChartData({
                    question_id: 'q6',
                    chart_id: 'state_level_party',
                    weight_type: 'nonweight'
                });
                charts['2025_preference'] = preference2025;
                // Get 2020 AE data
                const ae2020 = await this.findingsRepository.getChartData({
                    question_id: 'q9',
                    chart_id: 'party_2020',
                    weight_type: 'nonweight'
                });
                charts['2020_ae'] = ae2020;
                response.charts = charts;
                // Get demographic breakdown
                const demographicBreakdown = await this.findingsRepository.getDemographicBreakdown(filters);
                response.demographic_breakdown = demographicBreakdown;
            }
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error in getVoteShareEstimates:', error);
            throw error;
        }
    }
    /**
     * Get gain and losses data
     */
    async getGainAndLosses(filters) {
        try {
            const gainAndLossesData = await this.findingsRepository.getGainAndLossesData(filters);
            const response = {
                page_info: {
                    page_name: 'gain-and-losses',
                    page_title: 'Gain and Losses',
                    total_interviews: 50025, // This should be calculated from database
                    progress_type: undefined
                },
                state_level: gainAndLossesData.state_level,
                zone_breakdown: gainAndLossesData.zone_breakdown,
                zone_pagination: gainAndLossesData.zone_pagination
            };
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error in getGainAndLosses:', error);
            throw error;
        }
    }
    /**
     * Get second choice data
     */
    async getSecondChoice(filters) {
        try {
            const secondChoiceData = await this.findingsRepository.getSecondChoiceData(filters);
            const response = {
                page_info: {
                    page_name: 'second-choice',
                    page_title: 'Second Choice',
                    total_interviews: 50025,
                    progress_type: undefined
                },
                state_level: secondChoiceData.state_level,
                zone_breakdown: secondChoiceData.zone_breakdown,
                zone_pagination: secondChoiceData.zone_pagination
            };
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error in getSecondChoice:', error);
            throw error;
        }
    }
    /**
     * Get approval ratings data
     */
    async getApprovalRatings(filters) {
        try {
            const approvalRatingsData = await this.findingsRepository.getApprovalRatingsData(filters);
            const response = {
                page_info: {
                    page_name: 'approval-ratings',
                    page_title: 'Approval Ratings',
                    total_interviews: 50025,
                    progress_type: undefined
                },
                charts: approvalRatingsData.charts,
                mla_satisfaction: approvalRatingsData.mla_satisfaction
            };
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error in getApprovalRatings:', error);
            throw error;
        }
    }
    /**
     * Get wisdom of crowds data
     */
    async getWisdomOfCrowds(filters) {
        try {
            const wisdomOfCrowdsData = await this.findingsRepository.getWisdomOfCrowdsData(filters);
            const response = {
                page_info: {
                    page_name: 'wisdom-of-crowds',
                    page_title: 'Wisdom of Crowds',
                    total_interviews: 50025,
                    progress_type: undefined
                },
                charts: wisdomOfCrowdsData.charts
            };
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error in getWisdomOfCrowds:', error);
            throw error;
        }
    }
    /**
     * Get page title based on page_name and progress_type
     */
    getPageTitle(pageName, progressType) {
        const baseTitle = findings_interfaces_1.PAGE_TYPES[pageName] || pageName;
        if (progressType && findings_interfaces_1.PROGRESS_TYPES[progressType]) {
            const levelTitle = findings_interfaces_1.PROGRESS_TYPES[progressType];
            return `${baseTitle} - ${levelTitle} (%)`;
        }
        return baseTitle;
    }
    /**
     * Validate and normalize parameters
     */
    validateAndNormalizeParams(params) {
        const normalized = { ...params };
        // Set defaults
        normalized.page_name = normalized.page_name || 'vote-share-estimates';
        normalized.weight_type = normalized.weight_type || 'nonweight';
        normalized.page = normalized.page || 1;
        normalized.per_page = Math.min(normalized.per_page || 15, 1000);
        // Validate page_name
        if (!findings_interfaces_1.PAGE_TYPES[normalized.page_name]) {
            throw new Error(`Invalid page_name: ${normalized.page_name}`);
        }
        // Validate progress_type if provided
        if (normalized.progress_type && !findings_interfaces_1.PROGRESS_TYPES[normalized.progress_type]) {
            throw new Error(`Invalid progress_type: ${normalized.progress_type}`);
        }
        // Validate weight_type
        if (!findings_interfaces_1.WEIGHT_TYPES[normalized.weight_type]) {
            throw new Error(`Invalid weight_type: ${normalized.weight_type}`);
        }
        return normalized;
    }
}
exports.FindingsService = FindingsService;
