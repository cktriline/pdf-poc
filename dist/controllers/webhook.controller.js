"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookController = void 0;
const webhook_service_1 = require("../services/webhook.service");
const response_1 = require("../utils/response");
const messages_1 = require("../constants/messages");
const logger_1 = require("../utils/logger");
/**
 * Webhook Controller
 * Handles webhook verification and call report processing
 */
class WebhookController {
    service;
    constructor() {
        this.service = new webhook_service_1.WebhookService();
    }
    /**
     * Verify webhook endpoint
     * Responds with 'GODBLESSYOU' for Deepcall verification
     */
    verifyWebhook = async (req, res) => {
        try {
            logger_1.logger.info('Webhook verification request received', {
                body: req.body,
                headers: req.headers,
                ip: req.ip
            });
            // Respond with GODBLESSYOU for verification
            const response = await this.service.verifyWebhook(req.body);
            res.status(200).send(response);
        }
        catch (error) {
            logger_1.logger.error('Error in webhook verification', {
                error: error instanceof Error ? error.message : 'Unknown error',
                body: req.body,
                headers: req.headers
            });
            // Still respond with GODBLESSYOU even on error for verification
            res.status(200).send('GODBLESSYOU');
        }
    };
    /**
     * Verify webhook endpoint (GET method)
     * Simple GET endpoint that returns 'GODBLESSYOU' for verification
     */
    verifyWebhookGet = async (req, res) => {
        try {
            logger_1.logger.info('Webhook verification GET request received', {
                query: req.query,
                headers: req.headers,
                ip: req.ip
            });
            // Always respond with GODBLESSYOU for verification
            res.status(200).send('GODBLESSYOU');
        }
        catch (error) {
            logger_1.logger.error('Error in webhook verification GET', {
                error: error instanceof Error ? error.message : 'Unknown error',
                query: req.query,
                headers: req.headers
            });
            // Still respond with GODBLESSYOU even on error for verification
            res.status(200).send('GODBLESSYOU');
        }
    };
    /**
     * Process call report from Deepcall webhook
     * Responds with 'GODBLESSYOU' for Deepcall verification
     */
    processCallReport = async (req, res) => {
        try {
            logger_1.logger.info('Call report webhook received', {
                callId: req.body?.callId,
                callStatus: req.body?.callStatus,
                cType: req.body?.cType,
                ip: req.ip
            });
            // Parse the nested payload structure (SarvCT format)
            let parsedPayload = req.body;
            // Check if data is nested in push_report field (SarvCT format)
            if (req.body?.push_report && typeof req.body.push_report === 'string') {
                try {
                    parsedPayload = JSON.parse(req.body.push_report);
                    logger_1.logger.debug('Parsed nested SarvCT payload', {
                        callId: parsedPayload?.callId,
                        callStatus: parsedPayload?.callStatus,
                        cType: parsedPayload?.cType
                    });
                }
                catch (parseError) {
                    logger_1.logger.error('Error parsing SarvCT payload', {
                        error: parseError instanceof Error ? parseError.message : 'Unknown error',
                        pushReportLength: req.body.push_report?.length
                    });
                    // Continue with original payload if parsing fails
                }
            }
            // Process the call report
            try {
                await this.service.processCallReport(parsedPayload);
                logger_1.logger.info('Call report processed successfully', {
                    callId: parsedPayload?.callId,
                    callStatus: parsedPayload?.callStatus,
                    cType: parsedPayload?.cType
                });
            }
            catch (processingError) {
                logger_1.logger.warn('Error processing call report data, but continuing with verification response', {
                    error: processingError instanceof Error ? processingError.message : 'Unknown error',
                    callId: parsedPayload?.callId
                });
            }
            // Always respond with GODBLESSYOU for verification
            res.status(200).send('GODBLESSYOU');
        }
        catch (error) {
            logger_1.logger.error('Error in call report webhook processing', {
                error: error instanceof Error ? error.message : 'Unknown error',
                body: req.body,
                ip: req.ip
            });
            // Still respond with GODBLESSYOU even on error for verification
            res.status(200).send('GODBLESSYOU');
        }
    };
    /**
     * Get call reports with filters
     */
    getCallReports = async (req, res) => {
        try {
            const { call_id, call_status, call_type, user_id, campaign_id, date_from, date_to, master_agent, page = 1, limit = 10, sort_by = 'created_at', sort_order = 'DESC' } = req.query;
            logger_1.logger.info('Getting call reports request', {
                query: req.query,
                ip: req.ip
            });
            // Build filters
            const filters = {
                page: parseInt(page) || 1,
                limit: parseInt(limit) || 10
            };
            if (call_id)
                filters.callId = call_id;
            if (call_status)
                filters.callStatus = parseInt(call_status);
            if (call_type)
                filters.cType = call_type;
            if (user_id)
                filters.userId = user_id;
            if (campaign_id)
                filters.campaignId = parseInt(campaign_id);
            if (date_from)
                filters.dateFrom = new Date(date_from);
            if (date_to)
                filters.dateTo = new Date(date_to);
            if (master_agent)
                filters.masterAgent = parseInt(master_agent);
            // Get call reports
            const reports = await this.service.getCallReports(filters);
            response_1.ResponseHelper.successWithPagination(res, reports, {
                page: filters.page || 1,
                limit: filters.limit || 10,
                total: reports.length
            }, messages_1.MessageHelper.getSuccess('WEBHOOK', 'CALL_REPORTS_RETRIEVED'));
        }
        catch (error) {
            logger_1.logger.error('Error getting call reports', {
                error: error instanceof Error ? error.message : 'Unknown error',
                query: req.query,
                ip: req.ip
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('WEBHOOK', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get call report by ID
     */
    getCallReportById = async (req, res) => {
        try {
            const { callId } = req.params;
            logger_1.logger.info('Getting call report by ID request', {
                callId,
                ip: req.ip
            });
            if (!callId) {
                response_1.ResponseHelper.badRequest(res, 'Call ID is required');
                return;
            }
            const report = await this.service.getCallReportById(callId);
            if (!report) {
                response_1.ResponseHelper.notFound(res, messages_1.MessageHelper.getError('WEBHOOK', 'CALL_REPORT_NOT_FOUND'));
                return;
            }
            response_1.ResponseHelper.success(res, report, messages_1.MessageHelper.getSuccess('WEBHOOK', 'CALL_REPORT_RETRIEVED'), 200);
        }
        catch (error) {
            logger_1.logger.error('Error getting call report by ID', {
                error: error instanceof Error ? error.message : 'Unknown error',
                callId: req.params.callId,
                ip: req.ip
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('WEBHOOK', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get call status summary
     */
    getCallStatusSummary = async (req, res) => {
        try {
            const { date_from, date_to } = req.query;
            logger_1.logger.info('Getting call status summary request', {
                date_from,
                date_to,
                ip: req.ip
            });
            const dateFrom = date_from ? new Date(date_from) : undefined;
            const dateTo = date_to ? new Date(date_to) : undefined;
            const summary = await this.service.getCallStatusSummary(dateFrom, dateTo);
            response_1.ResponseHelper.success(res, summary, messages_1.MessageHelper.getSuccess('WEBHOOK', 'CALL_STATUS_SUMMARY_RETRIEVED'), 200);
        }
        catch (error) {
            logger_1.logger.error('Error getting call status summary', {
                error: error instanceof Error ? error.message : 'Unknown error',
                query: req.query,
                ip: req.ip
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('WEBHOOK', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get agent performance data
     */
    getAgentPerformance = async (req, res) => {
        try {
            const { date_from, date_to } = req.query;
            logger_1.logger.info('Getting agent performance request', {
                date_from,
                date_to,
                ip: req.ip
            });
            const dateFrom = date_from ? new Date(date_from) : undefined;
            const dateTo = date_to ? new Date(date_to) : undefined;
            const performance = await this.service.getAgentPerformance(dateFrom, dateTo);
            response_1.ResponseHelper.success(res, performance, messages_1.MessageHelper.getSuccess('WEBHOOK', 'AGENT_PERFORMANCE_RETRIEVED'), 200);
        }
        catch (error) {
            logger_1.logger.error('Error getting agent performance', {
                error: error instanceof Error ? error.message : 'Unknown error',
                query: req.query,
                ip: req.ip
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('WEBHOOK', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Get campaign analysis data
     */
    getCampaignAnalysis = async (req, res) => {
        try {
            const { date_from, date_to } = req.query;
            logger_1.logger.info('Getting campaign analysis request', {
                date_from,
                date_to,
                ip: req.ip
            });
            const dateFrom = date_from ? new Date(date_from) : undefined;
            const dateTo = date_to ? new Date(date_to) : undefined;
            const analysis = await this.service.getCampaignAnalysis(dateFrom, dateTo);
            response_1.ResponseHelper.success(res, analysis, messages_1.MessageHelper.getSuccess('WEBHOOK', 'CAMPAIGN_ANALYSIS_RETRIEVED'), 200);
        }
        catch (error) {
            logger_1.logger.error('Error getting campaign analysis', {
                error: error instanceof Error ? error.message : 'Unknown error',
                query: req.query,
                ip: req.ip
            });
            response_1.ResponseHelper.internalError(res, messages_1.MessageHelper.getError('WEBHOOK', 'INTERNAL_ERROR'));
        }
    };
    /**
     * Health check endpoint for webhooks
     */
    healthCheck = async (req, res) => {
        try {
            const healthData = {
                status: 'healthy',
                timestamp: new Date().toISOString(),
                uptime: process.uptime(),
                memory: process.memoryUsage(),
                version: process.env.npm_package_version || '1.0.0'
            };
            response_1.ResponseHelper.success(res, healthData, 'Webhook service is healthy', 200);
        }
        catch (error) {
            logger_1.logger.error('Error in health check', {
                error: error instanceof Error ? error.message : 'Unknown error'
            });
            response_1.ResponseHelper.internalError(res, 'Health check failed');
        }
    };
}
exports.WebhookController = WebhookController;
