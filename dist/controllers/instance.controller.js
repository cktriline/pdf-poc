"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InstanceController = void 0;
const instance_service_1 = require("@/services/instance.service");
const response_1 = require("@/utils/response");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class InstanceController {
    instanceService;
    constructor() {
        this.instanceService = new instance_service_1.InstanceService();
    }
    /**
     * Get instance by server_id
     */
    getInstanceByServerId = async (req, res) => {
        try {
            const { server_id } = req.params;
            const parsedServerId = parseInt(server_id, 10);
            if (isNaN(parsedServerId) || parsedServerId <= 0) {
                return response_1.ResponseHelper.badRequest(res, 'Invalid server ID provided');
            }
            logger_1.logger.info('Instance Controller: Fetching instance', {
                server_id: parsedServerId
            });
            const result = await this.instanceService.getInstanceByServerId(parsedServerId);
            logger_1.logger.info('Instance Controller: Instance retrieved successfully', {
                server_id: parsedServerId,
                ac_code: result.data?.ac_code,
                form_name: result.data?.form_name
            });
            response_1.ResponseHelper.success(res, result.data, result.message);
        }
        catch (error) {
            logger_1.logger.error('Instance Controller: Error fetching instance', {
                error,
                server_id: req.params.server_id
            });
            if (error instanceof errors_1.ValidationError) {
                return response_1.ResponseHelper.badRequest(res, error.message);
            }
            if (error instanceof errors_1.NotFoundError) {
                return response_1.ResponseHelper.notFound(res, error.message);
            }
            response_1.ResponseHelper.error(res, error);
        }
    };
}
exports.InstanceController = InstanceController;
