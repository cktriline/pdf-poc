"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InstanceService = void 0;
const instance_repository_1 = require("@/repositories/instance.repository");
const errors_1 = require("@/utils/errors");
const logger_1 = require("@/utils/logger");
class InstanceService {
    instanceRepository;
    constructor() {
        this.instanceRepository = new instance_repository_1.InstanceRepository();
    }
    /**
     * Get instance by server_id
     */
    async getInstanceByServerId(serverId) {
        logger_1.logger.debug('Instance Service: Getting instance by server_id', { serverId });
        try {
            // Validate server ID
            if (!serverId || serverId <= 0) {
                throw new errors_1.ValidationError('Invalid server ID provided');
            }
            const instance = await this.instanceRepository.getInstanceByServerId(serverId);
            if (!instance) {
                throw new errors_1.NotFoundError(`Instance with server_id ${serverId} not found`);
            }
            logger_1.logger.info('Instance Service: Instance retrieved successfully', {
                serverId,
                ac_code: instance.ac_code,
                form_name: instance.form_name
            });
            return {
                success: true,
                data: instance,
                message: 'Instance retrieved successfully'
            };
        }
        catch (error) {
            logger_1.logger.error('Instance Service: Error getting instance', { serverId, error });
            throw error;
        }
    }
}
exports.InstanceService = InstanceService;
