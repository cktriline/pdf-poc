"use strict";
/**
 * PS Covered DTOs (Data Transfer Objects)
 * PRIMARY USED IN PMT DASHBOARD - Request/Response validation and transformation for PS Covered reports
 * Based on comprehensive API documentation from pscoverd.md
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
exports.PSCoveredErrorResponseDto = exports.PSCoveredSuccessResponseDto = exports.PSCoveredTypeDto = exports.PSCoveredFiltersDto = exports.PSCoveredInterviewerDto = exports.PSCoveredItemDto = exports.PSCoveredReportResponseDto = exports.ValidPSCoverageOver30Dto = exports.ValidPSCoverageOver20Dto = exports.ValidPSCoverageDto = exports.PSCoverageOver30Dto = exports.PSCoverageOver20Dto = exports.BasicPSCoverageDto = exports.PSCoveredReportDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
// PS Covered Report DTO
class PSCoveredReportDto {
    ps_covered;
    report_days = 'all';
    custom_date;
    custom_date_end;
    district_code;
    ac_code;
    pc_code;
    interviewer_id;
    supervisor_id;
    enumerator_id;
    mandal_id;
}
exports.PSCoveredReportDto = PSCoveredReportDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['pscovered', 'noofpscoveredover20', 'noofpscoveredover30', 'pscovered_valid', 'noofpscoveredover20_valid', 'noofpscoveredover30_valid']),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "ps_covered", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['all', 'today', 'yesterday', 'dby', 'l3', 'l7', 'l15', 'currentmonth', 'custom']),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "report_days", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? new Date(value).toISOString().split('T')[0] : undefined),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "custom_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? new Date(value).toISOString().split('T')[0] : undefined),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "custom_date_end", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], PSCoveredReportDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "supervisor_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "enumerator_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PSCoveredReportDto.prototype, "mandal_id", void 0);
// Basic PS Coverage DTO
class BasicPSCoverageDto extends PSCoveredReportDto {
}
exports.BasicPSCoverageDto = BasicPSCoverageDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['pscovered']),
    __metadata("design:type", String)
], BasicPSCoverageDto.prototype, "ps_covered", void 0);
// PS Coverage with 20+ Interviews DTO
class PSCoverageOver20Dto extends PSCoveredReportDto {
}
exports.PSCoverageOver20Dto = PSCoverageOver20Dto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['noofpscoveredover20']),
    __metadata("design:type", String)
], PSCoverageOver20Dto.prototype, "ps_covered", void 0);
// PS Coverage with 30+ Interviews DTO
class PSCoverageOver30Dto extends PSCoveredReportDto {
}
exports.PSCoverageOver30Dto = PSCoverageOver30Dto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['noofpscoveredover30']),
    __metadata("design:type", String)
], PSCoverageOver30Dto.prototype, "ps_covered", void 0);
// Valid PS Coverage DTO
class ValidPSCoverageDto extends PSCoveredReportDto {
}
exports.ValidPSCoverageDto = ValidPSCoverageDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['pscovered_valid']),
    __metadata("design:type", String)
], ValidPSCoverageDto.prototype, "ps_covered", void 0);
// Valid PS Coverage with 20+ Interviews DTO
class ValidPSCoverageOver20Dto extends PSCoveredReportDto {
}
exports.ValidPSCoverageOver20Dto = ValidPSCoverageOver20Dto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['noofpscoveredover20_valid']),
    __metadata("design:type", String)
], ValidPSCoverageOver20Dto.prototype, "ps_covered", void 0);
// Valid PS Coverage with 30+ Interviews DTO
class ValidPSCoverageOver30Dto extends PSCoveredReportDto {
}
exports.ValidPSCoverageOver30Dto = ValidPSCoverageOver30Dto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['noofpscoveredover30_valid']),
    __metadata("design:type", String)
], ValidPSCoverageOver30Dto.prototype, "ps_covered", void 0);
// Response DTOs
class PSCoveredReportResponseDto {
    title;
    ps_covered_type;
    total_ps_covered;
    ps_list;
    applied_filters;
}
exports.PSCoveredReportResponseDto = PSCoveredReportResponseDto;
class PSCoveredItemDto {
    sr_no;
    ps_code;
    no_of_interviewers_worked;
    completed_interviews;
    valid_interviews;
    interviews_under_qc;
    rejected_interviews;
    interviewers;
}
exports.PSCoveredItemDto = PSCoveredItemDto;
class PSCoveredInterviewerDto {
    interviewer_id;
    full_interviews;
}
exports.PSCoveredInterviewerDto = PSCoveredInterviewerDto;
class PSCoveredFiltersDto {
    ps_covered;
    report_days;
    custom_date;
    custom_date_end;
    district_code;
    ac_code;
    pc_code;
    interviewer_id;
    supervisor_id;
    enumerator_id;
    mandal_id;
}
exports.PSCoveredFiltersDto = PSCoveredFiltersDto;
class PSCoveredTypeDto {
    value;
    label;
    description;
}
exports.PSCoveredTypeDto = PSCoveredTypeDto;
// Success Response DTO
class PSCoveredSuccessResponseDto {
    success = true;
    data;
    message;
    timestamp;
    requestId;
    constructor(data, message, requestId) {
        this.data = data;
        this.message = message;
        this.timestamp = new Date().toISOString();
        if (requestId) {
            this.requestId = requestId;
        }
    }
}
exports.PSCoveredSuccessResponseDto = PSCoveredSuccessResponseDto;
// Error Response DTO
class PSCoveredErrorResponseDto {
    success = false;
    message;
    timestamp;
    requestId;
    error;
    constructor(message, error, requestId) {
        this.message = message;
        this.timestamp = new Date().toISOString();
        if (error) {
            this.error = error;
        }
        if (requestId) {
            this.requestId = requestId;
        }
    }
}
exports.PSCoveredErrorResponseDto = PSCoveredErrorResponseDto;
