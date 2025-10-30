"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBroadcastLog = exports.getBroadcastLogDetail = exports.getSupervisorList = exports.getInterviewersList = exports.getQualityReportStatusList = exports.getReportLevel = exports.getReportDays = exports.getQuestionTypeSetting = exports.getProjectThemeSetting = exports.getSurveyDatesSetting = exports.getSampleSizeSetting = void 0;
const response_1 = require("../../utils/response");
const logger_1 = require("../../utils/logger");
const settings_service_1 = require("../../services/settings.service");
/**
 * Settings Controller
 * PRIMARY USED IN PMT DASHBOARD - Settings, configuration, and utility endpoints
 */
/**
 * @swagger
 * /api/setting/sample:
 *   get:
 *     summary: Get sample size settings (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sample size settings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Sample size settings retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SampleSizeSettings'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getSampleSizeSetting = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching sample size settings', {
            userId: req.user?.id
        });
        const sampleSettings = await settings_service_1.SettingsService.getSampleSizeSettings();
        logger_1.logger.info('Sample size settings retrieved successfully', {
            userId: req.user?.id,
            count: sampleSettings.length
        });
        return response_1.ResponseHelper.success(res, sampleSettings, 'Sample size settings retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching sample size settings:', { error, userId: req.user?.id });
        next(error);
    }
};
exports.getSampleSizeSetting = getSampleSizeSetting;
/**
 * @swagger
 * /api/setting/dates:
 *   get:
 *     summary: Get survey dates settings (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Survey dates settings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Survey dates settings retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SurveyDatesSettings'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getSurveyDatesSetting = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching survey dates settings');
        const surveyDatesSettings = await settings_service_1.SettingsService.getSurveyDatesSettings();
        logger_1.logger.info('Survey dates settings retrieved successfully', {
            count: surveyDatesSettings.length
        });
        return response_1.ResponseHelper.success(res, surveyDatesSettings, 'Survey dates settings retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching survey dates settings:', { error });
        next(error);
    }
};
exports.getSurveyDatesSetting = getSurveyDatesSetting;
/**
 * @swagger
 * /api/setting/theme:
 *   get:
 *     summary: Get project themes settings (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Project themes settings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Project themes settings retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/ProjectThemeSettings'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getProjectThemeSetting = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching project themes settings');
        const projectThemeSettings = await settings_service_1.SettingsService.getProjectThemeSettings();
        logger_1.logger.info('Project themes settings retrieved successfully', {
            count: projectThemeSettings.length
        });
        return response_1.ResponseHelper.success(res, projectThemeSettings, 'Project themes settings retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching project themes settings:', { error });
        next(error);
    }
};
exports.getProjectThemeSetting = getProjectThemeSetting;
/**
 * @swagger
 * /api/setting/questiontype:
 *   get:
 *     summary: Get question type for SPSS file settings (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Question type settings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Question type settings retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/QuestionTypeSettings'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getQuestionTypeSetting = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching question type settings');
        const questionTypeSettings = await settings_service_1.SettingsService.getQuestionTypeSettings();
        logger_1.logger.info('Question type settings retrieved successfully', {
            count: questionTypeSettings.length
        });
        return response_1.ResponseHelper.success(res, questionTypeSettings, 'Question type settings retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching question type settings:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        // Return a more specific error response
        return response_1.ResponseHelper.error(res, `File error: ${error instanceof Error ? error.message : 'Unknown error'}`, 500);
    }
};
exports.getQuestionTypeSetting = getQuestionTypeSetting;
/**
 * @swagger
 * /api/reportdays:
 *   get:
 *     summary: Get report days options (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Report days options retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Report days options retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/ReportDaysOptions'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getReportDays = async (req, res, next) => {
    try {
        const reportDays = settings_service_1.SettingsService.getReportDaysOptions();
        logger_1.logger.info('Report days options retrieved successfully');
        return response_1.ResponseHelper.success(res, reportDays, 'Report days options retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching report days options:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        return response_1.ResponseHelper.error(res, 'Failed to fetch report days options', 500);
    }
};
exports.getReportDays = getReportDays;
/**
 * @swagger
 * /api/reportlevel:
 *   get:
 *     summary: Get report level options (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Report level options retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Report level options retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/ReportLevelOptions'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getReportLevel = async (req, res, next) => {
    try {
        const reportLevel = settings_service_1.SettingsService.getReportLevelOptions();
        logger_1.logger.info('Report level options retrieved successfully');
        return response_1.ResponseHelper.success(res, reportLevel, 'Report level options retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching report level options:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        return response_1.ResponseHelper.error(res, 'Failed to fetch report level options', 500);
    }
};
exports.getReportLevel = getReportLevel;
/**
 * @swagger
 * /api/qualityreportstatuslist:
 *   get:
 *     summary: Get quality report status list options (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: Quality report status list options retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Quality report status list options retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/QualityReportStatusListOptions'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getQualityReportStatusList = async (req, res, next) => {
    try {
        const qualityReportStatusList = settings_service_1.SettingsService.getQualityReportStatusListOptions();
        logger_1.logger.info('Quality report status list options retrieved successfully');
        return response_1.ResponseHelper.success(res, qualityReportStatusList, 'Quality report status list options retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching quality report status list options:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        return response_1.ResponseHelper.error(res, 'Failed to fetch quality report status list options', 500);
    }
};
exports.getQualityReportStatusList = getQualityReportStatusList;
/**
 * @swagger
 * /api/interviewerslist:
 *   get:
 *     summary: Get interviewers list (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     parameters:
 *       - in: query
 *         name: report_days
 *         schema:
 *           type: string
 *           enum: [all, today, yesterday, dby, l3, l7, l15, currentmonth, custom]
 *         description: Report days filter
 *         example: "all"
 *     responses:
 *       200:
 *         description: Interviewers list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Interviewers list retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/InterviewersList'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getInterviewersList = async (req, res, next) => {
    try {
        const { report_days } = req.query;
        const interviewersMap = await settings_service_1.SettingsService.getInterviewersList(report_days);
        logger_1.logger.info('Interviewers list retrieved successfully', {
            count: Object.keys(interviewersMap).length,
            report_days
        });
        return response_1.ResponseHelper.success(res, interviewersMap, 'Interviewers list retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching interviewers list:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        return response_1.ResponseHelper.error(res, 'Failed to fetch interviewers list', 500);
    }
};
exports.getInterviewersList = getInterviewersList;
/**
 * @swagger
 * /api/supervisorlist:
 *   get:
 *     summary: Get supervisors list (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     parameters:
 *       - in: query
 *         name: report_days
 *         schema:
 *           type: string
 *           enum: [all, today, yesterday, dby, l3, l7, l15, currentmonth, custom]
 *         description: Report days filter
 *         example: "all"
 *     responses:
 *       200:
 *         description: Supervisors list retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Supervisors list retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/SupervisorsList'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getSupervisorList = async (req, res, next) => {
    try {
        const { report_days } = req.query;
        const supervisorsMap = await settings_service_1.SettingsService.getSupervisorsList(report_days);
        logger_1.logger.info('Supervisors list retrieved successfully', {
            count: Object.keys(supervisorsMap).length,
            report_days
        });
        return response_1.ResponseHelper.success(res, supervisorsMap, 'Supervisors list retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching supervisors list:', {
            error: error instanceof Error ? error.message : error,
            stack: error instanceof Error ? error.stack : undefined
        });
        return response_1.ResponseHelper.error(res, 'Failed to fetch supervisors list', 500);
    }
};
exports.getSupervisorList = getSupervisorList;
/**
 * @swagger
 * /api/broadcast/logdetail:
 *   get:
 *     summary: Get broadcast log details for today (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Broadcast log details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Broadcast log details retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/BroadcastLogDetail'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getBroadcastLogDetail = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching broadcast log details', {
            userId: req.user?.id
        });
        const responseData = await settings_service_1.SettingsService.getBroadcastLogDetails();
        logger_1.logger.info('Broadcast log details retrieved successfully', {
            userId: req.user?.id,
            totalLogs: responseData.total_logs
        });
        return response_1.ResponseHelper.success(res, responseData, 'Broadcast log details retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching broadcast log details:', { error, userId: req.user?.id });
        next(error);
    }
};
exports.getBroadcastLogDetail = getBroadcastLogDetail;
/**
 * @swagger
 * /api/broadcast/log:
 *   get:
 *     summary: Get broadcast log for today (PRIMARY USED IN PMT DASHBOARD)
 *     tags: [Settings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Broadcast log retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Broadcast log retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/BroadcastLog'
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
const getBroadcastLog = async (req, res, next) => {
    try {
        logger_1.logger.info('Fetching broadcast log', {
            userId: req.user?.id
        });
        const responseData = await settings_service_1.SettingsService.getBroadcastLog();
        logger_1.logger.info('Broadcast log retrieved successfully', {
            userId: req.user?.id,
            totalLogs: responseData.total_logs
        });
        return response_1.ResponseHelper.success(res, responseData, 'Broadcast retrieved successfully');
    }
    catch (error) {
        logger_1.logger.error('Error fetching broadcast log:', { error, userId: req.user?.id });
        next(error);
    }
};
exports.getBroadcastLog = getBroadcastLog;
