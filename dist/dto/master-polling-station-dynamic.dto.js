"use strict";
/**
 * Master Polling Station Dynamic DTOs
 *
 * Data Transfer Objects for Master Polling Station Dynamic API request/response validation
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
exports.MasterPollingStationDynamicUpdateDto = exports.MasterPollingStationDynamicSearchQueryDto = exports.MasterPollingStationDynamicFiltersResponseDto = exports.MasterPollingStationDynamicListResponseDto = exports.MasterPollingStationDynamicResponseDto = exports.MasterPollingStationDynamicListQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MasterPollingStationDynamicListQueryDto {
    polling_station_name;
    polling_station_no;
    ac_code;
    page = 1;
    limit = 20;
}
exports.MasterPollingStationDynamicListQueryDto = MasterPollingStationDynamicListQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicListQueryDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicListQueryDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationDynamicListQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], MasterPollingStationDynamicListQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], MasterPollingStationDynamicListQueryDto.prototype, "limit", void 0);
class MasterPollingStationDynamicResponseDto {
    ac_code;
    lot_no;
    ac_lot;
    polling_station_no;
    polling_station_name;
    polling_station_name_l2;
    polling_station_location;
    valid_interview;
    valid_interview_limit;
}
exports.MasterPollingStationDynamicResponseDto = MasterPollingStationDynamicResponseDto;
class MasterPollingStationDynamicListResponseDto {
    polling_stations;
    total_count;
    current_page;
    total_pages;
    has_next;
    has_previous;
}
exports.MasterPollingStationDynamicListResponseDto = MasterPollingStationDynamicListResponseDto;
class MasterPollingStationDynamicFiltersResponseDto {
    ac_codes;
}
exports.MasterPollingStationDynamicFiltersResponseDto = MasterPollingStationDynamicFiltersResponseDto;
class MasterPollingStationDynamicSearchQueryDto {
    polling_station_no;
    polling_station_name;
    ac_code;
    page = 1;
    limit = 20;
}
exports.MasterPollingStationDynamicSearchQueryDto = MasterPollingStationDynamicSearchQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchQueryDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationDynamicSearchQueryDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], MasterPollingStationDynamicSearchQueryDto.prototype, "limit", void 0);
/**
 * Master Polling Station Dynamic Update DTO
 * For updating polling station data
 */
class MasterPollingStationDynamicUpdateDto {
    polling_station_name;
    polling_station_name_l2;
    polling_station_location;
    valid_interview_limit;
}
exports.MasterPollingStationDynamicUpdateDto = MasterPollingStationDynamicUpdateDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255, { message: 'Polling station name must be between 1 and 255 characters' }),
    __metadata("design:type", String)
], MasterPollingStationDynamicUpdateDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255, { message: 'Polling station name L2 must not exceed 255 characters' }),
    __metadata("design:type", String)
], MasterPollingStationDynamicUpdateDto.prototype, "polling_station_name_l2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255, { message: 'Polling station location must not exceed 255 characters' }),
    __metadata("design:type", String)
], MasterPollingStationDynamicUpdateDto.prototype, "polling_station_location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Valid interview limit must be a number' }),
    (0, class_validator_1.Min)(0, { message: 'Valid interview limit must be at least 0' }),
    __metadata("design:type", Number)
], MasterPollingStationDynamicUpdateDto.prototype, "valid_interview_limit", void 0);
