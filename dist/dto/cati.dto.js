"use strict";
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
exports.TelecallerWiseDataQueryDto = exports.CatiAcDetailSummaryResponseDto = exports.CatiAcDetailResponseDto = exports.CatiAcDetailPaginatedResponseDto = exports.CatiAcDetailSummaryDto = exports.CatiAcDetailByCodeDto = exports.CatiAcDetailQueryDto = exports.CatiAcDetailDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for CATI AC Detail response
 */
class CatiAcDetailDto {
    zone_code_custom;
    zone_name_custom;
    zone_code;
    zone_name;
    district_code;
    district_name;
    pc_code;
    pc_name;
    ac_code;
    ac_name;
    mla_name;
    electorate;
    winner_2014;
    tdp_2014;
    bjp_2014;
    ysrcp_2014;
    inc_2014;
    jsp_2014;
    others_2014;
    nota_2014;
    total_count;
    winner_2019_ae;
    tdp_margin_2019_ae;
    tdp_2019_ae;
    ysrcp_2019_ae;
    inc_2019_ae;
    jsp_2019_ae;
    bjp_2019_ae;
    others_2019_ae;
    nota_2019_ae;
    agency_id;
    calling_data;
    total_data;
    assigned_data;
    pending_data;
    complete_data;
    call_status1;
    call_status2;
    call_status3;
    call_status4;
    data_maharastra1;
    data_maharastra2;
    reject_call;
    incomplete_call;
    success_interview;
    success_interview_below_18;
    data_in_file;
    data_available;
    date_of_election;
    last_date_of_cati;
    tdp_margin_weight;
    tdp_margin_nonweight;
    tdp_margin_weight_2019;
    tdp_margin_nonweight_2019;
}
exports.CatiAcDetailDto = CatiAcDetailDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "zone_code_custom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "zone_name_custom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "zone_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "zone_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "district_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "pc_name", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "ac_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "mla_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "electorate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "winner_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "bjp_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "ysrcp_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "inc_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "jsp_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "others_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "nota_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "total_count", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "winner_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_margin_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "ysrcp_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "inc_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "jsp_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "bjp_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "others_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "nota_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "calling_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "total_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "assigned_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "pending_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "complete_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "call_status1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "call_status2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "call_status3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "call_status4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "data_maharastra1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "data_maharastra2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "reject_call", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "incomplete_call", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "success_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "success_interview_below_18", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "data_in_file", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "data_available", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "date_of_election", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CatiAcDetailDto.prototype, "last_date_of_cati", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_margin_weight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_margin_nonweight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_margin_weight_2019", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailDto.prototype, "tdp_margin_nonweight_2019", void 0);
/**
 * DTO for CATI AC Detail query parameters
 */
class CatiAcDetailQueryDto {
    zone_code_custom;
    zone_name_custom;
    zone_code;
    zone_name;
    district_code;
    district_name;
    pc_code;
    pc_name;
    ac_code;
    ac_name;
    mla_name;
    winner_2014;
    winner_2019_ae;
    agency_id;
    min_electorate;
    max_electorate;
    min_total_data;
    max_total_data;
    min_complete_data;
    max_complete_data;
    min_success_interview;
    max_success_interview;
    page = 1;
    limit = 10;
    sort_by = 'ac_name';
    sort_order = 'ASC';
}
exports.CatiAcDetailQueryDto = CatiAcDetailQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "zone_code_custom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "zone_name_custom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "zone_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "zone_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "district_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "pc_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "ac_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "mla_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "winner_2014", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "winner_2019_ae", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "min_electorate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "max_electorate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "min_total_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "max_total_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "min_complete_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "max_complete_data", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "min_success_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "max_success_interview", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], CatiAcDetailQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "sort_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['ASC', 'DESC']),
    __metadata("design:type", String)
], CatiAcDetailQueryDto.prototype, "sort_order", void 0);
/**
 * DTO for CATI AC Detail by AC Code request
 */
class CatiAcDetailByCodeDto {
    ac_code;
}
exports.CatiAcDetailByCodeDto = CatiAcDetailByCodeDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailByCodeDto.prototype, "ac_code", void 0);
/**
 * DTO for CATI AC Detail summary response
 */
class CatiAcDetailSummaryDto {
    total_ac;
    total_voters;
    total_polling_stations;
    ac_by_category;
    ac_by_status;
    top_ac_by_voters;
}
exports.CatiAcDetailSummaryDto = CatiAcDetailSummaryDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailSummaryDto.prototype, "total_ac", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailSummaryDto.prototype, "total_voters", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailSummaryDto.prototype, "total_polling_stations", void 0);
/**
 * DTO for paginated CATI AC Detail response
 */
class CatiAcDetailPaginatedResponseDto {
    success;
    data;
    message;
    total;
    page;
    limit;
    totalPages;
    timestamp;
}
exports.CatiAcDetailPaginatedResponseDto = CatiAcDetailPaginatedResponseDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Boolean)
], CatiAcDetailPaginatedResponseDto.prototype, "success", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailPaginatedResponseDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailPaginatedResponseDto.prototype, "total", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailPaginatedResponseDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailPaginatedResponseDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CatiAcDetailPaginatedResponseDto.prototype, "totalPages", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailPaginatedResponseDto.prototype, "timestamp", void 0);
/**
 * DTO for single CATI AC Detail response
 */
class CatiAcDetailResponseDto {
    success;
    data;
    message;
    timestamp;
}
exports.CatiAcDetailResponseDto = CatiAcDetailResponseDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Boolean)
], CatiAcDetailResponseDto.prototype, "success", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailResponseDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailResponseDto.prototype, "timestamp", void 0);
/**
 * DTO for CATI AC Detail summary response
 */
class CatiAcDetailSummaryResponseDto {
    success;
    data;
    message;
    timestamp;
}
exports.CatiAcDetailSummaryResponseDto = CatiAcDetailSummaryResponseDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Boolean)
], CatiAcDetailSummaryResponseDto.prototype, "success", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailSummaryResponseDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CatiAcDetailSummaryResponseDto.prototype, "timestamp", void 0);
/**
 * DTO for Telecaller Wise Data Query Parameters
 * CATI Database - Telecaller performance with call reports integration
 */
class TelecallerWiseDataQueryDto {
    ac_code;
    teleform_user_id;
    date;
    date_from;
    date_to;
    page = 1;
    limit = 20;
}
exports.TelecallerWiseDataQueryDto = TelecallerWiseDataQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], TelecallerWiseDataQueryDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], TelecallerWiseDataQueryDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], TelecallerWiseDataQueryDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Start date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], TelecallerWiseDataQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'End date must be in YYYY-MM-DD format' }),
    __metadata("design:type", String)
], TelecallerWiseDataQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], TelecallerWiseDataQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], TelecallerWiseDataQueryDto.prototype, "limit", void 0);
