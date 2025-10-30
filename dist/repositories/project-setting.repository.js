"use strict";
/**
 * Project Setting Repository
 * Database operations for Project Setting API
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectSettingRepository = void 0;
const analytics_1 = require("../database/analytics");
const logger_1 = require("../utils/logger");
class ProjectSettingRepository {
    /**
     * Get current project settings from survey_setting table
     */
    async getProjectSetting() {
        try {
            const query = `
        SELECT 
          id,
          form_id,
          project_name,
          pm_ids,
          audio_qc_form_id,
          audio_re_qc_form_id,
          voice_broadcast_announcement_id,
          instance_loi,
          instance_audio1,
          instance_audio2,
          instance_audio3,
          quality_check_type,
          total_sample,
          ac_sample,
          pollingstation_sample,
          enumerator_sample,
          female_quota,
          ps_cricle_radius,
          survey_start_date,
          survey_end_date,
          qc_theme,
          client_theme,
          pmt_theme,
          quality_theme
        FROM survey_setting 
        WHERE id = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsQueryOne)(query, []);
            return result;
        }
        catch (error) {
            logger_1.logger.error('Error fetching project settings:', { error });
            throw error;
        }
    }
    /**
     * Update project settings in survey_setting table
     */
    async updateProjectSetting(settings) {
        try {
            const { form_id, project_name, pm_ids, audio_qc_form_id, audio_re_qc_form_id, voice_broadcast_announcement_id } = settings;
            // Update query for survey_setting table
            const updateQuery = `
        UPDATE survey_setting 
        SET 
          form_id = ?,
          project_name = ?,
          pm_ids = ?,
          audio_qc_form_id = ?,
          audio_re_qc_form_id = ?,
          voice_broadcast_announcement_id = ?
        WHERE id = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsUpdate)(updateQuery, [
                form_id,
                project_name,
                pm_ids,
                audio_qc_form_id,
                audio_re_qc_form_id,
                voice_broadcast_announcement_id
            ]);
            // Check if the update was successful
            const affectedRows = result.affectedRows;
            if (affectedRows === 0) {
                // If no rows were affected, try to insert a new record
                const insertQuery = `
          INSERT INTO survey_setting (
            form_id,
            project_name,
            pm_ids,
            audio_qc_form_id,
            audio_re_qc_form_id,
            voice_broadcast_announcement_id
          ) VALUES (?, ?, ?, ?, ?, ?)
        `;
                const insertResult = await (0, analytics_1.executeAnalyticsUpdate)(insertQuery, [
                    form_id,
                    project_name,
                    pm_ids,
                    audio_qc_form_id,
                    audio_re_qc_form_id,
                    voice_broadcast_announcement_id
                ]);
                if (insertResult.affectedRows === 0) {
                    throw new Error('Failed to update or insert project settings');
                }
            }
            logger_1.logger.info('Project settings updated successfully', { settings });
            return true;
        }
        catch (error) {
            logger_1.logger.error('Error updating project settings:', { error, settings });
            throw error;
        }
    }
    /**
     * Update project setting instance fields in survey_setting table
     */
    async updateProjectSettingInstance(settings) {
        try {
            const { instance_loi, instance_audio1, instance_audio2, instance_audio3, quality_check_type } = settings;
            // Update query for instance fields in survey_setting table
            const updateQuery = `
        UPDATE survey_setting 
        SET 
          instance_loi = ?,
          instance_audio1 = ?,
          instance_audio2 = ?,
          instance_audio3 = ?,
          quality_check_type = ?
        WHERE id = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsUpdate)(updateQuery, [
                instance_loi,
                instance_audio1,
                instance_audio2,
                instance_audio3,
                quality_check_type
            ]);
            // Check if the update was successful
            const affectedRows = result.affectedRows;
            if (affectedRows === 0) {
                // If no rows were affected, try to insert a new record
                const insertQuery = `
          INSERT INTO survey_setting (
            instance_loi,
            instance_audio1,
            instance_audio2,
            instance_audio3,
            quality_check_type
          ) VALUES (?, ?, ?, ?, ?)
        `;
                const insertResult = await (0, analytics_1.executeAnalyticsUpdate)(insertQuery, [
                    instance_loi,
                    instance_audio1,
                    instance_audio2,
                    instance_audio3,
                    quality_check_type
                ]);
                if (insertResult.affectedRows === 0) {
                    throw new Error('Failed to update or insert project setting instance');
                }
            }
            logger_1.logger.info('Project setting instance updated successfully', { settings });
            return true;
        }
        catch (error) {
            logger_1.logger.error('Error updating project setting instance:', { error, settings });
            throw error;
        }
    }
    /**
     * Update project setting sample fields
     */
    async updateProjectSettingSample(settings) {
        try {
            const { total_sample, ac_sample, pollingstation_sample, enumerator_sample, female_quota, ps_cricle_radius } = settings;
            const updateQuery = `
        UPDATE survey_setting 
        SET 
          total_sample = ?,
          ac_sample = ?,
          pollingstation_sample = ?,
          enumerator_sample = ?,
          female_quota = ?,
          ps_cricle_radius = ?
        WHERE id = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsUpdate)(updateQuery, [
                total_sample,
                ac_sample,
                pollingstation_sample,
                enumerator_sample,
                female_quota,
                ps_cricle_radius
            ]);
            const affectedRows = result.affectedRows;
            if (affectedRows === 0) {
                const insertQuery = `
          INSERT INTO survey_setting (
            total_sample,
            ac_sample,
            pollingstation_sample,
            enumerator_sample,
            female_quota,
            ps_cricle_radius
          ) VALUES (?, ?, ?, ?, ?, ?)
        `;
                const insertResult = await (0, analytics_1.executeAnalyticsUpdate)(insertQuery, [
                    total_sample,
                    ac_sample,
                    pollingstation_sample,
                    enumerator_sample,
                    female_quota,
                    ps_cricle_radius
                ]);
                if (insertResult.affectedRows === 0) {
                    throw new Error('Failed to update or insert project setting sample');
                }
            }
            logger_1.logger.info('Project setting sample updated successfully', { settings });
            return true;
        }
        catch (error) {
            logger_1.logger.error('Error updating project setting sample:', { error, settings });
            throw error;
        }
    }
    /**
     * Update project setting dates fields
     */
    async updateProjectSettingDates(settings) {
        try {
            const { survey_start_date, survey_end_date } = settings;
            // Build dynamic update query based on provided fields
            const updateFields = [];
            const updateValues = [];
            if (survey_start_date !== undefined) {
                updateFields.push('survey_start_date = ?');
                updateValues.push(survey_start_date);
            }
            if (survey_end_date !== undefined) {
                updateFields.push('survey_end_date = ?');
                updateValues.push(survey_end_date);
            }
            if (updateFields.length === 0) {
                logger_1.logger.warn('No date fields provided for update');
                return true;
            }
            const updateQuery = `
        UPDATE survey_setting 
        SET ${updateFields.join(', ')}
        WHERE id = 1
      `;
            const result = await (0, analytics_1.executeAnalyticsUpdate)(updateQuery, updateValues);
            const affectedRows = result.affectedRows;
            if (affectedRows === 0) {
                // If no existing record, create one with only the provided fields
                const insertFields = [];
                const insertValues = [];
                const insertPlaceholders = [];
                if (survey_start_date !== undefined) {
                    insertFields.push('survey_start_date');
                    insertValues.push(survey_start_date);
                    insertPlaceholders.push('?');
                }
                if (survey_end_date !== undefined) {
                    insertFields.push('survey_end_date');
                    insertValues.push(survey_end_date);
                    insertPlaceholders.push('?');
                }
                if (insertFields.length > 0) {
                    const insertQuery = `
            INSERT INTO survey_setting (
              ${insertFields.join(', ')}
            ) VALUES (${insertPlaceholders.join(', ')})
          `;
                    const insertResult = await (0, analytics_1.executeAnalyticsUpdate)(insertQuery, insertValues);
                    if (insertResult.affectedRows === 0) {
                        throw new Error('Failed to update or insert project setting dates');
                    }
                }
            }
            logger_1.logger.info('Project setting dates updated successfully', { settings });
            return true;
        }
        catch (error) {
            logger_1.logger.error('Error updating project setting dates:', { error, settings });
            throw error;
        }
    }
}
exports.ProjectSettingRepository = ProjectSettingRepository;
