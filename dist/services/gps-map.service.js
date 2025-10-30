"use strict";
/**
 * GPS Map Service
 * Business logic for GPS Map system
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GPSMapService = void 0;
class GPSMapService {
    gpsMapRepository;
    constructor(gpsMapRepository) {
        this.gpsMapRepository = gpsMapRepository;
    }
    async getGPSMapData(searchParams) {
        return await this.gpsMapRepository.getGPSMapData(searchParams);
    }
    async getGPSSearchFilters() {
        return await this.gpsMapRepository.getGPSSearchFilters();
    }
    async getPollingStationGPS(ac_code, ps_code) {
        return await this.gpsMapRepository.getPollingStationGPS(ac_code, ps_code);
    }
    async getInterviewDetail(server_id) {
        return await this.gpsMapRepository.getInterviewDetail(server_id);
    }
}
exports.GPSMapService = GPSMapService;
