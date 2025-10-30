"use strict";
/**
 * Master Polling Station DTOs
 * Data Transfer Objects for Master Polling Station operations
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
exports.MasterPollingStationUpdateDto = exports.MasterPollingStationSearchDto = exports.MasterPollingStationListQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class MasterPollingStationListQueryDto {
    page = 1;
    limit = 20;
    id;
    ac_code;
    polling_station_no;
    polling_station_name;
    district_name;
    zone_name;
    pc_name;
    agency_id;
}
exports.MasterPollingStationListQueryDto = MasterPollingStationListQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], MasterPollingStationListQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], MasterPollingStationListQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationListQueryDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationListQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationListQueryDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationListQueryDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationListQueryDto.prototype, "district_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationListQueryDto.prototype, "zone_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationListQueryDto.prototype, "pc_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationListQueryDto.prototype, "agency_id", void 0);
class MasterPollingStationSearchDto {
    id;
    ac_code;
    polling_station_no;
    polling_station_name;
    district_name;
    zone_name;
    pc_name;
    agency_id;
}
exports.MasterPollingStationSearchDto = MasterPollingStationSearchDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationSearchDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationSearchDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationSearchDto.prototype, "polling_station_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationSearchDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationSearchDto.prototype, "district_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationSearchDto.prototype, "zone_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MasterPollingStationSearchDto.prototype, "pc_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], MasterPollingStationSearchDto.prototype, "agency_id", void 0);
class MasterPollingStationUpdateDto {
    polling_station_name;
    polling_station_name_l2;
    gps;
    gps_lat;
    gps_lng;
}
exports.MasterPollingStationUpdateDto = MasterPollingStationUpdateDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255, { message: 'Polling station name must be between 1 and 255 characters' }),
    __metadata("design:type", String)
], MasterPollingStationUpdateDto.prototype, "polling_station_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255, { message: 'Polling station name L2 must be between 0 and 255 characters' }),
    __metadata("design:type", String)
], MasterPollingStationUpdateDto.prototype, "polling_station_name_l2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 65, { message: 'GPS must be between 1 and 65 characters' }),
    __metadata("design:type", String)
], MasterPollingStationUpdateDto.prototype, "gps", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS latitude must be a number' }),
    __metadata("design:type", Number)
], MasterPollingStationUpdateDto.prototype, "gps_lat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'GPS longitude must be a number' }),
    __metadata("design:type", Number)
], MasterPollingStationUpdateDto.prototype, "gps_lng", void 0);
