"use strict";
/**
 * Fieldwork Progress API Interfaces
 * Based on fieldwork_progress.md documentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROGRESS_PAGE_MAPPING = exports.PROGRESS_SUB_TYPE_COLORS = exports.PROGRESS_SUB_TYPE_LABELS = exports.PROGRESS_TYPE_LABELS = void 0;
// Progress type labels mapping
exports.PROGRESS_TYPE_LABELS = {
    1: 'PC',
    2: 'District',
    3: 'Zone',
    4: 'AC'
};
// Progress sub-type labels mapping
exports.PROGRESS_SUB_TYPE_LABELS = {
    1: 'Completed',
    2: 'InProgress',
    3: 'Yet to begin',
    4: 'All'
};
// Progress sub-type color mapping
exports.PROGRESS_SUB_TYPE_COLORS = {
    1: 'bg-valid',
    2: 'bg-inprogress',
    3: 'bg-notyetstart',
    4: 'bg-info'
};
// Progress page mapping
exports.PROGRESS_PAGE_MAPPING = {
    1: 'pc',
    2: 'district',
    3: 'zone',
    4: 'ac'
};
