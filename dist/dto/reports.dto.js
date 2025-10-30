"use strict";
/**
 * Reports DTOs (Data Transfer Objects)
 * PRIMARY USED IN PMT DASHBOARD - Request/Response validation and transformation for reports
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
exports.ErrorResponseDto = exports.SuccessResponseDto = exports.InterviewerQualityReportDto = exports.PollingStationQualityReportDto = exports.PCQualityReportDto = exports.ACQualityReportDto = exports.InterviewerPerformanceReportDto = exports.PollingStationPerformanceReportDto = exports.PCPerformanceReportDto = exports.PerformanceReportDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
// Performance Report DTOs
class PerformanceReportDto {
    report_level = 'ac';
    report_days;
    type;
    level;
    custom_date;
    custom_date_end;
    ac_code;
}
exports.PerformanceReportDto = PerformanceReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ac', 'pc', 'polingstation', 'interviewer']),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "report_level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['all', 'today', 'yesterday', 'dby', 'l3', 'l7', 'l15', 'currentmonth', 'custom']),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "report_days", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['performance', 'quality']),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ac', 'pc', 'polingstation', 'interviewer']),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? new Date(value).toISOString().split('T')[0] : undefined),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "custom_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? new Date(value).toISOString().split('T')[0] : undefined),
    __metadata("design:type", String)
], PerformanceReportDto.prototype, "custom_date_end", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], PerformanceReportDto.prototype, "ac_code", void 0);
// PC Level Performance Report DTO
class PCPerformanceReportDto extends PerformanceReportDto {
    type = 'performance';
    level = 'pc';
}
exports.PCPerformanceReportDto = PCPerformanceReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['performance', 'quality']),
    __metadata("design:type", String)
], PCPerformanceReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['pc']),
    __metadata("design:type", String)
], PCPerformanceReportDto.prototype, "level", void 0);
// Polling Station Level Performance Report DTO
class PollingStationPerformanceReportDto extends PerformanceReportDto {
    type = 'performance';
    level = 'polingstation';
}
exports.PollingStationPerformanceReportDto = PollingStationPerformanceReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['performance', 'quality']),
    __metadata("design:type", String)
], PollingStationPerformanceReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['polingstation']),
    __metadata("design:type", String)
], PollingStationPerformanceReportDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], PollingStationPerformanceReportDto.prototype, "ac_code", void 0);
// Interviewer Level Performance Report DTO
class InterviewerPerformanceReportDto extends PerformanceReportDto {
    type = 'performance';
    level = 'interviewer';
}
exports.InterviewerPerformanceReportDto = InterviewerPerformanceReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['performance', 'quality']),
    __metadata("design:type", String)
], InterviewerPerformanceReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['interviewer']),
    __metadata("design:type", String)
], InterviewerPerformanceReportDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], InterviewerPerformanceReportDto.prototype, "ac_code", void 0);
// Quality Report DTOs
class ACQualityReportDto extends PerformanceReportDto {
    type = 'quality';
    level = 'ac';
}
exports.ACQualityReportDto = ACQualityReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['quality']),
    __metadata("design:type", String)
], ACQualityReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ac']),
    __metadata("design:type", String)
], ACQualityReportDto.prototype, "level", void 0);
class PCQualityReportDto extends PerformanceReportDto {
    type = 'quality';
    level = 'pc';
}
exports.PCQualityReportDto = PCQualityReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['quality']),
    __metadata("design:type", String)
], PCQualityReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['pc']),
    __metadata("design:type", String)
], PCQualityReportDto.prototype, "level", void 0);
class PollingStationQualityReportDto extends PerformanceReportDto {
    type = 'quality';
    level = 'polingstation';
}
exports.PollingStationQualityReportDto = PollingStationQualityReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['quality']),
    __metadata("design:type", String)
], PollingStationQualityReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['polingstation']),
    __metadata("design:type", String)
], PollingStationQualityReportDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], PollingStationQualityReportDto.prototype, "ac_code", void 0);
class InterviewerQualityReportDto extends PerformanceReportDto {
    type = 'quality';
    level = 'interviewer';
}
exports.InterviewerQualityReportDto = InterviewerQualityReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['quality']),
    __metadata("design:type", String)
], InterviewerQualityReportDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['interviewer']),
    __metadata("design:type", String)
], InterviewerQualityReportDto.prototype, "level", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], InterviewerQualityReportDto.prototype, "ac_code", void 0);
// Reject Report DTOs
// Response DTOs
class SuccessResponseDto {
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
exports.SuccessResponseDto = SuccessResponseDto;
class ErrorResponseDto {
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
exports.ErrorResponseDto = ErrorResponseDto;
