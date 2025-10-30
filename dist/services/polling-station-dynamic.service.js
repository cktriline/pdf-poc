"use strict";
/**
 * Master Polling Station Dynamic Service
 * PRIMARY USED IN PMT DASHBOARD - Business logic layer for polling station dynamic functionality
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.MasterPollingStationDynamicService = void 0;
const polling_station_dynamic_repository_1 = require("../repositories/polling-station-dynamic.repository");
const base_service_1 = require("./base.service");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
// CSV functionality will be implemented using basic file operations
class MasterPollingStationDynamicService extends base_service_1.BaseService {
    pollingStationDynamicRepository;
    constructor() {
        super();
        this.pollingStationDynamicRepository = new polling_station_dynamic_repository_1.MasterPollingStationDynamicRepository();
    }
    async findAll(filters) {
        try {
            this.logInfo('Getting polling station dynamic list', { filters });
            const { data, total } = await this.pollingStationDynamicRepository.findAll(filters);
            const { page = 1, limit = 20 } = filters;
            const totalPages = Math.ceil(total / limit);
            const pagination = {
                page,
                limit,
                total,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1
            };
            // Enhance data with computed fields
            const enhancedData = data.map(record => this.enhanceRecord(record));
            this.logInfo('Polling station dynamic list retrieved successfully', {
                total,
                page,
                limit,
                totalPages
            });
            return {
                data: enhancedData,
                pagination,
                filters
            };
        }
        catch (error) {
            this.handleServiceError(error, 'findAll');
        }
    }
    async findById(id) {
        try {
            this.logInfo('Getting polling station dynamic by ID', { id });
            const record = await this.pollingStationDynamicRepository.findById(id);
            if (!record) {
                this.logInfo('Polling station dynamic record not found', { id });
                return null;
            }
            const enhancedRecord = this.enhanceRecord(record);
            this.logInfo('Polling station dynamic record retrieved successfully', { id });
            return enhancedRecord;
        }
        catch (error) {
            this.handleServiceError(error, 'findById');
        }
    }
    async create(data) {
        try {
            this.logInfo('Creating polling station dynamic record', { data });
            // Validate GPS if provided
            if (data.gps && !this.validateGPS(data.gps)) {
                throw new Error('Invalid GPS format. Expected format: "latitude,longitude"');
            }
            const record = await this.pollingStationDynamicRepository.create(data);
            const enhancedRecord = this.enhanceRecord(record);
            this.logInfo('Polling station dynamic record created successfully', { id: record.id });
            return enhancedRecord;
        }
        catch (error) {
            this.handleServiceError(error, 'create');
        }
    }
    async update(id, data) {
        try {
            this.logInfo('Updating polling station dynamic record', { id, data });
            // Check if record exists
            const exists = await this.pollingStationDynamicRepository.exists(id);
            if (!exists) {
                throw new Error('Polling station dynamic record not found');
            }
            // Validate GPS if provided
            if (data.gps && !this.validateGPS(data.gps)) {
                throw new Error('Invalid GPS format. Expected format: "latitude,longitude"');
            }
            const record = await this.pollingStationDynamicRepository.update(id, data);
            const enhancedRecord = this.enhanceRecord(record);
            this.logInfo('Polling station dynamic record updated successfully', { id });
            return enhancedRecord;
        }
        catch (error) {
            this.handleServiceError(error, 'update');
        }
    }
    async delete(id) {
        try {
            this.logInfo('Deleting polling station dynamic record', { id });
            const deleted = await this.pollingStationDynamicRepository.delete(id);
            if (!deleted) {
                throw new Error('Polling station dynamic record not found');
            }
            this.logInfo('Polling station dynamic record deleted successfully', { id });
            return true;
        }
        catch (error) {
            this.handleServiceError(error, 'delete');
        }
    }
    async bulkUpdate(data) {
        try {
            this.logInfo('Bulk updating polling station dynamic records', {
                ids: data.ids,
                updateData: data.updateData
            });
            if (data.ids.length === 0) {
                return { updated: 0, failed: 0 };
            }
            // Validate GPS if provided
            if (data.updateData.gps && !this.validateGPS(data.updateData.gps)) {
                throw new Error('Invalid GPS format. Expected format: "latitude,longitude"');
            }
            const updated = await this.pollingStationDynamicRepository.bulkUpdate(data.ids, data.updateData);
            const failed = data.ids.length - updated;
            this.logInfo('Bulk update completed', { updated, failed });
            return { updated, failed };
        }
        catch (error) {
            this.handleServiceError(error, 'bulkUpdate');
        }
    }
    async bulkDelete(data) {
        try {
            this.logInfo('Bulk deleting polling station dynamic records', { ids: data.ids });
            if (data.ids.length === 0) {
                return { deleted: 0, failed: 0 };
            }
            const deleted = await this.pollingStationDynamicRepository.bulkDelete(data.ids);
            const failed = data.ids.length - deleted;
            this.logInfo('Bulk delete completed', { deleted, failed });
            return { deleted, failed };
        }
        catch (error) {
            this.handleServiceError(error, 'bulkDelete');
        }
    }
    async calculateValidInterview(filters) {
        try {
            this.logInfo('Calculating valid interview', { filters });
            const updated = await this.pollingStationDynamicRepository.calculateValidInterview(filters);
            const message = `Successfully updated ${updated} polling station records with valid interview data`;
            this.logInfo('Valid interview calculation completed', { updated });
            return { updated, message };
        }
        catch (error) {
            this.handleServiceError(error, 'calculateValidInterview');
        }
    }
    async downloadPSList(filters) {
        try {
            this.logInfo('Downloading PS list', { filters });
            const records = await this.pollingStationDynamicRepository.getPollingStationsForDownload(filters);
            if (records.length === 0) {
                throw new Error('No polling station records found for download');
            }
            const fileName = `polling_stations_${new Date().toISOString().split('T')[0]}.${filters.format || 'csv'}`;
            const filePath = path.join(process.cwd(), 'downloads', fileName);
            // Ensure downloads directory exists
            const downloadsDir = path.dirname(filePath);
            if (!fs.existsSync(downloadsDir)) {
                fs.mkdirSync(downloadsDir, { recursive: true });
            }
            if (filters.format === 'excel') {
                // For Excel format, we would use a library like xlsx
                // For now, we'll create a CSV file
                await this.createCSVFile(records, filePath);
            }
            else {
                await this.createCSVFile(records, filePath);
            }
            this.logInfo('PS list downloaded successfully', { filePath, count: records.length });
            return { file_path: filePath, count: records.length };
        }
        catch (error) {
            this.handleServiceError(error, 'downloadPSList');
        }
    }
    async uploadPSList(data) {
        try {
            this.logInfo('Uploading PS list', { filePath: data.file_path });
            if (!fs.existsSync(data.file_path)) {
                throw new Error('File not found');
            }
            // Parse CSV file
            const records = await this.parseCSVFile(data.file_path);
            if (records.length === 0) {
                throw new Error('No valid records found in file');
            }
            // Validate records
            const validatedRecords = [];
            const errors = [];
            for (let i = 0; i < records.length; i++) {
                try {
                    const record = this.validateAndTransformRecord(records[i], i + 1);
                    if (record) {
                        validatedRecords.push(record);
                    }
                }
                catch (error) {
                    errors.push(`Row ${i + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
                }
            }
            // Import records
            const { inserted, skipped: skippedCount } = await this.pollingStationDynamicRepository.bulkInsert(validatedRecords);
            this.logInfo('PS list uploaded successfully', {
                imported: inserted,
                skipped: skippedCount,
                errors: errors.length
            });
            return {
                imported: inserted,
                skipped: skippedCount + errors.length,
                errors
            };
        }
        catch (error) {
            this.handleServiceError(error, 'uploadPSList');
        }
    }
    // Utility methods
    getPollingStationFullName(record) {
        let name = record.polling_station_name || '';
        if (record.polling_station_name_l2) {
            name += ` (${record.polling_station_name_l2})`;
        }
        return name;
    }
    getPSNameAndCode(record) {
        const name = record.polling_station_name || '';
        const code = record.polling_station_no || '';
        return `${name} (${code})`;
    }
    validateGPS(gps) {
        if (!gps || gps === '0,0') {
            return false;
        }
        const coords = gps.split(',');
        if (coords.length !== 2) {
            return false;
        }
        const lat = parseFloat(coords[0]);
        const lng = parseFloat(coords[1]);
        return !isNaN(lat) && !isNaN(lng) &&
            lat >= -90 && lat <= 90 &&
            lng >= -180 && lng <= 180;
    }
    // Private helper methods
    enhanceRecord(record) {
        return {
            ...record,
            polling_station_full_name: this.getPollingStationFullName(record),
            ps_name_and_code: this.getPSNameAndCode(record)
        };
    }
    async createCSVFile(records, filePath) {
        const headers = [
            'ID', 'PC Code', 'AC Lot', 'Week No', 'Lot No', 'AC Code',
            'Polling Station No', 'Polling Station Name', 'GPS Longitude', 'GPS Latitude', 'GPS',
            'Polling Station Name L2', 'Polling Station Name L3', 'Polling Station Location',
            'Booth No', 'PS No Location', 'Valid Interview', 'Valid Interview Limit',
            'GPS QC Required', 'Booster'
        ];
        const csvContent = [
            headers.join(','),
            ...records.map(record => [
                record.id || '',
                record.pc_code || '',
                record.ac_lot || '',
                record.week_no || '',
                record.lot_no || '',
                record.ac_code || '',
                record.polling_station_no || '',
                `"${(record.polling_station_name || '').replace(/"/g, '""')}"`,
                record.gps_lng || '',
                record.gps_lat || '',
                record.gps || '',
                `"${(record.polling_station_name_l2 || '').replace(/"/g, '""')}"`,
                `"${(record.polling_station_name_l3 || '').replace(/"/g, '""')}"`,
                `"${(record.polling_station_location || '').replace(/"/g, '""')}"`,
                record.booth_no || '',
                `"${(record.ps_no_location || '').replace(/"/g, '""')}"`,
                record.valid_interview || '',
                record.valid_interview_limit || '',
                record.gps_qc_required ? 'true' : 'false',
                record.booster ? 'true' : 'false'
            ].join(','))
        ].join('\n');
        fs.writeFileSync(filePath, csvContent, 'utf-8');
    }
    async parseCSVFile(filePath) {
        // This is a simplified CSV parser - in production, you might want to use a more robust library
        const content = fs.readFileSync(filePath, 'utf-8');
        const lines = content.split('\n').filter(line => line.trim());
        if (lines.length < 2) {
            return [];
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const records = [];
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
            if (values.length === headers.length) {
                const record = {};
                headers.forEach((header, index) => {
                    record[header] = values[index] || null;
                });
                records.push(record);
            }
        }
        return records;
    }
    validateAndTransformRecord(record, rowNumber) {
        // Basic validation and transformation
        const transformed = {};
        if (record.pc_code)
            transformed.pc_code = parseInt(record.pc_code);
        if (record.ac_lot)
            transformed.ac_lot = record.ac_lot;
        if (record.week_no)
            transformed.week_no = parseInt(record.week_no);
        if (record.lot_no)
            transformed.lot_no = parseInt(record.lot_no);
        if (record.ac_code)
            transformed.ac_code = parseInt(record.ac_code);
        if (record.polling_station_no)
            transformed.polling_station_no = record.polling_station_no;
        if (record.polling_station_name)
            transformed.polling_station_name = record.polling_station_name;
        if (record.gps_lng)
            transformed.gps_lng = parseFloat(record.gps_lng);
        if (record.gps_lat)
            transformed.gps_lat = parseFloat(record.gps_lat);
        if (record.gps) {
            if (this.validateGPS(record.gps)) {
                transformed.gps = record.gps;
            }
            else {
                throw new Error('Invalid GPS format');
            }
        }
        if (record.polling_station_name_l2)
            transformed.polling_station_name_l2 = record.polling_station_name_l2;
        if (record.polling_station_name_l3)
            transformed.polling_station_name_l3 = record.polling_station_name_l3;
        if (record.polling_station_location)
            transformed.polling_station_location = record.polling_station_location;
        if (record.booth_no)
            transformed.booth_no = parseInt(record.booth_no);
        if (record.ps_no_location)
            transformed.ps_no_location = record.ps_no_location;
        if (record.valid_interview)
            transformed.valid_interview = parseInt(record.valid_interview);
        if (record.valid_interview_limit)
            transformed.valid_interview_limit = parseInt(record.valid_interview_limit);
        if (record.gps_qc_required)
            transformed.gps_qc_required = record.gps_qc_required === 'true' || record.gps_qc_required === true;
        if (record.booster)
            transformed.booster = record.booster === 'true' || record.booster === true;
        // Check if at least some essential fields are present
        if (!transformed.ac_code && !transformed.polling_station_no) {
            throw new Error('Missing essential fields: ac_code or polling_station_no');
        }
        return transformed;
    }
}
exports.MasterPollingStationDynamicService = MasterPollingStationDynamicService;
