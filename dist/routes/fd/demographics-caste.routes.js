"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const demographics_caste_controller_1 = require("../../controllers/fd/demographics-caste.controller");
const auth_1 = require("../../middleware/auth");
/**
 * Demographics Caste Routes
 * Routes for caste-wise demographic analysis API
 */
const router = (0, express_1.Router)();
// Apply authentication middleware to all routes
router.use(auth_1.requireAuthMiddleware);
/**
 * @swagger
 * tags:
 *   name: Demographics Caste
 *   description: "Caste-wise demographic analysis endpoints. Provides detailed caste coverage tracking with population percentages, achievement rates, and coverage differences across different administrative levels (AC, PC, District, Zone)."
 */
/**
 * Get caste counts for all administrative levels
 * Returns only the count of entities (ACs, PCs, Districts, Zones)
 */
router.get('/counts', demographics_caste_controller_1.demographicsCasteController.getCasteCounts);
/**
 * Main caste analysis endpoint
 * Supports multiple modes:
 * - Navigation tiles (no progress_type)
 * - Table view (with progress_type)
 * - Filtered view (with psu_caste_met)
 */
router.get('/', demographics_caste_controller_1.demographicsCasteController.getCasteAnalysis);
/**
 * Export caste data to CSV/Excel
 * Supports all the same filters as the main endpoint
 */
router.get('/download', demographics_caste_controller_1.demographicsCasteController.exportCasteData);
exports.default = router;
