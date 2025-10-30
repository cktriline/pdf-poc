"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignedAcReportRepository = void 0;
const analytics_1 = require("../../database/analytics");
const base_repository_1 = require("../base.repository");
class AssignedAcReportRepository extends base_repository_1.BaseRepository {
    async getAssignedAcReport(filters) {
        try {
            // As per MD file: Get all active QC users from agency with their AC and interviewer assignments
            // No pagination as per MD file: $dataProvider->pagination = false
            // Main Query for QC Users with Agency and Status Filters (as per MD file)
            const qcUsersQuery = `
        SELECT 
          qc_id,
          name,
          mobile_number,
          audio,
          tele,
          gps,
          clientaudiocheck,
          status,
          agency_id
        FROM qc_user 
        WHERE status = 1 
        ORDER BY qc_id ASC
      `;
            const qcUsers = await (0, analytics_1.executeAnalyticsQuery)(qcUsersQuery, []);
            // Process each QC user to get their assignments
            const records = await Promise.all(qcUsers.map(async (qcUser) => {
                // Get AC and interviewer assignments for each QC user (as per MD file)
                const assignmentsQuery = `
            SELECT 
              qcai.ac_code,
              ma.ac_name,
              qcai.interviewer_id
            FROM qc_user_ac_interviewer qcai
            LEFT JOIN master_ac ma ON qcai.ac_code = ma.ac_code
            WHERE qcai.qc_user_id = ? 
              AND qcai.status = 1
            ORDER BY qcai.ac_code, qcai.interviewer_id
          `;
                const assignments = await (0, analytics_1.executeAnalyticsQuery)(assignmentsQuery, [qcUser.qc_id]);
                const acAssignments = assignments.map((assignment) => ({
                    ac_code: assignment.ac_code,
                    ac_name: assignment.ac_name || 'Unknown AC',
                    interviewer_id: assignment.interviewer_id
                }));
                return {
                    qc_id: qcUser.qc_id,
                    qc_user_name: qcUser.name,
                    mobile_number: qcUser.mobile_number,
                    audio: qcUser.audio,
                    tele: qcUser.tele,
                    gps: qcUser.gps,
                    clientaudiocheck: qcUser.clientaudiocheck,
                    status: qcUser.status,
                    agency_id: qcUser.agency_id,
                    assignments: acAssignments
                };
            }));
            return {
                data: records
            };
        }
        catch (error) {
            this.logError('getAssignedAcReport', error);
            throw error;
        }
    }
}
exports.AssignedAcReportRepository = AssignedAcReportRepository;
