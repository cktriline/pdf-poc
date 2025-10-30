"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookService = void 0;
const webhook_repository_1 = require("../repositories/webhook.repository");
const logger_1 = require("../utils/logger");
const errors_1 = require("../utils/errors");
class WebhookService {
    repository;
    constructor() {
        this.repository = new webhook_repository_1.WebhookRepository();
    }
    /**
     * Verify webhook endpoint
     * Must respond with 'GODBLESSYOU' for Deepcall verification
     */
    async verifyWebhook(request) {
        logger_1.logger.info('Webhook verification request received', { request });
        // Always respond with GODBLESSYOU for verification
        return 'GODBLESSYOU';
    }
    /**
     * Process incoming call report from Deepcall webhook
     */
    async processCallReport(payload) {
        try {
            logger_1.logger.info('Processing call report from webhook', {
                callId: payload.callId,
                callStatus: payload.callStatus,
                cType: payload.cType,
                userId: payload.userId
            });
            // Validate payload
            await this.validateCallReport(payload);
            // Save to database
            await this.saveCallReport(payload);
            // Process additional business logic if needed
            await this.processBusinessLogic(payload);
            logger_1.logger.info('Call report processed successfully', { callId: payload.callId });
        }
        catch (error) {
            logger_1.logger.error('Error processing call report', {
                error: error instanceof Error ? error.message : 'Unknown error',
                callId: payload.callId,
                stack: error instanceof Error ? error.stack : undefined
            });
            throw error;
        }
    }
    /**
     * Save call report to database
     */
    async saveCallReport(payload) {
        try {
            logger_1.logger.debug('Saving call report to database', { callId: payload.callId });
            // Check if call report already exists (idempotency)
            const existingReport = await this.repository.findByCallId(payload.callId);
            if (existingReport) {
                logger_1.logger.info('Call report already exists, skipping save', { callId: payload.callId });
                return;
            }
            // Transform payload to database format
            const dbRecord = this.transformPayloadToDbRecord(payload);
            // Save to database
            await this.repository.create(dbRecord);
            logger_1.logger.info('Call report saved successfully', { callId: payload.callId });
        }
        catch (error) {
            logger_1.logger.error('Error saving call report', {
                error: error instanceof Error ? error.message : 'Unknown error',
                callId: payload.callId
            });
            throw error;
        }
    }
    /**
     * Get call reports with filters
     */
    async getCallReports(filters) {
        try {
            logger_1.logger.debug('Fetching call reports', { filters });
            const reports = await this.repository.findMany(filters);
            logger_1.logger.info('Call reports fetched successfully', { count: reports.length });
            return reports;
        }
        catch (error) {
            logger_1.logger.error('Error fetching call reports', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
    /**
     * Get call report by ID
     */
    async getCallReportById(callId) {
        try {
            logger_1.logger.debug('Fetching call report by ID', { callId });
            const report = await this.repository.findByCallId(callId);
            if (!report) {
                logger_1.logger.warn('Call report not found', { callId });
                return null;
            }
            logger_1.logger.info('Call report fetched successfully', { callId });
            return report;
        }
        catch (error) {
            logger_1.logger.error('Error fetching call report by ID', {
                error: error instanceof Error ? error.message : 'Unknown error',
                callId
            });
            throw error;
        }
    }
    /**
     * Get call status summary
     */
    async getCallStatusSummary(dateFrom, dateTo) {
        try {
            logger_1.logger.debug('Fetching call status summary', { dateFrom, dateTo });
            const summary = await this.repository.getCallStatusSummary(dateFrom, dateTo);
            logger_1.logger.info('Call status summary fetched successfully', { count: summary.length });
            return summary;
        }
        catch (error) {
            logger_1.logger.error('Error fetching call status summary', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
    /**
     * Get agent performance data
     */
    async getAgentPerformance(dateFrom, dateTo) {
        try {
            logger_1.logger.debug('Fetching agent performance data', { dateFrom, dateTo });
            const performance = await this.repository.getAgentPerformance(dateFrom, dateTo);
            logger_1.logger.info('Agent performance data fetched successfully', { count: performance.length });
            return performance;
        }
        catch (error) {
            logger_1.logger.error('Error fetching agent performance data', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
    /**
     * Get campaign analysis data
     */
    async getCampaignAnalysis(dateFrom, dateTo) {
        try {
            logger_1.logger.debug('Fetching campaign analysis data', { dateFrom, dateTo });
            const analysis = await this.repository.getCampaignAnalysis(dateFrom, dateTo);
            logger_1.logger.info('Campaign analysis data fetched successfully', { count: analysis.length });
            return analysis;
        }
        catch (error) {
            logger_1.logger.error('Error fetching campaign analysis data', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            throw error;
        }
    }
    /**
     * Validate call report payload
     */
    async validateCallReport(payload) {
        // Basic validation
        if (!payload.callId || typeof payload.callId !== 'string') {
            throw new errors_1.ValidationError('Invalid callId');
        }
        if (!payload.callStatus || payload.callStatus < 3 || payload.callStatus > 19) {
            throw new errors_1.ValidationError('Invalid callStatus');
        }
        if (!payload.cType || !['IBD', 'OBD', 'CTC', 'QC'].includes(payload.cType)) {
            throw new errors_1.ValidationError('Invalid cType');
        }
        if (!payload.userId || typeof payload.userId !== 'string') {
            throw new errors_1.ValidationError('Invalid userId');
        }
        // Validate time fields (optional - only validate if present)
        if (payload.ivrSTime && !this.isValidDateTime(payload.ivrSTime)) {
            throw new errors_1.ValidationError('Invalid ivrSTime');
        }
        if (payload.ivrETime && !this.isValidDateTime(payload.ivrETime)) {
            throw new errors_1.ValidationError('Invalid ivrETime');
        }
        // Validate durations are non-negative (only if present)
        if (payload.ivrDuration !== undefined && payload.ivrDuration < 0) {
            throw new errors_1.ValidationError('Invalid ivrDuration value');
        }
        if (payload.talkDuration !== undefined && payload.talkDuration < 0) {
            throw new errors_1.ValidationError('Invalid talkDuration value');
        }
        logger_1.logger.debug('Call report payload validation passed', { callId: payload.callId });
    }
    /**
     * Process additional business logic for call report
     */
    async processBusinessLogic(payload) {
        try {
            // Example: Update user statistics
            // await this.updateUserStatistics(payload.userId, payload);
            // Example: Trigger notifications for specific call statuses
            // if (payload.callStatus === 3) { // Both Answered
            //   await this.triggerSuccessNotification(payload);
            // }
            // Example: Update campaign statistics
            // await this.updateCampaignStatistics(payload.campId, payload);
            logger_1.logger.debug('Business logic processed successfully', { callId: payload.callId });
        }
        catch (error) {
            logger_1.logger.error('Error processing business logic', {
                error: error instanceof Error ? error.message : 'Unknown error',
                callId: payload.callId
            });
            // Don't throw error here to avoid failing the webhook
        }
    }
    /**
     * Transform webhook payload to database record format
     */
    transformPayloadToDbRecord(payload) {
        return {
            call_id: payload.callId,
            call_status: this.parseIntegerField(payload.callStatus),
            call_type: payload.cType,
            did_number: payload.DID || null,
            campaign_id: this.parseIntegerField(payload.campId),
            user_id: payload.userId,
            customer_number: payload.cNumber || null,
            master_agent: this.parseIntegerField(payload.masterAgent),
            master_agent_number: payload.masterAgentNumber || null,
            master_group_id: this.parseIntegerField(payload.masterGroupId),
            first_attended: payload.firstAttended || null,
            // Time fields
            ivr_start_time: this.parseDateTime(payload.ivrSTime),
            ivr_end_time: this.parseDateTime(payload.ivrETime),
            ivr_duration: this.parseIntegerField(payload.ivrDuration),
            first_answer_time: this.parseDateTime(payload.firstAnswerTime),
            last_hangup_time: this.parseDateTime(payload.lastHangupTime),
            last_first_duration: this.parseIntegerField(payload.lastFirstDuration),
            talk_duration: this.parseIntegerField(payload.talkDuration),
            customer_answer_start_time: this.parseDateTime(payload.custAnswerSTime),
            customer_answer_end_time: this.parseDateTime(payload.custAnswerETime),
            customer_answer_duration: this.parseIntegerField(payload.custAnswerDuration),
            agent_on_call_duration: this.parseIntegerField(payload.agentOnCallDuration),
            total_hold_duration: this.parseIntegerField(payload.totalHoldDuration),
            // Call flow
            ivr_execute_flow: payload.ivrExecuteFlow || null,
            hangup_by_source: this.parseIntegerField(payload.HangupBySourceDetected),
            forward: payload.forward === 'true',
            // Credits and resources
            total_credits_used: JSON.stringify(payload.totalCreditsUsed),
            ivr_ids: JSON.stringify(payload.ivrIdArr),
            // Agent and number history
            agent_history: JSON.stringify(payload.aH),
            agent_answered_history: JSON.stringify(payload.aAnsH),
            agent_history_detail: JSON.stringify(payload.aHDetail),
            number_history: JSON.stringify(payload.nH),
            number_history_detail: JSON.stringify(payload.nHDetail),
            // Recordings and CLI
            recordings: JSON.stringify(payload.recordings),
            cli_array: JSON.stringify(payload.cliArr)
        };
    }
    /**
     * Parse datetime string to Date object
     */
    parseDateTime(dateTimeString) {
        try {
            if (!dateTimeString)
                return null;
            return new Date(dateTimeString);
        }
        catch (error) {
            logger_1.logger.warn('Error parsing datetime', { dateTimeString, error });
            return null;
        }
    }
    /**
     * Validate datetime string format
     */
    isValidDateTime(dateTimeString) {
        try {
            const date = new Date(dateTimeString);
            return !isNaN(date.getTime());
        }
        catch (error) {
            return false;
        }
    }
    /**
     * Parse integer field, handling empty strings and invalid values
     */
    parseIntegerField(value) {
        try {
            if (value === null || value === undefined)
                return null;
            if (value === '')
                return null;
            if (typeof value === 'string' && value.trim() === '')
                return null;
            const parsed = parseInt(value, 10);
            return isNaN(parsed) ? null : parsed;
        }
        catch (error) {
            logger_1.logger.warn('Error parsing integer field', { value, error });
            return null;
        }
    }
}
exports.WebhookService = WebhookService;
