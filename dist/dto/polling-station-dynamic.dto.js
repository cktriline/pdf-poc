"use strict";
/**
 * Master Polling Station Dynamic DTOs (Data Transfer Objects)
 * PRIMARY USED IN PMT DASHBOARD - Request/Response validation and transformation
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadPSListDto = exports.DownloadPSListDto = exports.CalculateValidInterviewDto = exports.BulkDeleteMasterPollingStationDynamicDto = exports.BulkUpdateMasterPollingStationDynamicDto = exports.MasterPollingStationDynamicListResponseDto = exports.MasterPollingStationDynamicResponseDto = exports.UpdateMasterPollingStationDynamicDto = exports.CreateMasterPollingStationDynamicDto = exports.MasterPollingStationDynamicSearchDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
// Search/Filter DTOs
class MasterPollingStationDynamicSearchDto {
    ac_code;
    lot_no;
    ac_lot;
    polling_station_no;
    polling_station_name;
    polling_station_name_l2;
    polling_station_location;
    booth_no;
    ps_no_location;
    valid_interview;
    valid_interview_limit;
    gps;
    week_no;
    pc_code;
    gps_qc_required;
    booster;
    // Pagination
    page = 1;
    limit = 20;
    // Sorting
    sortBy = 'id';
    sortOrder = 'asc';
}
exports.MasterPollingStationDynamicSearchDto = MasterPollingStationDynamicSearchDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "lot_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "ac_lot", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "polling_station_name_l2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "polling_station_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "booth_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "ps_no_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "valid_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "valid_interview_limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "week_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], MasterPollingStationDynamicSearchDto.prototype, "gps_qc_required", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], MasterPollingStationDynamicSearchDto.prototype, "booster", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "sortBy", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchDto.prototype, "sortOrder", void 0);
// Create DTO
class CreateMasterPollingStationDynamicDto {
    pc_code;
    ac_lot;
    week_no;
    lot_no;
    ac_code;
    polling_station_no;
    polling_station_name;
    gps_lng;
    gps_lat;
    gps;
    polling_station_name_l2;
    polling_station_name_l3;
    polling_station_location;
    booth_no;
    ps_no_location;
    valid_interview;
    valid_interview_limit;
    gps_qc_required;
    booster;
}
exports.CreateMasterPollingStationDynamicDto = CreateMasterPollingStationDynamicDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "ac_lot", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "week_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "lot_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "gps_lng", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "gps_lat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "polling_station_name_l2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "polling_station_name_l3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "polling_station_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "booth_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMasterPollingStationDynamicDto.prototype, "ps_no_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "valid_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CreateMasterPollingStationDynamicDto.prototype, "valid_interview_limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], CreateMasterPollingStationDynamicDto.prototype, "gps_qc_required", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], CreateMasterPollingStationDynamicDto.prototype, "booster", void 0);
// Update DTO
class UpdateMasterPollingStationDynamicDto {
    pc_code;
    ac_lot;
    week_no;
    lot_no;
    ac_code;
    polling_station_no;
    polling_station_name;
    gps_lng;
    gps_lat;
    gps;
    polling_station_name_l2;
    polling_station_name_l3;
    polling_station_location;
    booth_no;
    ps_no_location;
    valid_interview;
    valid_interview_limit;
    gps_qc_required;
    booster;
}
exports.UpdateMasterPollingStationDynamicDto = UpdateMasterPollingStationDynamicDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "ac_lot", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "week_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "lot_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "gps_lng", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "gps_lat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "polling_station_name_l2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "polling_station_name_l3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "polling_station_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "booth_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateMasterPollingStationDynamicDto.prototype, "ps_no_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "valid_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], UpdateMasterPollingStationDynamicDto.prototype, "valid_interview_limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], UpdateMasterPollingStationDynamicDto.prototype, "gps_qc_required", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], UpdateMasterPollingStationDynamicDto.prototype, "booster", void 0);
// Response DTOs
class MasterPollingStationDynamicResponseDto {
    id;
    pc_code;
    ac_lot;
    week_no;
    lot_no;
    ac_code;
    polling_station_no;
    polling_station_name;
    gps_lng;
    gps_lat;
    gps;
    polling_station_name_l2;
    polling_station_name_l3;
    polling_station_location;
    booth_no;
    ps_no_location;
    valid_interview;
    valid_interview_limit;
    gps_qc_required;
    booster;
    created_at;
    updated_at;
    // Computed fields
    polling_station_full_name;
    ps_name_and_code;
}
exports.MasterPollingStationDynamicResponseDto = MasterPollingStationDynamicResponseDto;
class MasterPollingStationDynamicListResponseDto {
    data;
    pagination;
    filters;
}
exports.MasterPollingStationDynamicListResponseDto = MasterPollingStationDynamicListResponseDto;
// Bulk operations DTOs
class BulkUpdateMasterPollingStationDynamicDto {
    ids;
    updateData;
}
exports.BulkUpdateMasterPollingStationDynamicDto = BulkUpdateMasterPollingStationDynamicDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Array)
], BulkUpdateMasterPollingStationDynamicDto.prototype, "ids", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => UpdateMasterPollingStationDynamicDto),
    __metadata("design:type", UpdateMasterPollingStationDynamicDto)
], BulkUpdateMasterPollingStationDynamicDto.prototype, "updateData", void 0);
class BulkDeleteMasterPollingStationDynamicDto {
    ids;
}
exports.BulkDeleteMasterPollingStationDynamicDto = BulkDeleteMasterPollingStationDynamicDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Array)
], BulkDeleteMasterPollingStationDynamicDto.prototype, "ids", void 0);
// Calculate valid interview DTO
class CalculateValidInterviewDto {
    ac_code;
    lot_no;
}
exports.CalculateValidInterviewDto = CalculateValidInterviewDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], CalculateValidInterviewDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], CalculateValidInterviewDto.prototype, "lot_no", void 0);
// Download PS List DTO
class DownloadPSListDto {
    ac_code;
    lot_no;
    format = 'csv';
}
exports.DownloadPSListDto = DownloadPSListDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], DownloadPSListDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], DownloadPSListDto.prototype, "lot_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DownloadPSListDto.prototype, "format", void 0);
// Upload PS List DTO
class UploadPSListDto {
    file_path;
    skip_duplicates = true;
    validate_gps = true;
}
exports.UploadPSListDto = UploadPSListDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UploadPSListDto.prototype, "file_path", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], UploadPSListDto.prototype, "skip_duplicates", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], UploadPSListDto.prototype, "validate_gps", void 0);
