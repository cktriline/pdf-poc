"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatiSurveyAssignmentRepository = void 0;
const cati_1 = require("../database/cati");
const logger_1 = require("../utils/logger");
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
}
exports.CatiSurveyAssignmentRepository = CatiSurveyAssignmentRepository;
