"use strict";
/**
 * Project Setting DTOs
 * Data Transfer Objects for Project Setting API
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
exports.ProjectSettingDatesUpdateDto = exports.ProjectSettingSampleUpdateDto = exports.ProjectSettingInstanceUpdateDto = exports.ProjectSettingUpdateDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class ProjectSettingUpdateDto {
    form_id;
    project_name;
    pm_ids; // Comma-separated IDs like "1390,1392,1393"
    audio_qc_form_id;
    audio_re_qc_form_id;
    voice_broadcast_announcement_id;
}
exports.ProjectSettingUpdateDto = ProjectSettingUpdateDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingUpdateDto.prototype, "form_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingUpdateDto.prototype, "project_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingUpdateDto.prototype, "pm_ids", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingUpdateDto.prototype, "audio_qc_form_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingUpdateDto.prototype, "audio_re_qc_form_id", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingUpdateDto.prototype, "voice_broadcast_announcement_id", void 0);
class ProjectSettingInstanceUpdateDto {
    instance_loi;
    instance_audio1;
    instance_audio2;
    instance_audio3;
    quality_check_type;
}
exports.ProjectSettingInstanceUpdateDto = ProjectSettingInstanceUpdateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingInstanceUpdateDto.prototype, "instance_loi", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingInstanceUpdateDto.prototype, "instance_audio1", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingInstanceUpdateDto.prototype, "instance_audio2", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingInstanceUpdateDto.prototype, "instance_audio3", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProjectSettingInstanceUpdateDto.prototype, "quality_check_type", void 0);
class ProjectSettingSampleUpdateDto {
    total_sample;
    ac_sample;
    pollingstation_sample;
    enumerator_sample;
    female_quota;
    ps_cricle_radius;
}
exports.ProjectSettingSampleUpdateDto = ProjectSettingSampleUpdateDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "total_sample", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "ac_sample", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "pollingstation_sample", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "enumerator_sample", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "female_quota", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], ProjectSettingSampleUpdateDto.prototype, "ps_cricle_radius", void 0);
class ProjectSettingDatesUpdateDto {
    survey_start_date;
    survey_end_date;
}
exports.ProjectSettingDatesUpdateDto = ProjectSettingDatesUpdateDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (!value || value === '')
            return undefined;
        // Convert DD/MM/YYYY to YYYY-MM-DD format
        if (typeof value === 'string' && value.includes('/')) {
            const parts = value.split('/');
            if (parts.length === 3) {
                const [day, month, year] = parts;
                return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
            }
        }
        return value;
    }),
    __metadata("design:type", String)
], ProjectSettingDatesUpdateDto.prototype, "survey_start_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (!value || value === '')
            return undefined;
        // Convert DD/MM/YYYY to YYYY-MM-DD format
        if (typeof value === 'string' && value.includes('/')) {
            const parts = value.split('/');
            if (parts.length === 3) {
                const [day, month, year] = parts;
                return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
            }
        }
        return value;
    }),
    __metadata("design:type", String)
], ProjectSettingDatesUpdateDto.prototype, "survey_end_date", void 0);
