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
exports.BulkCasteDto = exports.CasteRecommendationsDto = exports.CasteFilterDto = exports.CasteNavigationDto = exports.CasteExportDto = exports.default = exports.CasteQueryDto = void 0;
require("reflect-metadata");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * Demographics Caste API DTOs
 * Data Transfer Objects with validation for caste-wise demographic analysis
 */
class CasteQueryDto {
    /**
     * Progress type - determines administrative level
     * 1 = PC, 2 = District, 3 = Zone, 4 = AC (default)
     */
    progress_type = 4;
    /**
     * PSU Code - search by specific code (AC/PC/District/Zone code)
     */
    psu_code;
    /**
     * PSU Name - search by name (AC/PC/District/Zone name)
     * Supports partial matching with LIKE operator
     */
    psu_name;
    /**
     * PSU Caste Met - filter by caste coverage status
     * 1 = First Caste Not Met (rank 1 caste with difference <= 0)
     * 2 = Second Caste Not Met (rank 2 caste with difference <= 0)
     * 3 = Third Caste Not Met (rank 3 caste with difference <= 0)
     */
    psu_caste_met;
    /**
     * Progress page - auto-generated page identifier based on progress_type
     * This is typically set automatically by the service layer
     */
    progress_page;
}
exports.CasteQueryDto = CasteQueryDto;
exports.default = CasteQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Progress type must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3, 4], { message: 'Progress type must be 1 (PC), 2 (District), 3 (Zone), or 4 (AC)' }),
    __metadata("design:type", Number)
], CasteQueryDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'PSU code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'PSU code must be at least 1' }),
    __metadata("design:type", Number)
], CasteQueryDto.prototype, "psu_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'PSU name must be a string' }),
    (0, class_validator_1.Length)(1, 255, { message: 'PSU name must be between 1 and 255 characters' }),
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    __metadata("design:type", String)
], CasteQueryDto.prototype, "psu_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'PSU caste met must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3], { message: 'PSU caste met must be 1 (First Caste Not Met), 2 (Second Caste Not Met), or 3 (Third Caste Not Met)' }),
    __metadata("design:type", Number)
], CasteQueryDto.prototype, "psu_caste_met", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Progress page must be a string' }),
    (0, class_validator_1.IsIn)(['ac', 'pc', 'district', 'zone'], { message: 'Progress page must be ac, pc, district, or zone' }),
    __metadata("design:type", String)
], CasteQueryDto.prototype, "progress_page", void 0);
/**
 * DTO for caste export functionality
 */
class CasteExportDto extends CasteQueryDto {
    /**
     * Export format
     */
    format = 'csv';
}
exports.CasteExportDto = CasteExportDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Format must be a string' }),
    (0, class_validator_1.IsIn)(['csv', 'excel'], { message: 'Format must be csv or excel' }),
    __metadata("design:type", String)
], CasteExportDto.prototype, "format", void 0);
/**
 * DTO for caste navigation tiles
 */
class CasteNavigationDto {
    /**
     * Include counts in navigation tiles
     */
    include_counts = true;
}
exports.CasteNavigationDto = CasteNavigationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    __metadata("design:type", Boolean)
], CasteNavigationDto.prototype, "include_counts", void 0);
/**
 * DTO for caste filter combinations
 */
class CasteFilterDto {
    /**
     * Progress type
     */
    progress_type;
    /**
     * Multiple caste met filters
     */
    caste_met_filters;
    /**
     * Minimum coverage threshold
     */
    min_coverage;
    /**
     * Maximum coverage threshold
     */
    max_coverage;
}
exports.CasteFilterDto = CasteFilterDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Progress type must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3, 4], { message: 'Progress type must be 1 (PC), 2 (District), 3 (Zone), or 4 (AC)' }),
    __metadata("design:type", Number)
], CasteFilterDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (Array.isArray(value))
            return value;
        if (typeof value === 'string')
            return value.split(',').map(Number);
        return [value];
    }),
    (0, class_validator_1.IsInt)({ each: true, message: 'Each caste met filter must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3], { each: true, message: 'Each caste met filter must be 1, 2, or 3' }),
    __metadata("design:type", Array)
], CasteFilterDto.prototype, "caste_met_filters", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Minimum coverage must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Minimum coverage must be at least 0' }),
    (0, class_validator_1.Max)(100, { message: 'Minimum coverage must be at most 100' }),
    __metadata("design:type", Number)
], CasteFilterDto.prototype, "min_coverage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Maximum coverage must be an integer' }),
    (0, class_validator_1.Min)(0, { message: 'Maximum coverage must be at least 0' }),
    (0, class_validator_1.Max)(100, { message: 'Maximum coverage must be at most 100' }),
    __metadata("design:type", Number)
], CasteFilterDto.prototype, "max_coverage", void 0);
/**
 * DTO for caste recommendations
 */
class CasteRecommendationsDto {
    /**
     * Entity type and code for recommendations
     */
    progress_type;
    entity_code;
    /**
     * Priority level for recommendations
     */
    priority = 'all';
    /**
     * Maximum number of recommendations
     */
    limit = 10;
}
exports.CasteRecommendationsDto = CasteRecommendationsDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Progress type must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3, 4], { message: 'Progress type must be 1 (PC), 2 (District), 3 (Zone), or 4 (AC)' }),
    __metadata("design:type", Number)
], CasteRecommendationsDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Entity code must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Entity code must be at least 1' }),
    __metadata("design:type", Number)
], CasteRecommendationsDto.prototype, "entity_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Priority must be a string' }),
    (0, class_validator_1.IsIn)(['high', 'medium', 'low', 'all'], { message: 'Priority must be high, medium, low, or all' }),
    __metadata("design:type", String)
], CasteRecommendationsDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Limit must be an integer' }),
    (0, class_validator_1.Min)(1, { message: 'Limit must be at least 1' }),
    (0, class_validator_1.Max)(20, { message: 'Limit must be at most 20' }),
    __metadata("design:type", Number)
], CasteRecommendationsDto.prototype, "limit", void 0);
/**
 * DTO for bulk caste operations
 */
class BulkCasteDto {
    /**
     * Entity codes for bulk operations
     */
    entity_codes;
    /**
     * Progress type for bulk operation
     */
    progress_type;
    /**
     * Operation type
     */
    operation;
}
exports.BulkCasteDto = BulkCasteDto;
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => {
        if (Array.isArray(value))
            return value;
        if (typeof value === 'string')
            return value.split(',').map(Number);
        return [value];
    }),
    (0, class_validator_1.IsInt)({ each: true, message: 'Each entity code must be an integer' }),
    (0, class_validator_1.Min)(1, { each: true, message: 'Each entity code must be at least 1' }),
    __metadata("design:type", Array)
], BulkCasteDto.prototype, "entity_codes", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Progress type must be an integer' }),
    (0, class_validator_1.IsIn)([1, 2, 3, 4], { message: 'Progress type must be 1 (PC), 2 (District), 3 (Zone), or 4 (AC)' }),
    __metadata("design:type", Number)
], BulkCasteDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Operation must be a string' }),
    (0, class_validator_1.IsIn)(['export', 'analyze', 'compare'], { message: 'Operation must be export, analyze, or compare' }),
    __metadata("design:type", String)
], BulkCasteDto.prototype, "operation", void 0);
