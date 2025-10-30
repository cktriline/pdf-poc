"use strict";
/**
 * Agency Filter Service
 * Handles agency-based data filtering for role_id = 3 users
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgencyFilterService = void 0;
const logger_1 = require("../utils/logger");
const agency_selection_controller_1 = require("../controllers/agency-selection.controller");
class AgencyFilterService {
    /**
     * Get agency filter condition for SQL queries
     * For role_id = 3 users, returns agency filter condition
     * For other users, returns no filter (all data)
     */
    async getAgencyFilterCondition(roleId, selectedAgencyId) {
        try {
            // Only apply agency filtering for role_id = 3
            if (roleId !== 3) {
                return null;
            }
            // If no agency is selected, return no filter (show all data)
            if (!selectedAgencyId || selectedAgencyId === 0) {
                return null;
            }
            // Return agency filter condition
            return {
                condition: 'AND i.agency_id = ?',
                params: [selectedAgencyId]
            };
        }
        catch (error) {
            logger_1.logger.error('AgencyFilterService: Error getting agency filter condition', { error, roleId, selectedAgencyId });
            return null;
        }
    }
    /**
     * Get agency filter condition for queries without interview table alias
     */
    async getAgencyFilterConditionNoAlias(roleId, selectedAgencyId) {
        try {
            // Only apply agency filtering for role_id = 3
            if (roleId !== 3) {
                return null;
            }
            // If no agency is selected, return no filter (show all data)
            if (!selectedAgencyId || selectedAgencyId === 0) {
                return null;
            }
            // Return agency filter condition without alias
            return {
                condition: 'AND agency_id = ?',
                params: [selectedAgencyId]
            };
        }
        catch (error) {
            logger_1.logger.error('AgencyFilterService: Error getting agency filter condition (no alias)', { error, roleId, selectedAgencyId });
            return null;
        }
    }
    /**
     * Get selected agency ID from agency selection controller
     */
    async getSelectedAgencyId(userId) {
        try {
            if (!userId) {
                return null;
            }
            const selectedAgencyId = (0, agency_selection_controller_1.getSelectedAgencyId)(userId);
            logger_1.logger.info('AgencyFilterService: Retrieved selected agency ID', { userId, selectedAgencyId });
            return selectedAgencyId;
        }
        catch (error) {
            logger_1.logger.error('AgencyFilterService: Error getting selected agency ID', { error, userId });
            return null;
        }
    }
}
exports.AgencyFilterService = AgencyFilterService;
