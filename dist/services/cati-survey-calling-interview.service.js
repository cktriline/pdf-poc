"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiSurveyCallingInterviewService = void 0;
const cati_survey_calling_interview_repository_1 = require("../repositories/cati-survey-calling-interview.repository");
const logger_1 = require("../utils/logger");
const errors_1 = require("../utils/errors");
const environment_1 = require("../config/environment");
class CatiSurveyCallingInterviewService {
    repository;
    constructor() {
        this.repository = new cati_survey_calling_interview_repository_1.CatiSurveyCallingInterviewRepository();
    }
    /**
     * Get all interviews with filters and pagination
     */
    async getAllInterviews(filters = {}, pagination = { page: 1, limit: 10, offset: 0 }, orderByField = 'id', sortBy = 'ASC') {
        try {
            logger_1.logger.info('Getting all CATI survey calling interviews with filters and pagination', {
                filters,
                pagination,
                orderByField,
                sortBy
            });
            const { data, total } = await this.repository.findAll(filters, pagination, orderByField, sortBy);
            const totalPages = Math.ceil(total / pagination.limit);
            logger_1.logger.info(`Successfully retrieved ${data.length} interviews (total: ${total})`);
            return {
                data,
                total,
                page: pagination.page,
                limit: pagination.limit,
                totalPages,
            };
        }
        catch (error) {
            logger_1.logger.error('Error getting all interviews:', { filters, pagination, error });
            throw error;
        }
    }
    /**
     * Get interviews by teleform user ID and status
     */
    async getInterviewsByTeleformUser(teleformUserId, status = 0, pagination = { page: 1, limit: 10, offset: 0 }) {
        try {
            logger_1.logger.info('Getting interviews by teleform user and status', {
                teleformUserId,
                status,
                pagination
            });
            if (!teleformUserId || isNaN(teleformUserId)) {
                throw new errors_1.ValidationError('Teleform user ID is required and must be a valid number');
            }
            const { data, total } = await this.repository.findByTeleformUserAndStatus(teleformUserId, status, pagination);
            const totalPages = Math.ceil(total / pagination.limit);
            logger_1.logger.info(`Successfully retrieved ${data.length} interviews for teleform user ${teleformUserId} with status ${status} (total: ${total})`);
            return {
                data,
                total,
                page: pagination.page,
                limit: pagination.limit,
                totalPages,
            };
        }
        catch (error) {
            logger_1.logger.error('Error getting interviews by teleform user:', { teleformUserId, status, error });
            throw error;
        }
    }
    /**
     * Get interview by ID
     */
    async getInterviewById(id) {
        try {
            logger_1.logger.info('Getting interview by ID', { id });
            if (!id || isNaN(id)) {
                throw new errors_1.ValidationError('Interview ID is required and must be a valid number');
            }
            const interview = await this.repository.findById(id);
            if (!interview) {
                logger_1.logger.info('Interview not found', { id });
                return null;
            }
            logger_1.logger.info('Interview retrieved successfully', {
                id,
                teleformUserId: interview.teleform_user_id,
                status: interview.status,
                acName: interview.ac_name,
                phone: interview.phone
            });
            return interview;
        }
        catch (error) {
            logger_1.logger.error('Error getting interview by ID:', { id, error });
            throw error;
        }
    }
    /**
     * Get summary statistics for interviews
     */
    async getInterviewSummary(filters = {}) {
        try {
            logger_1.logger.info('Getting interview summary');
            const summary = await this.repository.getSummary(filters);
            logger_1.logger.info('Interview summary retrieved successfully', {
                totalInterviews: summary.total_interviews,
                completedInterviews: summary.completed_interviews,
                pendingInterviews: summary.pending_interviews,
                rejectedInterviews: summary.rejected_interviews,
                qcPendingInterviews: summary.qc_pending_interviews,
                qcCompletedInterviews: summary.qc_completed_interviews,
                statusCount: Object.keys(summary.interviews_by_status).length,
                acCount: Object.keys(summary.interviews_by_ac).length,
                teleformUserCount: Object.keys(summary.interviews_by_teleform_user).length
            });
            return summary;
        }
        catch (error) {
            logger_1.logger.error('Error getting interview summary:', { error });
            throw error;
        }
    }
    /**
     * Search interviews with AC details
     */
    async searchInterviews(searchTerm, filters = {}, pagination = { page: 1, limit: 10, offset: 0 }) {
        try {
            logger_1.logger.info('Searching interviews', { searchTerm, filters, pagination });
            if (!searchTerm || searchTerm.trim() === '') {
                // If no search term, return regular filtered results
                return this.getAllInterviews(filters, pagination);
            }
            const { data, total } = await this.repository.search(searchTerm.trim(), filters, pagination);
            const totalPages = Math.ceil(total / pagination.limit);
            logger_1.logger.info('Interview search completed', {
                searchTerm,
                count: data.length,
                total
            });
            return {
                data,
                total,
                page: pagination.page,
                limit: pagination.limit,
                totalPages,
            };
        }
        catch (error) {
            logger_1.logger.error('Error searching interviews:', { searchTerm, filters, error });
            throw error;
        }
    }
    /**
     * Get interviews by status
     */
    async getInterviewsByStatus(status, filters = {}, pagination = { page: 1, limit: 10, offset: 0 }) {
        try {
            logger_1.logger.info('Getting interviews by status', { status, filters, pagination });
            if (status === undefined || status === null) {
                throw new errors_1.ValidationError('Status is required');
            }
            // Add status to filters
            const statusFilters = { ...filters, status };
            const result = await this.getAllInterviews(statusFilters, pagination);
            logger_1.logger.info('Interviews by status retrieved successfully', {
                status,
                count: result.data.length,
                total: result.total
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error getting interviews by status:', { status, filters, error });
            throw error;
        }
    }
    /**
     * Get interviews by AC code
     */
    async getInterviewsByAcCode(acCode, filters = {}, pagination = { page: 1, limit: 10, offset: 0 }) {
        try {
            logger_1.logger.info('Getting interviews by AC code', { acCode, filters, pagination });
            if (!acCode || isNaN(acCode)) {
                throw new errors_1.ValidationError('AC code is required and must be a valid number');
            }
            // Add AC code to filters
            const acFilters = { ...filters, ac_code: acCode };
            const result = await this.getAllInterviews(acFilters, pagination);
            logger_1.logger.info('Interviews by AC code retrieved successfully', {
                acCode,
                count: result.data.length,
                total: result.total
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error getting interviews by AC code:', { acCode, filters, error });
            throw error;
        }
    }
    /**
     * Get interviews with call statistics
     */
    async getInterviewsWithCallStats(filters = {}, pagination = { page: 1, limit: 10, offset: 0 }) {
        try {
            logger_1.logger.info('Getting interviews with call statistics', { filters, pagination });
            const result = await this.getAllInterviews(filters, pagination, 'call_attempt', 'DESC');
            // Calculate call statistics
            const callStats = {
                totalCallAttempts: result.data.reduce((sum, interview) => sum + (interview.call_attempt || 0), 0),
                averageCallAttempts: result.data.length > 0 ? Math.round(result.data.reduce((sum, interview) => sum + (interview.call_attempt || 0), 0) / result.data.length * 100) / 100 : 0,
                maxCallAttempts: result.data.length > 0 ? Math.max(...result.data.map(interview => interview.call_attempt || 0)) : 0,
                minCallAttempts: result.data.length > 0 ? Math.min(...result.data.map(interview => interview.call_attempt || 0)) : 0,
                totalCallsReceived: result.data.reduce((sum, interview) => sum + interview.call_received, 0),
                completedInterviews: result.data.filter(interview => interview.status === 1).length,
                pendingInterviews: result.data.filter(interview => interview.status === 0).length,
                rejectedInterviews: result.data.filter(interview => interview.reject_reason !== null).length,
                qcPendingInterviews: result.data.filter(interview => interview.qc === 0).length,
                qcCompletedInterviews: result.data.filter(interview => interview.qc === 1).length,
                interviewsByStatus: result.data.reduce((acc, interview) => {
                    acc[interview.status] = (acc[interview.status] || 0) + 1;
                    return acc;
                }, {}),
                interviewsByAC: result.data.reduce((acc, interview) => {
                    if (interview.ac_code) {
                        acc[interview.ac_code] = (acc[interview.ac_code] || 0) + 1;
                    }
                    return acc;
                }, {})
            };
            logger_1.logger.info('Interviews with call statistics retrieved successfully', {
                total: result.total,
                returned: result.data.length,
                callStats
            });
            return {
                ...result,
                callStats
            };
        }
        catch (error) {
            logger_1.logger.error('Error getting interviews with call statistics:', { filters, pagination, error });
            throw error;
        }
    }
    /**
     * Update interview by ID
     * @param id - Interview ID
     * @param updateData - Partial interview data to update
     * @param updatedBy - ID of user making the update
     * @returns Updated interview
     */
    async updateInterview(id, updateData, updatedBy) {
        try {
            logger_1.logger.info('Updating CATI survey calling interview', { id, updatedBy });
            // Check if interview exists
            const existingInterview = await this.repository.findById(id);
            if (!existingInterview) {
                logger_1.logger.warn(`Interview with ID ${id} not found`);
                return null;
            }
            // Add updated_by if provided
            const dataToUpdate = {
                ...updateData,
                ...(updatedBy && { updated_by: updatedBy })
            };
            const updatedInterview = await this.repository.update(id, dataToUpdate);
            logger_1.logger.info('Interview updated successfully', { id });
            return updatedInterview;
        }
        catch (error) {
            logger_1.logger.error('Error updating interview:', { id, error });
            throw error;
        }
    }
    /**
     * Get teleform user statistics
     * @param teleformUserId - Teleform user ID
     * @returns Statistics including total count, AC details, and call status counts
     */
    async getTeleformUserStatistics(teleformUserId) {
        try {
            logger_1.logger.info('Getting teleform user statistics', { teleformUserId });
            const statistics = await this.repository.getTeleformUserStatistics(teleformUserId);
            logger_1.logger.info('Teleform user statistics retrieved successfully', {
                teleformUserId,
                total_assigned_count: statistics.total_assigned_count,
                ac_count: statistics.ac_detail.length
            });
            return statistics;
        }
        catch (error) {
            logger_1.logger.error('Error getting teleform user statistics:', { teleformUserId, error });
            throw error;
        }
    }
    /**
     * Get AC-wise interview audio and construct Sarv audio URLs with pagination
     */
    async getAcWiseAudio(acCode, date, dateFrom, dateTo, page = 1, limit = 100) {
        try {
            const offset = (page - 1) * limit;
            const [rows, total] = await Promise.all([
                this.repository.findAcWiseAudio(acCode, date, dateFrom, dateTo, limit, offset),
                this.repository.getAcWiseAudioCount(acCode, date, dateFrom, dateTo)
            ]);
            const { baseUrl, userId, token } = environment_1.externalApiConfig.sarvCtc;
            // Normalize base to Audio v1 path as per working example
            const trimmedBase = (baseUrl || '').replace(/\/$/, '');
            const normalizedBase = trimmedBase.includes('/Audio/v1')
                ? trimmedBase
                : trimmedBase.includes('/v2')
                    ? trimmedBase.replace(/\/v2$/, '/Audio/v1')
                    : `${trimmedBase}/Audio/v1`;
            const data = rows.map(r => {
                const data = JSON.stringify({ userId, token, file: r.file });
                const audio = `${normalizedBase}/recording?data=${data}`;
                return { id: r.id, ac_code: r.ac_code, ac_name: r.ac_name, audio, interview_date: r.interview_date };
            });
            const totalPages = Math.ceil(total / limit);
            const pagination = {
                page,
                limit,
                total,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
            };
            return { data, pagination };
        }
        catch (error) {
            logger_1.logger.error('Error building AC-wise audio URLs', { error, acCode, page, limit });
            throw error;
        }
    }
    /**
     * Get call details with pagination and audio URLs
     */
    async getCallDetails(teleformUserId, acCode, callReceived, duration, filter, date, dateFrom, dateTo, page = 1, limit = 100) {
        try {
            const offset = (page - 1) * limit;
            const [callDetails, total] = await Promise.all([
                this.repository.findCallDetails(teleformUserId, acCode, callReceived, duration, filter, date, dateFrom, dateTo, limit, offset),
                this.repository.getCallDetailsCount(teleformUserId, acCode, callReceived, duration, filter, date, dateFrom, dateTo)
            ]);
            const { baseUrl, userId, token } = environment_1.externalApiConfig.sarvCtc;
            const trimmedBase = (baseUrl || '').replace(/\/$/, '');
            const normalizedBase = trimmedBase.includes('/Audio/v1')
                ? trimmedBase
                : trimmedBase.includes('/v2')
                    ? trimmedBase.replace(/\/v2$/, '/Audio/v1')
                    : `${trimmedBase}/Audio/v1`;
            const data = callDetails.map(record => {
                let audio = null;
                if (record.audio_file) {
                    const audioData = JSON.stringify({ userId, token, file: record.audio_file });
                    audio = `${normalizedBase}/recording?data=${audioData}`;
                }
                return {
                    id: record.id,
                    caller_id: record.caller_id,
                    caller_name: record.caller_name,
                    phone: record.phone,
                    ac_code: record.ac_code,
                    call_time: record.call_time,
                    call_received: record.call_received,
                    ivr_duration: record.ivr_duration,
                    talk_duration: record.talk_duration,
                    audio
                };
            });
            const totalPages = Math.ceil(total / limit);
            const pagination = {
                page,
                limit,
                total,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
            };
            return { data, pagination };
        }
        catch (error) {
            logger_1.logger.error('Error getting call details', { error, teleformUserId, acCode, callReceived, page, limit });
            throw error;
        }
    }
}
exports.CatiSurveyCallingInterviewService = CatiSurveyCallingInterviewService;
