"use strict";
/**
 * Interview Date Wise Report Repository
 * PRIMARY USED IN PMT DASHBOARD - Data access layer for Interview Date Wise Report functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewDateWiseRepository = void 0;
const analytics_1 = require("../../database/analytics");
const base_repository_1 = require("../../repositories/base.repository");
const logger_1 = require("../../utils/logger");
class InterviewDateWiseRepository extends base_repository_1.BaseRepository {
    async getInterviewDateWiseReport(filters) {
        try {
            // As per MD file: No parameters needed, returns all interview dates with their comprehensive statistics
            // Pagination: 20 records per page as per MD file
            const pageSize = 20;
            const page = 1; // Default to first page
            const offset = (page - 1) * pageSize;
            // Base Query for Distinct Interview Dates (as per MD file)
            const distinctDatesQuery = `
        SELECT DISTINCT interview_date 
        FROM interview 
        WHERE 1=1
        ORDER BY interview_date DESC
        LIMIT ${pageSize} OFFSET ${offset}
      `;
            const distinctDates = await (0, analytics_1.executeAnalyticsQuery)(distinctDatesQuery, []);
            if (distinctDates.length === 0) {
                // No interview dates found, return empty result
                return {
                    data: [],
                    pagination: {
                        page: 1,
                        pageSize: 20,
                        totalCount: 0,
                        pageCount: 0
                    }
                };
            }
            // Get total count for pagination
            const totalCountQuery = `
        SELECT COUNT(DISTINCT interview_date) as total_count
        FROM interview 
        WHERE 1=1
      `;
            const totalCountResult = await (0, analytics_1.executeAnalyticsQueryOne)(totalCountQuery, []);
            const totalCount = totalCountResult?.total_count || 0;
            // For each interview date, calculate comprehensive statistics (as per MD file logic)
            const interviewDateWiseRecords = [];
            for (const dateRow of distinctDates) {
                const interview_date = dateRow.interview_date;
                // 1. Total Interview Count Query (as per MD file)
                const totalInterviewQuery = `
          SELECT COUNT(server_id) as total_interview
          FROM interview 
          WHERE interview_date = ?
        `;
                // 2. Valid Interview Count Query (as per MD file)
                const validInterviewQuery = `
          SELECT COUNT(server_id) as valid_interview
          FROM interview 
          WHERE interview_date = ? 
            AND status = 10
        `;
                // 3. Rejected Interview Count Query (as per MD file)
                const rejectInterviewQuery = `
          SELECT COUNT(server_id) as reject_interview
          FROM interview 
          WHERE interview_date = ? 
            AND status = 20
        `;
                // 4. QC Assigned Count Query (as per MD file)
                const qcAssignedQuery = `
          SELECT COUNT(server_id) as qc_assigned
          FROM interview 
          WHERE interview_date = ? 
            AND (tele_qc = 2 OR audio_qc = 2 OR tele_qc = 1 OR audio_qc = 1)
        `;
                // 5. QC Pending Count Query (as per MD file)
                const qcPendingQuery = `
          SELECT COUNT(server_id) as qc_pending
          FROM interview 
          WHERE status = 40 
            AND interview_date = ?
        `;
                // 6. QC Completed Count Query (as per MD file)
                const qcCompletedQuery = `
          SELECT COUNT(server_id) as qc_completed
          FROM interview 
          WHERE interview_date = ? 
            AND (tele_qc = 2 OR audio_qc = 2)
        `;
                // Execute all queries for this date
                const [totalResult, validResult, rejectResult, qcAssignedResult, qcPendingResult, qcCompletedResult] = await Promise.all([
                    (0, analytics_1.executeAnalyticsQueryOne)(totalInterviewQuery, [interview_date]),
                    (0, analytics_1.executeAnalyticsQueryOne)(validInterviewQuery, [interview_date]),
                    (0, analytics_1.executeAnalyticsQueryOne)(rejectInterviewQuery, [interview_date]),
                    (0, analytics_1.executeAnalyticsQueryOne)(qcAssignedQuery, [interview_date]),
                    (0, analytics_1.executeAnalyticsQueryOne)(qcPendingQuery, [interview_date]),
                    (0, analytics_1.executeAnalyticsQueryOne)(qcCompletedQuery, [interview_date])
                ]);
                interviewDateWiseRecords.push({
                    interview_date: interview_date,
                    total_interview: totalResult?.total_interview || 0,
                    valid_interview: validResult?.valid_interview || 0,
                    reject_interview: rejectResult?.reject_interview || 0,
                    qc_assigned: qcAssignedResult?.qc_assigned || 0,
                    qc_pending: qcPendingResult?.qc_pending || 0,
                    qc_completed: qcCompletedResult?.qc_completed || 0
                });
            }
            // Calculate pagination (as per MD file: 20 records per page)
            const pageCount = Math.ceil(totalCount / pageSize);
            const pagination = {
                page,
                pageSize,
                totalCount,
                pageCount
            };
            logger_1.logger.info('InterviewDateWiseRepository: Successfully retrieved interview date wise report', {
                totalCount,
                returnedCount: interviewDateWiseRecords.length,
                pagination
            });
            return {
                data: interviewDateWiseRecords,
                pagination
            };
        }
        catch (error) {
            this.logError('getInterviewDateWiseReport', error);
            throw error;
        }
    }
}
exports.InterviewDateWiseRepository = InterviewDateWiseRepository;
