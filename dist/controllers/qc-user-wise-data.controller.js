"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QcUserWiseDataController = void 0;
const qc_user_wise_data_service_1 = require("@/services/qc-user-wise-data.service");
const response_1 = require("@/utils/response");
const logger_1 = require("@/utils/logger");
class QcUserWiseDataController {
    qcUserWiseDataService;
    constructor() {
        this.qcUserWiseDataService = new qc_user_wise_data_service_1.QcUserWiseDataService();
    }
    /**
     * Get QC user wise data
     */
    getQcUserWiseData = async (req, res) => {
        try {
            const filters = {
                qc_code: req.query.qc_code ? parseInt(req.query.qc_code, 10) : undefined,
                ac_id: req.query.ac_id ? parseInt(req.query.ac_id, 10) : undefined,
                qc_user_status: req.query.qc_user_status ? parseInt(req.query.qc_user_status, 10) : undefined,
                date_from: req.query.date_from,
                date_to: req.query.date_to,
                audio_qc_assigned_date_from: req.query.audio_qc_assigned_date_from,
                audio_qc_assigned_date_to: req.query.audio_qc_assigned_date_to,
                audio_qc_complete_date_from: req.query.audio_qc_complete_date_from,
                audio_qc_complete_date_to: req.query.audio_qc_complete_date_to
            };
            logger_1.logger.info('QC User Wise Data Controller: Fetching QC user wise data', { filters });
            const data = await this.qcUserWiseDataService.getQcUserWiseData(filters);
            logger_1.logger.info('QC User Wise Data Controller: Data retrieved successfully', {
                total_qc_users: data.length,
                filters
            });
            response_1.ResponseHelper.success(res, data, 'QC user wise data retrieved successfully');
        }
        catch (error) {
            logger_1.logger.error('QC User Wise Data Controller: Error fetching data', {
                error,
                query: req.query
            });
            response_1.ResponseHelper.error(res, error);
        }
    };
}
exports.QcUserWiseDataController = QcUserWiseDataController;
