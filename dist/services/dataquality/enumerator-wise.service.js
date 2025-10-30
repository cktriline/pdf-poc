"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnumeratorWiseService = void 0;
const enumerator_wise_repository_1 = require("../../repositories/dataquality/enumerator-wise.repository");
const logger_1 = require("../../utils/logger");
class EnumeratorWiseService {
    enumeratorWiseRepository;
    constructor() {
        this.enumeratorWiseRepository = new enumerator_wise_repository_1.EnumeratorWiseRepository();
    }
    async getEnumeratorWiseReport(filters) {
        try {
            logger_1.logger.info('EnumeratorWiseService: Getting enumerator wise report information', { filters });
            const result = await this.enumeratorWiseRepository.getEnumeratorWiseReport(filters);
            logger_1.logger.info('EnumeratorWiseService: Successfully retrieved enumerator wise report', {
                total_records: result.data.length,
                pagination: result.pagination
            });
            return result;
        }
        catch (error) {
            logger_1.logger.error('Service Error in getEnumeratorWiseReport:', error);
            throw error;
        }
    }
}
exports.EnumeratorWiseService = EnumeratorWiseService;
