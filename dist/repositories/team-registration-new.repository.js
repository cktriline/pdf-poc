"use strict";
/**
 * Team Registration New Repository
 * Database operations for creating new team registrations
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRegistrationNewRepository = void 0;
const analytics_1 = require("../database/analytics");
const mysql_1 = require("../database/mysql");
const logger_1 = require("../utils/logger");
const bcrypt_1 = __importDefault(require("bcrypt"));
class TeamRegistrationNewRepository {
    /**
     * Create new team registration
     * Creates both agency record (analytics DB) and user record (main DB)
     */
    async createNewRegistration(registration) {
        try {
            const { agency_name, qc_agency_id, show_second_level_column, status, qa_id, unique_id, first_name, last_name, email, password } = registration;
            // Hash the password
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            // First, create user in main database
            const userInsertQuery = `
        INSERT INTO user (
          unique_id,
          first_name,
          last_name,
          email,
          password,
          role_id,
          is_active,
          portal_slug,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `;
            const userResult = await (0, mysql_1.executeInsert)(userInsertQuery, [
                unique_id,
                first_name,
                last_name,
                email,
                hashedPassword,
                5, // Hardcoded role_id for team members
                true, // is_active
                unique_id, // portal_slug (using unique_id as portal_slug)
            ]);
            const userId = userResult.insertId;
            // Then, create agency in analytics database
            const agencyInsertQuery = `
        INSERT INTO agency (
          agency_name,
          user_id,
          username,
          status,
          qc_agency_id,
          qa_id,
          show_second_level_column
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
            const agencyResult = await (0, analytics_1.executeAnalyticsInsert)(agencyInsertQuery, [
                agency_name,
                userId,
                unique_id, // username
                status,
                qc_agency_id,
                qa_id,
                show_second_level_column
            ]);
            const agencyId = agencyResult.insertId;
            logger_1.logger.info('New team registration created successfully', {
                agencyId,
                userId,
                agency_name,
                unique_id
            });
            return { agencyId, userId };
        }
        catch (error) {
            logger_1.logger.error('Error creating new team registration:', { error, registration });
            throw error;
        }
    }
    /**
     * Get QC agencies for dropdown
     */
    async getQCAgencies() {
        try {
            const query = `
        SELECT 
          id,
          agency_name,
          username
        FROM qc_agency 
        WHERE status = 1
        ORDER BY agency_name
      `;
            const result = await (0, analytics_1.executeAnalyticsQuery)(query, []);
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error fetching QC agencies:', { error });
            throw error;
        }
    }
    /**
     * Get team registration by agency ID
     */
    async getTeamRegistrationById(agencyId) {
        try {
            // First, get agency data from analytics database
            const agencyQuery = `
        SELECT 
          agency_name,
          qc_agency_id,
          show_second_level_column,
          status,
          qa_id,
          user_id
        FROM agency
        WHERE id = ?
      `;
            const agencyResult = await (0, analytics_1.executeAnalyticsQuery)(agencyQuery, [agencyId]);
            if (agencyResult.length === 0) {
                return null;
            }
            const agency = agencyResult[0];
            // Then, get user data from main database
            const userQuery = `
        SELECT 
          unique_id,
          first_name,
          last_name,
          email
        FROM user
        WHERE id = ?
      `;
            const userResult = await (0, mysql_1.executeQuery)(userQuery, [agency.user_id]);
            if (userResult.length === 0) {
                return null;
            }
            const user = userResult[0];
            // Combine the results
            return {
                agency_name: agency.agency_name,
                qc_agency_id: agency.qc_agency_id,
                show_second_level_column: agency.show_second_level_column,
                status: agency.status,
                qa_id: agency.qa_id,
                unique_id: user.unique_id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                password: "" // Return blank password for security
            };
        }
        catch (error) {
            logger_1.logger.error('Error fetching team registration by ID:', { error, agencyId });
            throw error;
        }
    }
    /**
     * Update team registration
     */
    async updateTeamRegistration(agencyId, registration) {
        try {
            const { agency_name, qc_agency_id, show_second_level_column, status, qa_id, unique_id, first_name, last_name, email, password } = registration;
            // First, get the user_id from agency table
            const agencyQuery = `
        SELECT user_id FROM agency WHERE id = ?
      `;
            const agencyResult = await (0, analytics_1.executeAnalyticsQuery)(agencyQuery, [agencyId]);
            if (agencyResult.length === 0) {
                throw new Error('Agency not found');
            }
            const userId = agencyResult[0].user_id;
            // Update user in main database
            let userUpdateQuery;
            let userParams;
            if (password) {
                // If password is provided, hash it and include in update
                const hashedPassword = await bcrypt_1.default.hash(password, 10);
                userUpdateQuery = `
          UPDATE user SET
            unique_id = ?,
            first_name = ?,
            last_name = ?,
            email = ?,
            password = ?,
            portal_slug = ?
          WHERE id = ?
        `;
                userParams = [
                    unique_id,
                    first_name,
                    last_name,
                    email,
                    hashedPassword,
                    unique_id, // portal_slug
                    userId
                ];
            }
            else {
                // Update without password
                userUpdateQuery = `
          UPDATE user SET
            unique_id = ?,
            first_name = ?,
            last_name = ?,
            email = ?,
            portal_slug = ?
          WHERE id = ?
        `;
                userParams = [
                    unique_id,
                    first_name,
                    last_name,
                    email,
                    unique_id, // portal_slug
                    userId
                ];
            }
            await (0, mysql_1.executeUpdate)(userUpdateQuery, userParams);
            // Update agency in analytics database
            const agencyUpdateQuery = `
        UPDATE agency SET
          agency_name = ?,
          qc_agency_id = ?,
          show_second_level_column = ?,
          status = ?,
          qa_id = ?,
          username = ?
        WHERE id = ?
      `;
            await (0, analytics_1.executeAnalyticsUpdate)(agencyUpdateQuery, [
                agency_name,
                qc_agency_id,
                show_second_level_column,
                status,
                qa_id,
                unique_id, // username
                agencyId
            ]);
            logger_1.logger.info('Team registration updated successfully', {
                agencyId,
                userId,
                agency_name,
                unique_id
            });
            return {
                agencyId,
                userId,
                agency_name,
                unique_id,
                message: 'Team registration updated successfully'
            };
        }
        catch (error) {
            logger_1.logger.error('Error updating team registration:', { error, agencyId, registration });
            throw error;
        }
    }
    /**
     * Toggle Re-QC status for agency
     */
    async toggleReQCStatus(agencyId, dataSendForReQC) {
        try {
            // First, check if agency exists
            const agencyCheckQuery = `
        SELECT id, agency_name FROM agency WHERE id = ?
      `;
            const agencyResult = await (0, analytics_1.executeAnalyticsQuery)(agencyCheckQuery, [agencyId]);
            if (agencyResult.length === 0) {
                throw new Error('Agency not found');
            }
            const agencyName = agencyResult[0].agency_name;
            // Update Re-QC status
            const updateQuery = `
        UPDATE agency SET
          data_send_for_reqc = ?
        WHERE id = ?
      `;
            await (0, analytics_1.executeAnalyticsUpdate)(updateQuery, [dataSendForReQC, agencyId]);
            const statusText = dataSendForReQC === 1 ? 'enabled' : 'disabled';
            const message = `Re-QC status ${statusText} for agency: ${agencyName}`;
            logger_1.logger.info('Re-QC status updated successfully', {
                agencyId,
                dataSendForReQC,
                agencyName,
                statusText
            });
            return {
                agencyId,
                data_send_for_reqc: dataSendForReQC,
                message
            };
        }
        catch (error) {
            logger_1.logger.error('Error toggling Re-QC status:', { error, agencyId, dataSendForReQC });
            throw error;
        }
    }
}
exports.TeamRegistrationNewRepository = TeamRegistrationNewRepository;
