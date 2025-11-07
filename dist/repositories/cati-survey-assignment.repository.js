"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiSurveyAssignmentRepository = void 0;
const cati_1 = require("@/database/cati");
const logger_1 = require("@/utils/logger");
/**
 * Repository for CATI Survey Assignment operations
 */
class CatiSurveyAssignmentRepository {
    callerMasterDataTable = 'caller_master_data';
    surveyInterviewTable = 'cati_survey_calling_interview';
    surveyMasterTable = 'survey_master_ac';
    /**
     * Get available caller data for assignment
     */
    async getAvailableCallerData(acCode, limit = 20) {
        try {
            logger_1.logger.info('Fetching available caller data for assignment', { acCode, limit });
            // OPTIMIZED: Remove ORDER BY for faster query
            const query = `
        SELECT ac_code, phone, status
        FROM ${this.callerMasterDataTable}
        WHERE ac_code = ? AND status = 1
        LIMIT ?
      `;
            const results = await (0, cati_1.executeCatiQuery)(query, [acCode.toString(), limit]);
            logger_1.logger.info('Available caller data retrieved', {
                acCode,
                requested: limit,
                found: results.length
            });
            return results;
        }
        catch (error) {
            logger_1.logger.error('Error fetching available caller data:', { acCode, limit, error });
            throw error;
        }
    }
    /**
     * Get count of available caller data for AC
     */
    async getAvailableCallerDataCount(acCode) {
        try {
            logger_1.logger.info('Getting count of available caller data', { acCode });
            const query = `
        SELECT COUNT(*) as count
        FROM ${this.callerMasterDataTable}
        WHERE ac_code = ? AND status = 1
      `;
            const result = await (0, cati_1.executeCatiQueryOne)(query, [acCode.toString()]);
            const count = result?.count || 0;
            logger_1.logger.info('Available caller data count retrieved', { acCode, count });
            return count;
        }
        catch (error) {
            logger_1.logger.error('Error getting available caller data count:', { acCode, error });
            throw error;
        }
    }
    /**
     * Check if AC code exists in survey master
     */
    async checkAcCodeExists(acCode) {
        try {
            logger_1.logger.info('Checking if AC code exists in survey master', { acCode });
            const query = `
        SELECT 1
        FROM ${this.surveyMasterTable}
        WHERE ac_code = ?
        LIMIT 1
      `;
            const result = await (0, cati_1.executeCatiQueryOne)(query, [acCode]);
            const exists = !!result;
            logger_1.logger.info('AC code existence check completed', { acCode, exists });
            return exists;
        }
        catch (error) {
            logger_1.logger.error('Error checking AC code existence:', { acCode, error });
            throw error;
        }
    }
    /**
     * Assign caller data to telecaller (OPTIMIZED - Batch Operations)
     */
    async assignCallerDataToTelecaller(callerData, teleformUserId, acCode) {
        try {
            logger_1.logger.info('Assigning caller data to telecaller (BATCH MODE)', {
                teleformUserId,
                acCode,
                dataCount: callerData.length
            });
            if (callerData.length === 0) {
                return { assignedCount: 0, assignedPhones: [] };
            }
            const assignedPhones = callerData.map(c => c.phone);
            const timestamp = Math.floor(Date.now() / 1000);
            const generateDate = new Date().toISOString().slice(0, 19).replace('T', ' ');
            // BATCH INSERT - Much faster than individual inserts (using parameterized query)
            const valuePlaceholders = callerData.map(() => '(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').join(',');
            const insertParams = [];
            callerData.forEach(caller => {
                insertParams.push(teleformUserId, generateDate, 1, // calling_group
                0, // status (assigned but not called)
                acCode, caller.phone, 0, // call_attempt
                0, // call_received
                timestamp, // created_at
                teleformUserId, // created_by
                timestamp, // updated_at
                teleformUserId // updated_by
                );
            });
            const batchInsertQuery = `
        INSERT INTO ${this.surveyInterviewTable} (
          teleform_user_id, generate_date, calling_group,
          status, ac_code, phone, call_attempt, call_received,
          created_at, created_by, updated_at, updated_by
        ) VALUES ${valuePlaceholders}
      `;
            const insertResult = await (0, cati_1.executeCatiInsert)(batchInsertQuery, insertParams);
            const assignedCount = insertResult.affectedRows;
            // BATCH UPDATE - Update all assigned phones in one query
            if (assignedPhones.length > 0) {
                const phonesPlaceholder = assignedPhones.map(() => '?').join(',');
                const batchUpdateQuery = `
          UPDATE ${this.callerMasterDataTable}
          SET status = 0
          WHERE ac_code = ? AND phone IN (${phonesPlaceholder})
        `;
                await (0, cati_1.executeCatiQuery)(batchUpdateQuery, [acCode, ...assignedPhones]);
            }
            logger_1.logger.info('Caller data assignment completed (BATCH MODE)', {
                teleformUserId,
                acCode,
                totalRequested: callerData.length,
                assignedCount,
                phoneCount: assignedPhones.length
            });
            return { assignedCount, assignedPhones };
        }
        catch (error) {
            logger_1.logger.error('Error assigning caller data to telecaller (BATCH MODE):', {
                teleformUserId,
                acCode,
                dataCount: callerData.length,
                error
            });
            throw error;
        }
    }
    /**
     * Get assignment statistics
     */
    async getAssignmentStats(acCode, teleformUserId) {
        try {
            logger_1.logger.info('Getting assignment statistics', { acCode, teleformUserId });
            // Get total available records
            const totalAvailable = await this.getAvailableCallerDataCount(acCode);
            // Get records assigned to this telecaller for this AC
            const assignedQuery = `
        SELECT COUNT(*) as count
        FROM ${this.surveyInterviewTable}
        WHERE ac_code = ? AND teleform_user_id = ?
      `;
            const assignedResult = await (0, cati_1.executeCatiQueryOne)(assignedQuery, [acCode, teleformUserId]);
            const assignedInBatch = assignedResult?.count || 0;
            const stats = {
                total_available: totalAvailable,
                assigned_in_batch: assignedInBatch,
                remaining_available: totalAvailable,
                ac_code: acCode,
                teleform_user_id: teleformUserId
            };
            logger_1.logger.info('Assignment statistics retrieved', { acCode, teleformUserId, stats });
            return stats;
        }
        catch (error) {
            logger_1.logger.error('Error getting assignment statistics:', { acCode, teleformUserId, error });
            throw error;
        }
    }
    /**
     * Get telecaller assignment history
     */
    async getTelecallerAssignmentHistory(teleformUserId, limit = 50) {
        try {
            logger_1.logger.info('Getting telecaller assignment history', { teleformUserId, limit });
            const query = `
        SELECT 
          csi.id,
          csi.ac_code,
          csi.phone,
          csi.status,
          csi.generate_date,
          csi.created_at,
          sma.ac_name,
          sma.district_name
        FROM ${this.surveyInterviewTable} csi
        LEFT JOIN ${this.surveyMasterTable} sma ON csi.ac_code = sma.ac_code
        WHERE csi.teleform_user_id = ?
        ORDER BY csi.created_at DESC
        LIMIT ?
      `;
            const results = await (0, cati_1.executeCatiQuery)(query, [teleformUserId, limit]);
            logger_1.logger.info('Telecaller assignment history retrieved', {
                teleformUserId,
                limit,
                count: results.length
            });
            return results;
        }
        catch (error) {
            logger_1.logger.error('Error getting telecaller assignment history:', { teleformUserId, limit, error });
            throw error;
        }
    }
    /**
     * Unassign data from telecaller
     * Finds records with status=0, matching ac_code and teleform_user_id
     * Updates caller_master_data status back to 1 and deletes from cati_survey_calling_interview
     */
    async unassignDataFromTelecaller(request) {
        try {
            logger_1.logger.info('Unassigning data from telecaller', { request });
            // Step 1: Get phone numbers from cati_survey_calling_interview with status=0
            const selectQuery = `
        SELECT phone
        FROM ${this.surveyInterviewTable}
        WHERE status = 0
        AND ac_code = ?
        AND teleform_user_id = ?
      `;
            const assignedRecords = await (0, cati_1.executeCatiQuery)(selectQuery, [request.ac_code, request.teleform_user_id]);
            if (assignedRecords.length === 0) {
                logger_1.logger.info('No records found to unassign', { request });
                return {
                    unassigned_count: 0,
                    teleform_user_id: request.teleform_user_id,
                    ac_code: request.ac_code,
                    unassignment_date: new Date(),
                    unassigned_phones: [],
                    message: 'No records found to unassign with status=0'
                };
            }
            const phoneNumbers = assignedRecords.map(r => r.phone);
            logger_1.logger.info('Found records to unassign', {
                count: phoneNumbers.length,
                phones: phoneNumbers.slice(0, 5)
            });
            // Step 2: Update caller_master_data status back to 1 (available)
            // Note: The user said "update the caller_master_data.status=0" but based on the context,
            // this should be status=1 to make them available again. If you want status=0, let me know.
            const phonePlaceholders = phoneNumbers.map(() => '?').join(',');
            const updateQuery = `
        UPDATE ${this.callerMasterDataTable}
        SET status = 1
        WHERE phone IN (${phonePlaceholders})
        AND ac_code = ?
      `;
            const updateResult = await (0, cati_1.executeCatiUpdate)(updateQuery, [...phoneNumbers, request.ac_code.toString()]);
            logger_1.logger.info('Updated caller_master_data status', {
                affectedRows: updateResult.affectedRows
            });
            // Step 3: Delete records from cati_survey_calling_interview
            const deleteQuery = `
        DELETE FROM ${this.surveyInterviewTable}
        WHERE status = 0
        AND ac_code = ?
        AND teleform_user_id = ?
      `;
            const deleteResult = await (0, cati_1.executeCatiDelete)(deleteQuery, [request.ac_code, request.teleform_user_id]);
            logger_1.logger.info('Deleted records from cati_survey_calling_interview', {
                affectedRows: deleteResult.affectedRows
            });
            const response = {
                unassigned_count: deleteResult.affectedRows,
                teleform_user_id: request.teleform_user_id,
                ac_code: request.ac_code,
                unassignment_date: new Date(),
                unassigned_phones: phoneNumbers,
                message: `Successfully unassigned ${deleteResult.affectedRows} records from telecaller ${request.teleform_user_id} for AC ${request.ac_code}`
            };
            logger_1.logger.info('Data unassigned successfully', response);
            return response;
        }
        catch (error) {
            logger_1.logger.error('Error unassigning data from telecaller:', { request, error });
            throw error;
        }
    }
}
exports.CatiSurveyAssignmentRepository = CatiSurveyAssignmentRepository;
