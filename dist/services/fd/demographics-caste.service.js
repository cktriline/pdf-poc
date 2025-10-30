"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemographicsCasteService = void 0;
const demographics_caste_repository_1 = require("../../repositories/fd/demographics-caste.repository");
/**
 * Demographics Caste Service
 * Business logic for caste-wise demographic analysis
 */
class DemographicsCasteService {
    repository;
    constructor() {
        this.repository = new demographics_caste_repository_1.DemographicsCasteRepository();
    }
    /**
     * Get caste counts for all administrative levels
     */
    async getCasteCounts() {
        return await this.repository.getNavigationCounts();
    }
    /**
     * Get main caste dashboard with navigation tiles
     */
    async getCasteDashboard() {
        const counts = await this.repository.getNavigationCounts();
        const navigationTiles = [
            {
                type: 'ac',
                label: 'ACs',
                count: counts.total_ac_count,
                progress_type: 4,
                active: true
            },
            {
                type: 'pc',
                label: 'PCs',
                count: counts.total_pc_count,
                progress_type: 1,
                active: false
            },
            {
                type: 'district',
                label: 'Districts',
                count: counts.total_district_count,
                progress_type: 2,
                active: false
            },
            {
                type: 'zone',
                label: 'Zones',
                count: counts.total_zone_count,
                progress_type: 3,
                active: false
            }
        ];
        return { navigation_tiles: navigationTiles };
    }
    /**
     * Get caste data based on progress type and filters
     */
    async getCasteData(params) {
        // If no progress_type specified, return dashboard
        if (!params.progress_type) {
            return await this.getCasteDashboard();
        }
        // Set progress_page based on progress_type
        params.progress_page = this.getProgressPage(params.progress_type);
        // Return table view based on progress_type
        switch (params.progress_type) {
            case 1: // PC
                return await this.getPCCasteTable(params);
            case 2: // District
                return await this.getDistrictCasteTable(params);
            case 3: // Zone
                return await this.getZoneCasteTable(params);
            case 4: // AC
            default:
                return await this.getACCasteTable(params);
        }
    }
    /**
     * Get AC level caste table
     */
    async getACCasteTable(params) {
        const { data, total_count } = await this.repository.getACCasteData(params);
        const acList = await Promise.all(data.map(async (ac) => {
            const casteBreakdown = await this.repository.getACCasteBreakdown(ac.ac_code);
            const castes = this.transformCasteData(casteBreakdown, 4); // 4 slots for AC
            return {
                ac_code: ac.ac_code,
                ac_name: ac.ac_name,
                sample_target: ac.sample_target || 0,
                valid_underqc_achived: ac.valid_underqc_achived || 0,
                completion_rate: this.calculateCompletionRate(ac.valid_underqc_achived, ac.sample_target),
                castes
            };
        }));
        const baseResponse = {
            progress_type: params.progress_type || 4,
            progress_page: 'ac',
            total_records: total_count,
            search_filters: {
                psu_code: params.psu_code,
                psu_name: params.psu_name,
                psu_caste_met: params.psu_caste_met
            },
            data_list: acList,
            export_url: `/api/demographics/caste/download?progress_type=4${this.buildQueryString(params)}`
        };
        // If caste filter is applied, return filtered response
        if (params.psu_caste_met) {
            return {
                ...baseResponse,
                filter_applied: {
                    psu_caste_met: params.psu_caste_met,
                    filter_label: this.getCasteFilterLabel(params.psu_caste_met, 'AC')
                },
                message: `Showing ${total_count} ACs where ${this.getCasteRankLabel(params.psu_caste_met)} coverage is not met`
            };
        }
        return baseResponse;
    }
    /**
     * Get PC level caste table
     */
    async getPCCasteTable(params) {
        const { data, total_count } = await this.repository.getPCCasteData(params);
        const pcList = await Promise.all(data.map(async (pc) => {
            const casteBreakdown = await this.repository.getPCCasteBreakdown(pc.pc_code);
            const castes = this.transformCasteData(casteBreakdown, 6); // 6 slots for PC
            return {
                pc_code: pc.pc_code,
                pc_name: pc.pc_name,
                district_name: pc.district_name,
                sample_target: pc.sample_target || 0,
                valid_underqc_achived: pc.valid_underqc_achived || 0,
                completion_rate: this.calculateCompletionRate(pc.valid_underqc_achived, pc.sample_target),
                castes
            };
        }));
        const baseResponse = {
            progress_type: params.progress_type || 1,
            progress_page: 'pc',
            total_records: total_count,
            search_filters: {
                psu_code: params.psu_code,
                psu_name: params.psu_name,
                psu_caste_met: params.psu_caste_met
            },
            data_list: pcList,
            export_url: `/api/demographics/caste/download?progress_type=1${this.buildQueryString(params)}`
        };
        if (params.psu_caste_met) {
            return {
                ...baseResponse,
                filter_applied: {
                    psu_caste_met: params.psu_caste_met,
                    filter_label: this.getCasteFilterLabel(params.psu_caste_met, 'PC')
                },
                message: `Showing ${total_count} PCs where ${this.getCasteRankLabel(params.psu_caste_met)} coverage is not met`
            };
        }
        return baseResponse;
    }
    /**
     * Get District level caste table
     */
    async getDistrictCasteTable(params) {
        const { data, total_count } = await this.repository.getDistrictCasteData(params);
        const districtList = await Promise.all(data.map(async (district) => {
            const casteBreakdown = await this.repository.getDistrictCasteBreakdown(district.district_code);
            const castes = this.transformCasteData(casteBreakdown, 6); // 6 slots for District
            return {
                district_code: district.district_code,
                district_name: district.district_name,
                sample_target: district.sample_target || 0,
                valid_underqc_achived: district.valid_underqc_achived || 0,
                completion_rate: this.calculateCompletionRate(district.valid_underqc_achived, district.sample_target),
                castes
            };
        }));
        const baseResponse = {
            progress_type: params.progress_type || 2,
            progress_page: 'district',
            total_records: total_count,
            search_filters: {
                psu_code: params.psu_code,
                psu_name: params.psu_name,
                psu_caste_met: params.psu_caste_met
            },
            data_list: districtList,
            export_url: `/api/demographics/caste/download?progress_type=2${this.buildQueryString(params)}`
        };
        if (params.psu_caste_met) {
            return {
                ...baseResponse,
                filter_applied: {
                    psu_caste_met: params.psu_caste_met,
                    filter_label: this.getCasteFilterLabel(params.psu_caste_met, 'District')
                },
                message: `Showing ${total_count} Districts where ${this.getCasteRankLabel(params.psu_caste_met)} coverage is not met`
            };
        }
        return baseResponse;
    }
    /**
     * Get Zone level caste table
     */
    async getZoneCasteTable(params) {
        const { data, total_count } = await this.repository.getZoneCasteData(params);
        const zoneList = await Promise.all(data.map(async (zone) => {
            const casteBreakdown = await this.repository.getRegionCasteBreakdown(zone.region_code);
            const castes = this.transformCasteData(casteBreakdown, 8); // 8 slots for Zone
            return {
                region_code: zone.region_code,
                region_name: zone.region_name,
                sample_target: zone.sample_target || 0,
                valid_underqc_achived: zone.valid_underqc_achived || 0,
                completion_rate: this.calculateCompletionRate(zone.valid_underqc_achived, zone.sample_target),
                castes
            };
        }));
        const baseResponse = {
            progress_type: params.progress_type || 3,
            progress_page: 'zone',
            total_records: total_count,
            search_filters: {
                psu_code: params.psu_code,
                psu_name: params.psu_name,
                psu_caste_met: params.psu_caste_met
            },
            data_list: zoneList,
            export_url: `/api/demographics/caste/download?progress_type=3${this.buildQueryString(params)}`
        };
        if (params.psu_caste_met) {
            return {
                ...baseResponse,
                filter_applied: {
                    psu_caste_met: params.psu_caste_met,
                    filter_label: this.getCasteFilterLabel(params.psu_caste_met, 'Zone')
                },
                message: `Showing ${total_count} Zones where ${this.getCasteRankLabel(params.psu_caste_met)} coverage is not met`
            };
        }
        return baseResponse;
    }
    /**
     * Transform raw caste data into structured format with proper slot allocation
     */
    transformCasteData(casteRecords, maxSlots) {
        const casteMapping = Array(maxSlots).fill(null).map(() => ({
            label: '',
            code: '0',
            minsample: 0,
            universal_per: 0,
            achievement: 0,
            difference: 0,
            achievement_count: 0
        }));
        if (!casteRecords || casteRecords.length === 0) {
            return casteMapping.map((_, index) => this.mapToCasteData(_, index + 1));
        }
        let casteCount = 0;
        const individualSlots = maxSlots - 1; // Reserve last slot for "Others"
        casteRecords.forEach((caste) => {
            if (casteCount < individualSlots) {
                // Individual caste slots
                casteMapping[casteCount] = {
                    label: caste.caste_name || '',
                    code: caste.castecode || '0',
                    minsample: parseFloat(caste.minsample) || 0,
                    universal_per: parseFloat(caste.caste) || 0,
                    achievement: parseFloat(caste.achievement) || 0,
                    difference: parseFloat(caste.difference) || 0,
                    achievement_count: parseInt(caste.achievement_count) || 0
                };
            }
            else {
                // Aggregate remaining castes into "Others" slot
                const othersIndex = maxSlots - 1;
                if (caste.castecode && caste.castecode !== '') {
                    casteMapping[othersIndex].label = 'Others';
                    casteMapping[othersIndex].code = casteMapping[othersIndex].code === '0'
                        ? caste.castecode
                        : `${casteMapping[othersIndex].code},${caste.castecode}`;
                    casteMapping[othersIndex].minsample += parseFloat(caste.minsample) || 0;
                    casteMapping[othersIndex].universal_per += parseFloat(caste.caste) || 0;
                    casteMapping[othersIndex].achievement += parseFloat(caste.achievement) || 0;
                    casteMapping[othersIndex].difference += parseFloat(caste.difference) || 0;
                    casteMapping[othersIndex].achievement_count += parseInt(caste.achievement_count) || 0;
                }
            }
            casteCount++;
        });
        return casteMapping.map((mapping, index) => this.mapToCasteData(mapping, index + 1));
    }
    /**
     * Map caste mapping to CasteData interface
     */
    mapToCasteData(mapping, rank) {
        return {
            rank,
            caste_name: mapping.label,
            castecode: mapping.code,
            caste: parseFloat(mapping.universal_per.toFixed(1)),
            minsample: mapping.minsample,
            achievement_count: mapping.achievement_count,
            achievement: parseFloat(mapping.achievement.toFixed(1)),
            difference: parseFloat(mapping.difference.toFixed(1)),
            status: mapping.difference > 0 ? 'met' : 'not_met',
            color_class: mapping.difference > 0 ? 'bg-castesuccess' : 'bg-castedanger'
        };
    }
    /**
     * Helper methods
     */
    getProgressPage(progressType) {
        switch (progressType) {
            case 1: return 'pc';
            case 2: return 'district';
            case 3: return 'zone';
            case 4:
            default: return 'ac';
        }
    }
    calculateCompletionRate(achieved, target) {
        if (!target || target === 0)
            return '0.0%';
        const rate = ((achieved || 0) / target) * 100;
        return `${Math.round(rate * 10) / 10}%`;
    }
    getCasteFilterLabel(casteRank, entityType) {
        const rankLabel = this.getCasteRankLabel(casteRank);
        return `${entityType}s Where ${rankLabel} Not Met`;
    }
    getCasteRankLabel(casteRank) {
        switch (casteRank) {
            case 1: return 'First Caste';
            case 2: return 'Second Caste';
            case 3: return 'Third Caste';
            default: return 'Caste';
        }
    }
    buildQueryString(params) {
        const queryParts = [];
        if (params.psu_code)
            queryParts.push(`psu_code=${params.psu_code}`);
        if (params.psu_name)
            queryParts.push(`psu_name=${encodeURIComponent(params.psu_name)}`);
        if (params.psu_caste_met)
            queryParts.push(`psu_caste_met=${params.psu_caste_met}`);
        return queryParts.length > 0 ? `&${queryParts.join('&')}` : '';
    }
}
exports.DemographicsCasteService = DemographicsCasteService;
