"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewLogService = void 0;
const interview_log_repository_1 = require("@/repositories/interview-log.repository");
/**
 * Interview Log Service
 * Business logic for interview log operations
 */
class InterviewLogService {
    repository;
    constructor() {
        this.repository = new interview_log_repository_1.InterviewLogRepository();
    }
    /**
     * Get interview logs with filtering and pagination
     */
    async getInterviewLogs(params, agencyFilter) {
        try {
            const result = await this.repository.getInterviewLogs(params, agencyFilter);
            // Add message based on results
            if (result.interviews.length === 0) {
                result.message = 'No interviews found matching the specified criteria';
            }
            return result;
        }
        catch (error) {
            throw new Error(`Failed to retrieve interview logs: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Get audio data for specific server_id
     */
    async getAudioData(serverId, audioParam) {
        try {
            if (!serverId || serverId <= 0) {
                throw new Error('Invalid server_id provided');
            }
            const result = await this.repository.getAudioData(serverId, audioParam);
            return result;
        }
        catch (error) {
            throw new Error(`Failed to retrieve audio data: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Validate query parameters and apply defaults
     */
    validateAndNormalizeParams(params) {
        const normalized = { ...params };
        return normalized;
    }
}
exports.InterviewLogService = InterviewLogService;
