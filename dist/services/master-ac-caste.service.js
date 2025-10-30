"use strict";
/**
 * Master AC Caste Service
 * Business logic for Master AC Caste management
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterACCasteService = void 0;
class MasterACCasteService {
    masterACCasteRepository;
    constructor(masterACCasteRepository) {
        this.masterACCasteRepository = masterACCasteRepository;
    }
    async getMasterACCasteList(searchParams) {
        return await this.masterACCasteRepository.getMasterACCasteList(searchParams);
    }
    async getMasterACCasteById(id) {
        return await this.masterACCasteRepository.getMasterACCasteById(id);
    }
    async getMasterACCasteFilters() {
        return await this.masterACCasteRepository.getMasterACCasteFilters();
    }
    async getMasterACCasteByACCode(ac_code) {
        return await this.masterACCasteRepository.getMasterACCasteByACCode(ac_code);
    }
    async getMasterACCasteByCasteName(caste_name) {
        return await this.masterACCasteRepository.getMasterACCasteByCasteName(caste_name);
    }
    async getMasterACCasteByCasteCode(caste_code) {
        return await this.masterACCasteRepository.getMasterACCasteByCasteCode(caste_code);
    }
    async getMasterACCasteSearch(searchParams) {
        return await this.masterACCasteRepository.getMasterACCasteSearch(searchParams);
    }
    /**
     * Update Master AC Caste data
     */
    async updateMasterACCaste(id, updateData) {
        return await this.masterACCasteRepository.updateMasterACCaste(id, updateData);
    }
}
exports.MasterACCasteService = MasterACCasteService;
