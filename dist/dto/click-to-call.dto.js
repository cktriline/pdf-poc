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
exports.BulkClickToCallResponseDto = exports.BulkClickToCallDto = exports.PhoneValidationResponseDto = exports.PhoneValidationDto = exports.CallHistoryRecordDto = exports.ClickToCallStatsDto = exports.ClickToCallResponseDto = exports.ClickToCallQueryDto = exports.ClickToCallWithTypesDto = exports.ClickToCallDto = void 0;
const class_validator_1 = require("class-validator");
/**
 * DTO for Click-to-Call request validation (phone numbers)
 */
class ClickToCallDto {
    from;
    to;
}
exports.ClickToCallDto = ClickToCallDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'From phone number is required' }),
    (0, class_validator_1.MinLength)(10, { message: 'From phone number must be at least 10 digits' }),
    (0, class_validator_1.MaxLength)(15, { message: 'From phone number must not exceed 15 digits' }),
    (0, class_validator_1.Matches)(/^[\+]?[1-9][\d]{0,14}$/, { message: 'Invalid from phone number format' }),
    __metadata("design:type", String)
], ClickToCallDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'To phone number is required' }),
    (0, class_validator_1.MinLength)(10, { message: 'To phone number must be at least 10 digits' }),
    (0, class_validator_1.MaxLength)(15, { message: 'To phone number must not exceed 15 digits' }),
    (0, class_validator_1.Matches)(/^[\+]?[1-9][\d]{0,14}$/, { message: 'Invalid to phone number format' }),
    __metadata("design:type", String)
], ClickToCallDto.prototype, "to", void 0);
/**
 * DTO for Click-to-Call request validation (with types)
 */
class ClickToCallWithTypesDto {
    from;
    to;
    fromType;
    toType;
}
exports.ClickToCallWithTypesDto = ClickToCallWithTypesDto;
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'From must be a valid number' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'From is required' }),
    __metadata("design:type", Number)
], ClickToCallWithTypesDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'To must be a valid number' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'To is required' }),
    __metadata("design:type", Number)
], ClickToCallWithTypesDto.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['phone', 'agent', 'group'], { message: 'fromType must be phone, agent, or group' }),
    __metadata("design:type", String)
], ClickToCallWithTypesDto.prototype, "fromType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['phone', 'agent', 'group'], { message: 'toType must be phone, agent, or group' }),
    __metadata("design:type", String)
], ClickToCallWithTypesDto.prototype, "toType", void 0);
/**
 * DTO for Click-to-Call query parameters
 */
class ClickToCallQueryDto {
    from;
    to;
    status;
    date_from;
    date_to;
    user_id;
    page;
    limit;
    sort_by = 'timestamp';
    sort_order = 'DESC';
}
exports.ClickToCallQueryDto = ClickToCallQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "sort_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ClickToCallQueryDto.prototype, "sort_order", void 0);
/**
 * DTO for Click-to-Call response
 */
class ClickToCallResponseDto {
    success;
    message;
    data;
    error;
}
exports.ClickToCallResponseDto = ClickToCallResponseDto;
/**
 * DTO for Click-to-Call statistics
 */
class ClickToCallStatsDto {
    totalCalls;
    successfulCalls;
    failedCalls;
    successRate;
    averageResponseTime;
    lastCallTime;
}
exports.ClickToCallStatsDto = ClickToCallStatsDto;
/**
 * DTO for Call history record
 */
class CallHistoryRecordDto {
    id;
    callId;
    from;
    to;
    status;
    responseTime;
    errorMessage;
    errorCode;
    timestamp;
    userId;
    userAgent;
    ipAddress;
}
exports.CallHistoryRecordDto = CallHistoryRecordDto;
/**
 * DTO for Phone number validation
 */
class PhoneValidationDto {
    phone;
}
exports.PhoneValidationDto = PhoneValidationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Phone number is required' }),
    (0, class_validator_1.MinLength)(10, { message: 'Phone number must be at least 10 digits' }),
    (0, class_validator_1.MaxLength)(15, { message: 'Phone number must not exceed 15 digits' }),
    (0, class_validator_1.Matches)(/^[\+]?[1-9][\d]{0,14}$/, { message: 'Invalid phone number format' }),
    __metadata("design:type", String)
], PhoneValidationDto.prototype, "phone", void 0);
/**
 * DTO for Phone validation response
 */
class PhoneValidationResponseDto {
    isValid;
    formatted;
    error;
}
exports.PhoneValidationResponseDto = PhoneValidationResponseDto;
/**
 * DTO for Bulk Click-to-Call request
 */
class BulkClickToCallDto {
    calls;
}
exports.BulkClickToCallDto = BulkClickToCallDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Calls array is required' }),
    __metadata("design:type", Array)
], BulkClickToCallDto.prototype, "calls", void 0);
/**
 * DTO for Bulk Click-to-Call response
 */
class BulkClickToCallResponseDto {
    success;
    message;
    data;
    error;
}
exports.BulkClickToCallResponseDto = BulkClickToCallResponseDto;
