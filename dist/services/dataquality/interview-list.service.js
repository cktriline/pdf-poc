"use strict";
/**
 * Interview List Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for Interview List functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewListService = void 0;
const interview_list_repository_1 = require("../../repositories/dataquality/interview-list.repository");
const logger_1 = require("../../utils/logger");
class InterviewListService {
    interviewListRepository;
    constructor() {
        this.interviewListRepository = new interview_list_repository_1.InterviewListRepository();
    }
    async getInterviewList(filters) {
        try {
            logger_1.logger.info('InterviewListService: Getting interview list information', {
                filters: {
                    server_id: filters.server_id,
                    interview_date: filters.interview_date,
                    ac_code: filters.ac_code,
                    interviewer_id: filters.interviewer_id,
                    qc_id: filters.qc_id,
                    audio_qc_status: filters.audio_qc_status,
                    // qc_scenario_color: filters.qc_scenario_color // Column doesn't exist in MySQL
                }
            });
            const result = await this.interviewListRepository.getInterviewList(filters);
            logger_1.logger.info('InterviewListService: Successfully retrieved interview list data', {
                totalCount: result.pagination.totalCount,
                returnedCount: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getInterviewList:', error);
            throw error;
        }
    }
}
exports.InterviewListService = InterviewListService;
