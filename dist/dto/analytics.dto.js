"use strict";
/**
 * Analytics DTOs (Data Transfer Objects)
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
exports.AgencyListDto = exports.ACListForDropdownDto = exports.ErrorResponseDto = exports.SuccessResponseDto = exports.BroadcastLogDto = exports.BroadcastLogDetailDto = exports.SupervisorListDto = exports.InterviewersListDto = exports.QualityReportStatusListDto = exports.ReportLevelDto = exports.ReportDaysDto = exports.QuestionTypeSettingDto = exports.ProjectThemeSettingDto = exports.SurveyDatesSettingDto = exports.SampleSizeSettingDto = exports.CasteWiseDemographicDto = exports.SocialCategoryWiseDemographicDto = exports.ReligionWiseDemographicDto = exports.AgeWiseDemographicDto = exports.GenderWiseDemographicDto = exports.FilterOptionsDto = exports.PollingStationDataDto = exports.InterviewDetailDto = exports.GPSMapDataDto = exports.CombinedQCReportDto = exports.ReQCFailReportDto = exports.QCFailReportDto = exports.SampleStatisticsDto = exports.SurveyDatesDto = exports.PollingStationsProgressDto = exports.ACProgressDto = exports.StatusBreakdownDto = exports.DashboardOverviewDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
// Dashboard DTOs
class DashboardOverviewDto {
    test;
}
exports.DashboardOverviewDto = DashboardOverviewDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DashboardOverviewDto.prototype, "test", void 0);
class StatusBreakdownDto {
    test;
}
exports.StatusBreakdownDto = StatusBreakdownDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], StatusBreakdownDto.prototype, "test", void 0);
class ACProgressDto {
    min_sample_per_ac = 10;
    ac_sample = 150;
}
exports.ACProgressDto = ACProgressDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], ACProgressDto.prototype, "min_sample_per_ac", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], ACProgressDto.prototype, "ac_sample", void 0);
class PollingStationsProgressDto {
    ps_sample = 15;
}
exports.PollingStationsProgressDto = PollingStationsProgressDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], PollingStationsProgressDto.prototype, "ps_sample", void 0);
class SurveyDatesDto {
}
exports.SurveyDatesDto = SurveyDatesDto;
class SampleStatisticsDto {
}
exports.SampleStatisticsDto = SampleStatisticsDto;
// QC DTOs
class QCFailReportDto {
    agency_id = 1;
    ac_code;
    ps_code;
    interviewer_id;
    start_date;
    end_date;
}
exports.QCFailReportDto = QCFailReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QCFailReportDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], QCFailReportDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QCFailReportDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QCFailReportDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QCFailReportDto.prototype, "start_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QCFailReportDto.prototype, "end_date", void 0);
class ReQCFailReportDto {
    agency_id = 1;
    ac_code;
    ps_code;
    interviewer_id;
    start_date;
    end_date;
}
exports.ReQCFailReportDto = ReQCFailReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], ReQCFailReportDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], ReQCFailReportDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReQCFailReportDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReQCFailReportDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReQCFailReportDto.prototype, "start_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ReQCFailReportDto.prototype, "end_date", void 0);
class CombinedQCReportDto {
    agency_id = 1;
    ac_code;
    ps_code;
    interviewer_id;
    start_date;
    end_date;
}
exports.CombinedQCReportDto = CombinedQCReportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CombinedQCReportDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CombinedQCReportDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CombinedQCReportDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CombinedQCReportDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CombinedQCReportDto.prototype, "start_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CombinedQCReportDto.prototype, "end_date", void 0);
// GPS DTOs
class GPSMapDataDto {
    interview_date;
    ac_code;
    ps_code;
    interviewer_id;
    status;
    server_id;
    agency_id = 1;
    limit = 2000;
}
exports.GPSMapDataDto = GPSMapDataDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GPSMapDataDto.prototype, "interview_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(1000),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "ps_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GPSMapDataDto.prototype, "interviewer_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "server_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(10000),
    __metadata("design:type", Number)
], GPSMapDataDto.prototype, "limit", void 0);
class InterviewDetailDto {
    server_id;
    f_id;
}
exports.InterviewDetailDto = InterviewDetailDto;
class PollingStationDataDto {
    ac_code;
    ps_code;
}
exports.PollingStationDataDto = PollingStationDataDto;
class FilterOptionsDto {
    agency_id = 1;
    ac_code;
}
exports.FilterOptionsDto = FilterOptionsDto;
// Demographic DTOs
class GenderWiseDemographicDto {
}
exports.GenderWiseDemographicDto = GenderWiseDemographicDto;
class AgeWiseDemographicDto {
}
exports.AgeWiseDemographicDto = AgeWiseDemographicDto;
class ReligionWiseDemographicDto {
}
exports.ReligionWiseDemographicDto = ReligionWiseDemographicDto;
class SocialCategoryWiseDemographicDto {
}
exports.SocialCategoryWiseDemographicDto = SocialCategoryWiseDemographicDto;
class CasteWiseDemographicDto {
}
exports.CasteWiseDemographicDto = CasteWiseDemographicDto;
// Reports DTOs are now in separate reports.dto.ts file
// Settings DTOs
class SampleSizeSettingDto {
}
exports.SampleSizeSettingDto = SampleSizeSettingDto;
class SurveyDatesSettingDto {
}
exports.SurveyDatesSettingDto = SurveyDatesSettingDto;
class ProjectThemeSettingDto {
}
exports.ProjectThemeSettingDto = ProjectThemeSettingDto;
class QuestionTypeSettingDto {
}
exports.QuestionTypeSettingDto = QuestionTypeSettingDto;
class ReportDaysDto {
}
exports.ReportDaysDto = ReportDaysDto;
class ReportLevelDto {
}
exports.ReportLevelDto = ReportLevelDto;
class QualityReportStatusListDto {
}
exports.QualityReportStatusListDto = QualityReportStatusListDto;
class InterviewersListDto {
    report_days;
}
exports.InterviewersListDto = InterviewersListDto;
class SupervisorListDto {
    report_days;
}
exports.SupervisorListDto = SupervisorListDto;
class BroadcastLogDetailDto {
}
exports.BroadcastLogDetailDto = BroadcastLogDetailDto;
class BroadcastLogDto {
}
exports.BroadcastLogDto = BroadcastLogDto;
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
class ACListForDropdownDto {
    agency_id;
}
exports.ACListForDropdownDto = ACListForDropdownDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseInt(value)),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ACListForDropdownDto.prototype, "agency_id", void 0);
class AgencyListDto {
}
exports.AgencyListDto = AgencyListDto;
