"use strict";
/**
 * Analytics Controller - Main Export File
 * PRIMARY USED IN PMT DASHBOARD - Centralized exports for all analytics functionality
 *
 * This file serves as the main entry point for all analytics controllers.
 * Individual controllers are organized by functionality in separate files.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
// Re-export all functions from individual controllers
__exportStar(require("./analytics/index"), exports);
/**
 * Note: This file maintains backward compatibility while organizing code into logical modules:
 *
 * - dashboard.controller.ts: Dashboard overview, status breakdown, AC progress, polling stations, survey dates, sample statistics
 * - qc.controller.ts: QC Fail Report, Re-QC Fail Report, Combined QC Report
 * - gps.controller.ts: GPS Map data, interview details, polling station data, filter options
 * - settings.controller.ts: Sample settings, survey dates, themes, question types, reports, lists
 * - demographic.controller.ts: (TODO) Demographic analytics by gender, age, religion, social category, caste
 * - reports.controller.ts: (TODO) Progress reports, reject reports, interview statistics
 */
