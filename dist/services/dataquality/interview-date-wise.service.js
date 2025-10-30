"use strict";
/**
 * Interview Date Wise Report Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for Interview Date Wise Report functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewDateWiseService = void 0;
const interview_date_wise_repository_1 = require("../../repositories/dataquality/interview-date-wise.repository");
const logger_1 = require("../../utils/logger");
class InterviewDateWiseService {
    interviewDateWiseRepository;
    constructor() {
        this.interviewDateWiseRepository = new interview_date_wise_repository_1.InterviewDateWiseRepository();
    }
    async getInterviewDateWiseReport(filters) {
        try {
            logger_1.logger.info('InterviewDateWiseService: Getting interview date wise report information', {
                filters: {
                // No filters needed as per MD file - endpoint returns all interview dates with comprehensive statistics
                }
            });
            const result = await this.interviewDateWiseRepository.getInterviewDateWiseReport(filters);
            logger_1.logger.info('InterviewDateWiseService: Successfully retrieved interview date wise report', {
                totalCount: result.pagination.totalCount,
                returnedCount: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getInterviewDateWiseReport:', error);
            throw error;
        }
    }
}
exports.InterviewDateWiseService = InterviewDateWiseService;
