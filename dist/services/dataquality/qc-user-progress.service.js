"use strict";
/**
 * QC User Progress Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for QC User Progress functionality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.QCUserProgressService = void 0;
const qc_user_progress_repository_1 = require("../../repositories/dataquality/qc-user-progress.repository");
const logger_1 = require("../../utils/logger");
class QCUserProgressService {
    qcUserProgressRepository;
    constructor() {
        this.qcUserProgressRepository = new qc_user_progress_repository_1.QCUserProgressRepository();
    }
    async getQCUserProgress(filters) {
        try {
            logger_1.logger.info('QCUserProgressService: Getting QC user progress information', {
                filters: {
                    report_type: filters.report_type,
                    qc_id: filters.qc_id,
                    telecaller_status: filters.telecaller_status
                }
            });
            const result = await this.qcUserProgressRepository.getQCUserProgress(filters);
            logger_1.logger.info('QCUserProgressService: Successfully retrieved QC user progress data', {
                report_type: result.report_type,
                total_records: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getQCUserProgress:', error);
            throw error;
        }
    }
}
exports.QCUserProgressService = QCUserProgressService;
