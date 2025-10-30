"use strict";
/**
 * Master Polling Station Service
 * Business logic for Master Polling Station management
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterPollingStationService = void 0;
class MasterPollingStationService {
    masterPollingStationRepository;
    constructor(masterPollingStationRepository) {
        this.masterPollingStationRepository = masterPollingStationRepository;
    }
    async getMasterPollingStationList(searchParams) {
        return await this.masterPollingStationRepository.getMasterPollingStationList(searchParams);
    }
    async getMasterPollingStationById(id) {
        return await this.masterPollingStationRepository.getMasterPollingStationById(id);
    }
    async getMasterPollingStationFilters() {
        return await this.masterPollingStationRepository.getMasterPollingStationFilters();
    }
    async getMasterPollingStationByACCode(ac_code) {
        return await this.masterPollingStationRepository.getMasterPollingStationByACCode(ac_code);
    }
    async getMasterPollingStationByName(polling_station_name) {
        return await this.masterPollingStationRepository.getMasterPollingStationByName(polling_station_name);
    }
    async getMasterPollingStationByNo(polling_station_no) {
        return await this.masterPollingStationRepository.getMasterPollingStationByNo(polling_station_no);
    }
    async getMasterPollingStationSearch(searchParams) {
        return await this.masterPollingStationRepository.getMasterPollingStationSearch(searchParams);
    }
    async updateMasterPollingStation(id, updateData) {
        return await this.masterPollingStationRepository.updateMasterPollingStation(id, updateData);
    }
}
exports.MasterPollingStationService = MasterPollingStationService;
