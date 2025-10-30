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
exports.UpdateCatiSurveyCallingInterviewDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * Custom transformer to convert empty values to undefined
 * Handles empty strings, empty arrays, and null values from frontend
 */
function TransformEmpty() {
    return (0, class_transformer_1.Transform)(({ value }) => {
        // Convert empty string to undefined
        if (value === '')
            return undefined;
        // Convert empty array to undefined
        if (Array.isArray(value) && value.length === 0)
            return undefined;
        // Convert null to undefined
        if (value === null)
            return undefined;
        return value;
    });
}
/**
 * Custom transformer to handle arrays by taking the first element
 * Used for fields that frontend sends as arrays but should be single values
 */
function TransformArrayToSingle() {
    return (0, class_transformer_1.Transform)(({ value }) => {
        // Convert empty string to undefined
        if (value === '')
            return undefined;
        // Convert empty array to undefined
        if (Array.isArray(value) && value.length === 0)
            return undefined;
        // Convert null to undefined
        if (value === null)
            return undefined;
        // If array with elements, take the first element
        if (Array.isArray(value) && value.length > 0)
            return value[0];
        return value;
    });
}
/**
 * DTO for updating CATI Survey Calling Interview
 * Based on cati_survey_calling_interview table schema
 *
 * For UPDATE operations, all fields are optional since you only update what you provide.
 * The existing database values will satisfy NOT NULL constraints.
 *
 * Database NOT NULL fields (but optional in UPDATE):
 * - survey_data_id, phone, status (no defaults)
 * - track, priority, call_received, invalid_phone, non_weight (have defaults)
 */
class UpdateCatiSurveyCallingInterviewDto {
    // Core Fields (optional for updates)
    survey_data_id;
    phone;
    status;
    // Optional Fields with defaults in DB
    track;
    priority;
    call_received;
    invalid_phone;
    non_weight;
    // Optional Fields (can be NULL)
    agency_id;
    supervisor_id;
    teleform_user_id;
    generate_date;
    calling_group;
    ac_code;
    part_no;
    name;
    q_name;
    call_attempt;
    call_date;
    callid;
    starttime;
    endtime;
    survey_complete_date;
    // Question Fields
    q_call_status;
    q_consent;
    q_age;
    q_locality;
    q_register_voter;
    q_gender;
    // Alternative field names for consent, age, voter, gender
    consent;
    resp_age;
    resp_registered_voter;
    resp_gender;
    // Q1 Series
    q1_1;
    q1_2;
    q1_3;
    q1_4;
    q1_5;
    q1_44;
    q1_other;
    // Additional Question Fields
    q2;
    q2_other;
    q3;
    q3_other;
    q4;
    q5;
    q6;
    // Q7 Series
    q7_3;
    q7_4;
    q7_5;
    q7_6;
    q7_7;
    q7_8;
    q7_10;
    q7_11;
    q7_12;
    q7_13;
    q7_44;
    q7_99;
    q7_other;
    // Q8 Series
    q8_3;
    q8_4;
    q8_5;
    q8_7;
    q8_9;
    q8_10;
    q8_11;
    q8_12;
    q8_13;
    q8_14;
    q8_44;
    q8_99;
    q8_other;
    q8a;
    q8b;
    q8c;
    // Q10 field (frontend sends as array)
    q10;
    // Q9-Q15 Series (simplified, add more as needed)
    q11;
    q11_other;
    // Q11 series fields
    q11_1;
    q11_2;
    q11_3;
    q11_4;
    q11_5;
    q11_6;
    q11_7;
    q11_8;
    q11_9;
    q11_11;
    q11_13;
    q11_14;
    q11_15;
    q11_44;
    q11_99;
    q12;
    q12_other;
    // Q12 series fields
    q12_1;
    q12_2;
    q12_3;
    q12_5;
    q12_6;
    q12_7;
    q12_8;
    q12_9;
    q12_11;
    q12_12;
    q12_14;
    q12_44;
    q12_99;
    q13;
    q13_other;
    // Q13 series fields
    q13_2;
    q13_3;
    q13_4;
    q13_5;
    q13_6;
    q13_7;
    q13_8;
    q13_9;
    q13_10;
    q13_11;
    q13_12;
    q13_13;
    q13_44;
    q13_a;
    q13_a_other;
    q14;
    q14_other;
    q15;
    q15_other;
    // Additional question fields (alternative naming)
    q5_oth;
    q7;
    q8;
    q9;
    q16;
    q8_oth;
    q9_oth;
    q10_oth;
    q11_oth;
    q12_oth;
    q13_oth;
    // Additional question fields
    q16_a;
    q16_b;
    q17;
    q17_oth;
    q18;
    q19;
    q19_oth;
    // Response fields (new naming convention)
    resp_religion;
    resp_religion_oth;
    resp_social_cat;
    resp_female_edu;
    resp_male_edu;
    resp_occupation;
    thanks_future;
    // Demographic Fields
    q_religion;
    q_religion_other;
    q_social_category;
    q_caste_jati;
    q_caste_jati_other;
    q_female_education;
    resp_education;
    q_occupation;
    q_future_contact;
    q_interview_status;
    // System Fields
    cloud_api_id;
    calling_request_id;
    invalid_phone_verify_by;
    invalid_phone_verify_date;
    reject_reason;
    reject_date;
    recomplete;
    recomplete_date;
    recomplete_by;
    pre_survey_calling_id;
    re_sent_for_calling;
    // QC Fields
    qc_teleform_user_id;
    qc;
    qc_assign_date;
    qc_q_intro;
    qc_q12;
    qc_q11;
    qc_q16;
    qc_q14;
    qc_q28;
    qc_remark;
    qc_complete_date;
    qc_status;
    qc_audio_status;
    qc_q2;
    qc_q3;
    qc_q4;
    qc_q5;
    qc_q6;
    qc_q7;
    qc_q8;
    // Call drop field
    q_call_drop;
    // Re-QC Fields
    re_qc_teleform_user_id;
    re_qc;
    re_qc_assign_date;
    re_qc_q_intro;
    re_qc_q12;
    re_qc_q11;
    re_qc_q16;
    re_qc_q14;
    re_qc_q28;
    re_qc_remark;
    re_qc_complete_date;
    re_qc_status;
    // Weight Fields
    weight;
    // Metadata Fields
    form_duration_seconds;
    language_used;
    user_timezone;
    user_localdatetime;
    final_submit;
    number_status;
    call_not_ring;
    call_ring_status;
    call_reschedule_datetime;
    response;
}
exports.UpdateCatiSurveyCallingInterviewDto = UpdateCatiSurveyCallingInterviewDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Survey data ID must be an integer' }),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "survey_data_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)({ message: 'Phone must be a string' }),
    (0, class_validator_1.Length)(10, 10, { message: 'Phone must be exactly 10 digits' }),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Status must be an integer' }),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "track", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "priority", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_received", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "invalid_phone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "non_weight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "agency_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "supervisor_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Generate date must be a valid date' }),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "generate_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "calling_group", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "ac_code", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "part_no", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 512),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_attempt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 50),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "callid", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "starttime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "endtime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "survey_complete_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_call_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_consent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(150),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_age", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_locality", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_register_voter", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_gender", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "consent", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(150),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_age", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_registered_voter", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_gender", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q1_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q2_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q3_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_10", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_13", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_99", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_9", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_10", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_13", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_99", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8a", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8b", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8c", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformArrayToSingle(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q10", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformArrayToSingle(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_9", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_13", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_15", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_99", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_9", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_99", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_9", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_10", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_13", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_44", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_a", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_a_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q14_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q15", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q15_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q5_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q9", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q16", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q8_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q9_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q10_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q11_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q12_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q13_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q16_a", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q16_b", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q17", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q17_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q18", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q19", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q19_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_religion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_religion_oth", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_social_cat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_female_edu", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_male_edu", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_occupation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "thanks_future", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_religion", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_religion_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_social_category", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_caste_jati", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_caste_jati_other", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_female_education", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "resp_education", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_occupation", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_future_contact", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_interview_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "cloud_api_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "calling_request_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "invalid_phone_verify_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "invalid_phone_verify_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "reject_reason", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "reject_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "recomplete", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "recomplete_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "recomplete_by", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "pre_survey_calling_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_sent_for_calling", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_assign_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q_intro", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q16", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q28", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_complete_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_audio_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q3", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q4", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q5", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q6", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q7", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "qc_q8", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    TransformEmpty(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "q_call_drop", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_teleform_user_id", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_assign_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q_intro", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q12", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q11", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q16", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q14", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_q28", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 255),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_remark", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_complete_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "re_qc_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "weight", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "form_duration_seconds", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['english', 'bengali', 'hindi'], { message: 'Language must be either english, bengali, or hindi' }),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "language_used", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 100),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "user_timezone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 100),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "user_localdatetime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "final_submit", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "number_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_not_ring", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_ring_status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateCatiSurveyCallingInterviewDto.prototype, "call_reschedule_datetime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], UpdateCatiSurveyCallingInterviewDto.prototype, "response", void 0);
