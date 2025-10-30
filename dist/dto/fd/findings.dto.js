"use strict";
/**
 * Findings API DTOs
 * Based on finding_api.md documentation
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
exports.ChartDataDto = exports.VoteShareEstimatesDto = exports.FindingsDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class FindingsDto {
    /**
     * Findings page type
     */
    page_name;
    /**
     * Geographic level filtering
     */
    progress_type;
    /**
     * Weight type for calculations
     */
    weight_type;
    /**
     * Assembly Constituency code for AC level filtering
     */
    ac_code;
    /**
     * Parliamentary Constituency code for PC level filtering
     */
    pc_code;
    /**
     * District code for district level filtering
     */
    district_code;
    /**
     * Zone code for zone level filtering
     */
    zone_code;
    /**
     * Question ID for chart data
     */
    question_id;
    /**
     * Chart ID for specific chart type
     */
    chart_id;
    /**
     * Demographic filter query
     */
    demographic_filter;
    /**
     * Page number for pagination (1-based)
     */
    page;
    /**
     * Number of records per page
     */
    per_page;
}
exports.FindingsDto = FindingsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['vote-share-estimates', 'gain-and-losses', 'second-choice', 'approval-ratings', 'wisdom-of-crowds'], {
        message: 'Page name must be one of: vote-share-estimates, gain-and-losses, second-choice, approval-ratings, wisdom-of-crowds'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "page_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ac', 'pc', 'district', 'zone'], {
        message: 'Progress type must be one of: ac, pc, district, zone'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['nonweight', 'weight_demographic', 'weight_voteshare'], {
        message: 'Weight type must be one of: nonweight, weight_demographic, weight_voteshare'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "weight_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'PC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'PC code must be at least 1' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'District code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'District code must be at least 1' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Zone code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Zone code must be at least 1' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "zone_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "question_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "chart_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], FindingsDto.prototype, "demographic_filter", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Per page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Per page must be at least 1' }),
    (0, class_validator_1.Max)(1000, { message: 'Per page cannot exceed 1000' }),
    __metadata("design:type", Number)
], FindingsDto.prototype, "per_page", void 0);
/**
 * DTO for Chart Data parameters
 */
class VoteShareEstimatesDto {
    /**
     * Geographic level filtering
     */
    progress_type;
    /**
     * Assembly Constituency code for AC level filtering
     */
    ac_code;
    /**
     * Parliamentary Constituency code for PC level filtering
     */
    pc_code;
    /**
     * District code for district level filtering
     */
    district_code;
    /**
     * Zone code for zone level filtering
     */
    zone_code;
    /**
     * Page number for pagination
     */
    page;
    /**
     * Records per page
     */
    per_page;
}
exports.VoteShareEstimatesDto = VoteShareEstimatesDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ac', 'pc', 'district', 'zone'], {
        message: 'Progress type must be one of: ac, pc, district, zone'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], VoteShareEstimatesDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'PC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'PC code must be at least 1' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "pc_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'District code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'District code must be at least 1' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "district_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Zone code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Zone code must be at least 1' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "zone_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Page must be at least 1' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Per page must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Per page must be at least 1' }),
    (0, class_validator_1.Max)(1000, { message: 'Per page cannot exceed 1000' }),
    __metadata("design:type", Number)
], VoteShareEstimatesDto.prototype, "per_page", void 0);
class ChartDataDto {
    /**
     * Question ID for chart data (required)
     */
    question_id;
    /**
     * Chart ID for specific chart type (required)
     */
    chart_id;
    /**
     * Weight type for calculations
     */
    weight_type;
    /**
     * Demographic filter query
     */
    demographic_filter;
    /**
     * Assembly Constituency code for filtering
     */
    ac_code;
}
exports.ChartDataDto = ChartDataDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], ChartDataDto.prototype, "question_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], ChartDataDto.prototype, "chart_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['nonweight', 'weight_demographic', 'weight_voteshare'], {
        message: 'Weight type must be one of: nonweight, weight_demographic, weight_voteshare'
    }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], ChartDataDto.prototype, "weight_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], ChartDataDto.prototype, "demographic_filter", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'AC code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'AC code must be at least 1' }),
    __metadata("design:type", Number)
], ChartDataDto.prototype, "ac_code", void 0);
