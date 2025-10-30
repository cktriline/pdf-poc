"use strict";
/**
 * Basic Demographics API DTOs
 * Based on basic_demographic.md documentation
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
exports.BasicDemographicsDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class BasicDemographicsDto {
    progress_type; // 1=PC, 2=District, 3=Zone, 4=AC (default: 4)
    progress_sub_type; // For drill-down navigation
    psu_code; // Search by specific code
    psu_name; // Search by name
    progress_sub_type_label; // Auto-generated label
    progress_page; // Auto-generated page identifier
    // Demographic filter parameters
    gender_met; // 1=Low Female Coverage
    locality_met; // 1=Low Urban Coverage
    religion_met; // 1=Low Muslim Coverage
    social_category_met; // 1=Low G+O+E, 2=Low SC, 3=Low ST
    age_met; // 1=Low 18-24, 2=Low 25-34, 3=Low 35-50, 4=Low 50+
}
exports.BasicDemographicsDto = BasicDemographicsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1, 2, 3, 4]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "progress_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BasicDemographicsDto.prototype, "progress_sub_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BasicDemographicsDto.prototype, "psu_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BasicDemographicsDto.prototype, "psu_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BasicDemographicsDto.prototype, "progress_sub_type_label", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BasicDemographicsDto.prototype, "progress_page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "gender_met", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "locality_met", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "religion_met", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1, 2, 3]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "social_category_met", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ? parseInt(value) : undefined),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsIn)([1, 2, 3, 4]),
    __metadata("design:type", Number)
], BasicDemographicsDto.prototype, "age_met", void 0);
