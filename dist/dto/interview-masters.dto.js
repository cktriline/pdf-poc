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
exports.InterviewAssignedListResponseDto = exports.InterviewAssignedListQueryDto = exports.InterviewAssignedItemDto = exports.InterviewMasterUpdateFormDto = exports.InterviewMasterUpdateResponseDto = exports.UserACAssignmentResultDto = exports.BulkACAssignmentResponseDto = exports.UserACAssignmentDto = exports.BulkACAssignmentDto = exports.SingleUserACAssignmentDto = exports.InterviewMasterACUpdateDto = exports.InterviewMasterUpdateDto = exports.InterviewMasterStatsDto = exports.InterviewMastersQueryDto = exports.InterviewMastersListResponseDto = exports.InterviewMasterDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for Interview Masters API responses
 */
class InterviewMasterDto {
    id;
    fullname;
    login_id;
    total_data_submitted;
    is_active;
    created_at;
    updated_at;
}
exports.InterviewMasterDto = InterviewMasterDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterDto.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewMasterDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], InterviewMasterDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], InterviewMasterDto.prototype, "total_data_submitted", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], InterviewMasterDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterDto.prototype, "created_at", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterDto.prototype, "updated_at", void 0);
/**
 * DTO for Interview Masters list response
 */
class InterviewMastersListResponseDto {
    total;
    page;
    limit;
    total_pages;
    data;
}
exports.InterviewMastersListResponseDto = InterviewMastersListResponseDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMastersListResponseDto.prototype, "total", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMastersListResponseDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMastersListResponseDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMastersListResponseDto.prototype, "total_pages", void 0);
/**
 * DTO for Interview Masters query parameters
 */
class InterviewMastersQueryDto {
    page = 1;
    limit = 20;
    search;
    is_active;
    login_id;
    fullname;
}
exports.InterviewMastersQueryDto = InterviewMastersQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], InterviewMastersQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], InterviewMastersQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewMastersQueryDto.prototype, "search", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Type)(() => Boolean),
    __metadata("design:type", Boolean)
], InterviewMastersQueryDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], InterviewMastersQueryDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewMastersQueryDto.prototype, "fullname", void 0);
/**
 * DTO for Interview Master statistics
 */
class InterviewMasterStatsDto {
    total_interviewers;
    active_interviewers;
    inactive_interviewers;
    total_data_submitted;
    average_data_per_interviewer;
}
exports.InterviewMasterStatsDto = InterviewMasterStatsDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterStatsDto.prototype, "total_interviewers", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterStatsDto.prototype, "active_interviewers", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterStatsDto.prototype, "inactive_interviewers", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterStatsDto.prototype, "total_data_submitted", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], InterviewMasterStatsDto.prototype, "average_data_per_interviewer", void 0);
/**
 * DTO for Interview Master update request
 */
class InterviewMasterUpdateDto {
    fullname;
    login_id;
    total_data_submitted;
    is_active;
    assigned_ac;
}
exports.InterviewMasterUpdateDto = InterviewMasterUpdateDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewMasterUpdateDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], InterviewMasterUpdateDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], InterviewMasterUpdateDto.prototype, "total_data_submitted", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], InterviewMasterUpdateDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], InterviewMasterUpdateDto.prototype, "assigned_ac", void 0);
/**
 * DTO for Interview Master AC assignment update (only assigned_ac required)
 */
class InterviewMasterACUpdateDto {
    assigned_ac;
}
exports.InterviewMasterACUpdateDto = InterviewMasterACUpdateDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], InterviewMasterACUpdateDto.prototype, "assigned_ac", void 0);
/**
 * DTO for single user AC assignment request
 */
class SingleUserACAssignmentDto {
    assigned_ac;
}
exports.SingleUserACAssignmentDto = SingleUserACAssignmentDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], SingleUserACAssignmentDto.prototype, "assigned_ac", void 0);
/**
 * DTO for bulk AC assignment request
 */
class BulkACAssignmentDto {
    user_assignments;
}
exports.BulkACAssignmentDto = BulkACAssignmentDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], BulkACAssignmentDto.prototype, "user_assignments", void 0);
/**
 * DTO for individual user AC assignment
 */
class UserACAssignmentDto {
    user_id;
    assigned_ac;
}
exports.UserACAssignmentDto = UserACAssignmentDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UserACAssignmentDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], UserACAssignmentDto.prototype, "assigned_ac", void 0);
/**
 * DTO for bulk AC assignment response
 */
class BulkACAssignmentResponseDto {
    total_processed;
    successful_assignments;
    failed_assignments;
    results;
}
exports.BulkACAssignmentResponseDto = BulkACAssignmentResponseDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], BulkACAssignmentResponseDto.prototype, "total_processed", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], BulkACAssignmentResponseDto.prototype, "successful_assignments", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], BulkACAssignmentResponseDto.prototype, "failed_assignments", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], BulkACAssignmentResponseDto.prototype, "results", void 0);
/**
 * DTO for individual user AC assignment result
 */
class UserACAssignmentResultDto {
    user_id;
    fullname;
    success;
    assigned_ac;
    error;
}
exports.UserACAssignmentResultDto = UserACAssignmentResultDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UserACAssignmentResultDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserACAssignmentResultDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UserACAssignmentResultDto.prototype, "success", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], UserACAssignmentResultDto.prototype, "assigned_ac", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UserACAssignmentResultDto.prototype, "error", void 0);
/**
 * DTO for Interview Master update response
 */
class InterviewMasterUpdateResponseDto {
    user_id;
    fullname;
    login_id;
    total_data_submitted;
    is_active;
    assigned_ac;
    updated_at;
}
exports.InterviewMasterUpdateResponseDto = InterviewMasterUpdateResponseDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterUpdateResponseDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateResponseDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateResponseDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterUpdateResponseDto.prototype, "total_data_submitted", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], InterviewMasterUpdateResponseDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], InterviewMasterUpdateResponseDto.prototype, "assigned_ac", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateResponseDto.prototype, "updated_at", void 0);
/**
 * DTO for Interview Master update form data (GET response)
 */
class InterviewMasterUpdateFormDto {
    user_id;
    fullname;
    login_id;
    total_data_submitted;
    is_active;
    assigned_ac;
    updated_at;
}
exports.InterviewMasterUpdateFormDto = InterviewMasterUpdateFormDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterUpdateFormDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateFormDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateFormDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewMasterUpdateFormDto.prototype, "total_data_submitted", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], InterviewMasterUpdateFormDto.prototype, "is_active", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], InterviewMasterUpdateFormDto.prototype, "assigned_ac", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewMasterUpdateFormDto.prototype, "updated_at", void 0);
/**
 * DTO for Interview Assigned List item
 */
class InterviewAssignedItemDto {
    user_id;
    fullname;
    login_id;
    assigned_ac;
}
exports.InterviewAssignedItemDto = InterviewAssignedItemDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewAssignedItemDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewAssignedItemDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], InterviewAssignedItemDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], InterviewAssignedItemDto.prototype, "assigned_ac", void 0);
/**
 * DTO for Interview Assigned List query parameters
 */
class InterviewAssignedListQueryDto {
    fullname;
    login_id;
    agency_name;
}
exports.InterviewAssignedListQueryDto = InterviewAssignedListQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewAssignedListQueryDto.prototype, "fullname", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    __metadata("design:type", String)
], InterviewAssignedListQueryDto.prototype, "login_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], InterviewAssignedListQueryDto.prototype, "agency_name", void 0);
/**
 * DTO for Interview Assigned List response
 */
class InterviewAssignedListResponseDto {
    total;
    data;
}
exports.InterviewAssignedListResponseDto = InterviewAssignedListResponseDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], InterviewAssignedListResponseDto.prototype, "total", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], InterviewAssignedListResponseDto.prototype, "data", void 0);
