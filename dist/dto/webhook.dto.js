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
exports.CallReportQueryDto = exports.CallReportFiltersDto = exports.WebhookResponseDto = exports.DeepcallWebhookPayloadDto = exports.CliArrayDto = exports.RecordingDto = exports.NumberHistoryDetailDto = exports.AgentHistoryDetailDto = exports.CreditsUsedDto = exports.CallTypeDto = exports.CallStatusDto = exports.WebhookVerificationDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * DTO for webhook verification request
 */
class WebhookVerificationDto {
    verification;
}
exports.WebhookVerificationDto = WebhookVerificationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WebhookVerificationDto.prototype, "verification", void 0);
/**
 * DTO for call status validation
 */
class CallStatusDto {
    callStatus;
}
exports.CallStatusDto = CallStatusDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(3),
    (0, class_validator_1.Max)(19),
    __metadata("design:type", Number)
], CallStatusDto.prototype, "callStatus", void 0);
/**
 * DTO for call type validation
 */
class CallTypeDto {
    cType;
}
exports.CallTypeDto = CallTypeDto;
__decorate([
    (0, class_validator_1.IsEnum)(['IBD', 'OBD', 'CTC', 'QC']),
    __metadata("design:type", String)
], CallTypeDto.prototype, "cType", void 0);
/**
 * DTO for credits used validation
 */
class CreditsUsedDto {
    freeHit;
    paidHit;
    amount;
}
exports.CreditsUsedDto = CreditsUsedDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreditsUsedDto.prototype, "freeHit", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreditsUsedDto.prototype, "paidHit", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreditsUsedDto.prototype, "amount", void 0);
/**
 * DTO for agent history detail validation
 */
class AgentHistoryDetailDto {
    CTC;
    agentId;
    groupId;
    status;
    recording;
    ping;
    agentNumber;
    visitId;
    nodeId;
    totalRingDuration;
    totalHoldDuration;
    talkDuration;
    talkSTime;
    talkETime;
    answerSTime;
    answerETime;
    answerDuration;
    cli;
    retry;
}
exports.AgentHistoryDetailDto = AgentHistoryDetailDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "CTC", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "agentId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "groupId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['answered', 'failed']),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "recording", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['direct', 'forward']),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "ping", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "agentNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "visitId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "nodeId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "totalRingDuration", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "totalHoldDuration", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "talkDuration", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "talkSTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "talkETime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "answerSTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "answerETime", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "answerDuration", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AgentHistoryDetailDto.prototype, "cli", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AgentHistoryDetailDto.prototype, "retry", void 0);
/**
 * DTO for number history detail validation
 */
class NumberHistoryDetailDto {
    CTC;
    status;
    recording;
    ping;
    number;
    visitId;
    nodeId;
    totalRingDuration;
    totalHoldDuration;
    talkDuration;
    talkSTime;
    talkETime;
    answerSTime;
    answerETime;
    answerDuration;
    cli;
    retry;
}
exports.NumberHistoryDetailDto = NumberHistoryDetailDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "CTC", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['answered', 'failed']),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "recording", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['direct', 'forward']),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "ping", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "number", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "visitId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "nodeId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NumberHistoryDetailDto.prototype, "totalRingDuration", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NumberHistoryDetailDto.prototype, "totalHoldDuration", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NumberHistoryDetailDto.prototype, "talkDuration", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "talkSTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "talkETime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "answerSTime", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "answerETime", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NumberHistoryDetailDto.prototype, "answerDuration", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], NumberHistoryDetailDto.prototype, "cli", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], NumberHistoryDetailDto.prototype, "retry", void 0);
/**
 * DTO for recording validation
 */
class RecordingDto {
    nodeid;
    visitId;
    file;
    time;
}
exports.RecordingDto = RecordingDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordingDto.prototype, "nodeid", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordingDto.prototype, "visitId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordingDto.prototype, "file", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordingDto.prototype, "time", void 0);
/**
 * DTO for CLI array validation
 */
class CliArrayDto {
    customer;
}
exports.CliArrayDto = CliArrayDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], CliArrayDto.prototype, "customer", void 0);
/**
 * DTO for complete Deepcall webhook payload validation
 */
class DeepcallWebhookPayloadDto {
    callId;
    callStatus;
    cType;
    DID;
    campId;
    userId;
    // Time fields
    ivrSTime;
    ivrETime;
    ivrDuration;
    firstAnswerTime;
    lastHangupTime;
    lastFirstDuration;
    talkDuration;
    custAnswerSTime;
    custAnswerETime;
    custAnswerDuration;
    agentOnCallDuration;
    totalHoldDuration;
    // Call participants
    cNumber;
    masterNumCTC;
    masterAgent;
    masterAgentNumber;
    masterGroupId;
    firstAttended;
    // Call flow & control
    ivrExecuteFlow;
    HangupBySourceDetected;
    forward;
    // Credits & resources
    totalCreditsUsed;
    ivrIdArr;
    // Agent and number history
    aH;
    aAnsH;
    aHDetail;
    nH;
    nHDetail;
    // Recordings and CLI
    recordings;
    cliArr;
}
exports.DeepcallWebhookPayloadDto = DeepcallWebhookPayloadDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "callId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(3),
    (0, class_validator_1.Max)(19),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "callStatus", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['IBD', 'OBD', 'CTC', 'QC']),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "cType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "DID", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "campId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "ivrSTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "ivrETime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "ivrDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "firstAnswerTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "lastHangupTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "lastFirstDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "talkDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "custAnswerSTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "custAnswerETime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "custAnswerDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "agentOnCallDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "totalHoldDuration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "cNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "masterNumCTC", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "masterAgent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "masterAgentNumber", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "masterGroupId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['customer', 'agent']),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "firstAttended", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "ivrExecuteFlow", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(1),
    __metadata("design:type", Number)
], DeepcallWebhookPayloadDto.prototype, "HangupBySourceDetected", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' ? 'true' : 'false'),
    __metadata("design:type", String)
], DeepcallWebhookPayloadDto.prototype, "forward", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CreditsUsedDto),
    __metadata("design:type", CreditsUsedDto)
], DeepcallWebhookPayloadDto.prototype, "totalCreditsUsed", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "ivrIdArr", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "aH", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNumber)({}, { each: true }),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "aAnsH", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AgentHistoryDetailDto),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "aHDetail", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "nH", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => NumberHistoryDetailDto),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "nHDetail", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RecordingDto),
    __metadata("design:type", Array)
], DeepcallWebhookPayloadDto.prototype, "recordings", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CliArrayDto),
    __metadata("design:type", CliArrayDto)
], DeepcallWebhookPayloadDto.prototype, "cliArr", void 0);
/**
 * DTO for webhook response
 */
class WebhookResponseDto {
    success;
    message;
    timestamp;
    data;
}
exports.WebhookResponseDto = WebhookResponseDto;
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WebhookResponseDto.prototype, "success", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "timestamp", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], WebhookResponseDto.prototype, "data", void 0);
/**
 * DTO for call report filters
 */
class CallReportFiltersDto {
    callId;
    callStatus;
    cType;
    userId;
    campaignId;
    dateFrom;
    dateTo;
    masterAgent;
    page = 1;
    limit = 10;
}
exports.CallReportFiltersDto = CallReportFiltersDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CallReportFiltersDto.prototype, "callId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(3),
    (0, class_validator_1.Max)(19),
    __metadata("design:type", Number)
], CallReportFiltersDto.prototype, "callStatus", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['IBD', 'OBD', 'CTC', 'QC']),
    __metadata("design:type", String)
], CallReportFiltersDto.prototype, "cType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CallReportFiltersDto.prototype, "userId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CallReportFiltersDto.prototype, "campaignId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CallReportFiltersDto.prototype, "dateFrom", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CallReportFiltersDto.prototype, "dateTo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CallReportFiltersDto.prototype, "masterAgent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CallReportFiltersDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], CallReportFiltersDto.prototype, "limit", void 0);
/**
 * DTO for call report query parameters
 */
class CallReportQueryDto {
    call_id;
    call_status;
    call_type;
    user_id;
    campaign_id;
    date_from;
    date_to;
    master_agent;
    page = 1;
    limit = 10;
    sort_by = 'created_at';
    sort_order = 'DESC';
}
exports.CallReportQueryDto = CallReportQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "call_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CallReportQueryDto.prototype, "call_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['IBD', 'OBD', 'CTC', 'QC']),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "call_type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CallReportQueryDto.prototype, "campaign_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "date_from", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "date_to", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], CallReportQueryDto.prototype, "master_agent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CallReportQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(100),
    __metadata("design:type", Number)
], CallReportQueryDto.prototype, "limit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "sort_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['ASC', 'DESC']),
    __metadata("design:type", String)
], CallReportQueryDto.prototype, "sort_order", void 0);
