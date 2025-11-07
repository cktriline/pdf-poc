"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_1 = require("@/database/analytics");
const logger_1 = require("@/utils/logger");
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const router = (0, express_1.Router)();
// Party code to name mapping
const partyCodeToName = {
    '1': 'AITC',
    '2': 'BJP',
    '4': 'CPI(M)',
    '3': 'INC',
    '44': 'Others'
};
const partyOrder = ['AITC', 'BJP', 'CPI(M)', 'INC', 'Others'];
function calculatePercentage(count, total) {
    if (!total || total === 0)
        return '0.00';
    return ((count / total) * 100).toFixed(2);
}
/**
 * Generate query for Raw Vote Share - Count all records by q8
 */
function generateRawVoteShareQuery() {
    return `
    SELECT inst.q8 as party_code, COUNT(*) as total_count 
    FROM instance inst 
    WHERE inst.q8 IS NOT NULL AND inst.q8 IN (1, 2, 3, 4, 44) 
    GROUP BY inst.q8 
    ORDER BY CASE inst.q8 WHEN 1 THEN 1 WHEN 2 THEN 2 WHEN 4 THEN 3 WHEN 3 THEN 4 WHEN 44 THEN 5 ELSE 6 END
  `;
}
/**
 * Generate query for Without Gender - No gender filter
 */
function generateWithoutGenderQuery(days) {
    const dateFilter = days ? `AND inst.survey_date >= DATE_SUB(CURDATE(), INTERVAL ${days} DAY)` : '';
    return `
    SELECT inst.q8 as party_code, COUNT(*) as total_count 
    FROM instance inst 
    WHERE inst.q8 IS NOT NULL AND inst.q8 IN (1, 2, 3, 4, 44) 
    ${dateFilter}
    AND (inst.resp_gender = 0 OR inst.resp_gender IS NULL) 
    GROUP BY inst.q8 
    ORDER BY CASE inst.q8 WHEN 1 THEN 1 WHEN 2 THEN 2 WHEN 4 THEN 3 WHEN 3 THEN 4 WHEN 44 THEN 5 ELSE 6 END
  `;
}
/**
 * Generate query for With Gender - Gender (1 or 2) and Status (10 or 40) with interview join
 */
function generateWithGenderQuery(days) {
    const dateFilter = days ? `AND inst.survey_date >= DATE_SUB(CURDATE(), INTERVAL ${days} DAY)` : '';
    return `
    SELECT inst.q8 as party_code, COUNT(*) as total_count 
    FROM instance inst 
    INNER JOIN interview i ON inst.server_id = i.server_id 
    WHERE inst.q8 IS NOT NULL AND inst.q8 IN (1, 2, 3, 4, 44) 
    ${dateFilter}
    AND inst.resp_gender IN (1, 2) 
    AND i.status IN (10, 40) 
    GROUP BY inst.q8 
    ORDER BY CASE inst.q8 WHEN 1 THEN 1 WHEN 2 THEN 2 WHEN 4 THEN 3 WHEN 3 THEN 4 WHEN 44 THEN 5 ELSE 6 END
  `;
}
/**
 * Generate queries based on page configuration
 */
function generateQueriesForPage(pageNumber) {
    const queries = {
        rawVoteShare: generateRawVoteShareQuery(),
        normalizedOverallWithoutGender: generateWithoutGenderQuery(null),
        normalizedOverallWithGender: generateWithGenderQuery(null)
    };
    if (pageNumber === 4) {
        // Page 4: 3DMA, 7DMA, Overall
        queries.normalized3DMAWithoutGender = generateWithoutGenderQuery(3);
        queries.normalized3DMAWithGender = generateWithGenderQuery(3);
        queries.normalized7DMAWithoutGender = generateWithoutGenderQuery(7);
        queries.normalized7DMAWithGender = generateWithGenderQuery(7);
    }
    else if (pageNumber === 5) {
        // Page 5: 15DMA, 30DMA, Overall
        queries.normalized15DMAWithoutGender = generateWithoutGenderQuery(15);
        queries.normalized15DMAWithGender = generateWithGenderQuery(15);
        queries.normalized30DMAWithoutGender = generateWithoutGenderQuery(30);
        queries.normalized30DMAWithGender = generateWithGenderQuery(30);
    }
    else if (pageNumber === 6) {
        // Page 6: 45DMA, 90DMA, Overall
        queries.normalized45DMAWithoutGender = generateWithoutGenderQuery(45);
        queries.normalized45DMAWithGender = generateWithGenderQuery(45);
        queries.normalized90DMAWithoutGender = generateWithoutGenderQuery(90);
        queries.normalized90DMAWithGender = generateWithGenderQuery(90);
    }
    return queries;
}
/**
 * Process data and calculate percentages based on page number
 */
function processDataForPage(rawData, pageNumber) {
    const processedData = {};
    // Create maps for each metric
    for (const [metric, data] of Object.entries(rawData)) {
        const partyMap = {};
        let totalCount = 0;
        for (const row of data) {
            const partyCode = String(row.party_code);
            const partyName = partyCodeToName[partyCode];
            if (partyName) {
                partyMap[partyCode] = row.total_count;
                totalCount += row.total_count;
            }
        }
        processedData[metric] = { partyMap, totalCount };
    }
    // Calculate percentages for each party
    const finalData = {};
    for (const partyName of partyOrder) {
        const partyCode = Object.keys(partyCodeToName).find(key => partyCodeToName[key] === partyName);
        if (!partyCode)
            continue;
        // Initialize base fields
        finalData[partyName] = {
            name: partyName,
            raw_vote_share: '0.00',
            overall_without_gender: '0.00',
            overall_with_gender: '0.00',
            ae2021_vote_share: '0.00',
            ge2024_vote_share: '0.00'
        };
        // Initialize page-specific fields
        if (pageNumber === 4) {
            finalData[partyName]['3dma_without_gender'] = '0.00';
            finalData[partyName]['3dma_with_gender'] = '0.00';
            finalData[partyName]['7dma_without_gender'] = '0.00';
            finalData[partyName]['7dma_with_gender'] = '0.00';
        }
        else if (pageNumber === 5) {
            finalData[partyName]['15dma_without_gender'] = '0.00';
            finalData[partyName]['15dma_with_gender'] = '0.00';
            finalData[partyName]['30dma_without_gender'] = '0.00';
            finalData[partyName]['30dma_with_gender'] = '0.00';
        }
        else if (pageNumber === 6) {
            finalData[partyName]['45dma_without_gender'] = '0.00';
            finalData[partyName]['45dma_with_gender'] = '0.00';
            finalData[partyName]['90dma_without_gender'] = '0.00';
            finalData[partyName]['90dma_with_gender'] = '0.00';
        }
        // Raw Vote Share
        if (processedData.rawVoteShare?.partyMap[partyCode] && processedData.rawVoteShare.totalCount > 0) {
            const count = processedData.rawVoteShare.partyMap[partyCode];
            const total = processedData.rawVoteShare.totalCount;
            finalData[partyName].raw_vote_share = calculatePercentage(count, total);
        }
        // Overall Without Gender
        if (processedData.normalizedOverallWithoutGender?.partyMap[partyCode] && processedData.normalizedOverallWithoutGender.totalCount > 0) {
            const count = processedData.normalizedOverallWithoutGender.partyMap[partyCode];
            const total = processedData.normalizedOverallWithoutGender.totalCount;
            finalData[partyName].overall_without_gender = calculatePercentage(count, total);
        }
        // Overall With Gender
        if (processedData.normalizedOverallWithGender?.partyMap[partyCode] && processedData.normalizedOverallWithGender.totalCount > 0) {
            const count = processedData.normalizedOverallWithGender.partyMap[partyCode];
            const total = processedData.normalizedOverallWithGender.totalCount;
            finalData[partyName].overall_with_gender = calculatePercentage(count, total);
        }
        // Page-specific metrics
        if (pageNumber === 4) {
            // 3DMA Without Gender
            if (processedData.normalized3DMAWithoutGender?.partyMap[partyCode] && processedData.normalized3DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized3DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized3DMAWithoutGender.totalCount;
                finalData[partyName]['3dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['3dma_without_gender'] = '0.00';
            }
            // 3DMA With Gender
            if (processedData.normalized3DMAWithGender?.partyMap[partyCode] && processedData.normalized3DMAWithGender.totalCount > 0) {
                const count = processedData.normalized3DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized3DMAWithGender.totalCount;
                finalData[partyName]['3dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['3dma_with_gender'] = '0.00';
            }
            // 7DMA Without Gender
            if (processedData.normalized7DMAWithoutGender?.partyMap[partyCode] && processedData.normalized7DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized7DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized7DMAWithoutGender.totalCount;
                finalData[partyName]['7dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['7dma_without_gender'] = '0.00';
            }
            // 7DMA With Gender
            if (processedData.normalized7DMAWithGender?.partyMap[partyCode] && processedData.normalized7DMAWithGender.totalCount > 0) {
                const count = processedData.normalized7DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized7DMAWithGender.totalCount;
                finalData[partyName]['7dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['7dma_with_gender'] = '0.00';
            }
        }
        else if (pageNumber === 5) {
            // 15DMA Without Gender
            if (processedData.normalized15DMAWithoutGender?.partyMap[partyCode] && processedData.normalized15DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized15DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized15DMAWithoutGender.totalCount;
                finalData[partyName]['15dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['15dma_without_gender'] = '0.00';
            }
            // 15DMA With Gender
            if (processedData.normalized15DMAWithGender?.partyMap[partyCode] && processedData.normalized15DMAWithGender.totalCount > 0) {
                const count = processedData.normalized15DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized15DMAWithGender.totalCount;
                finalData[partyName]['15dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['15dma_with_gender'] = '0.00';
            }
            // 30DMA Without Gender
            if (processedData.normalized30DMAWithoutGender?.partyMap[partyCode] && processedData.normalized30DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized30DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized30DMAWithoutGender.totalCount;
                finalData[partyName]['30dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['30dma_without_gender'] = '0.00';
            }
            // 30DMA With Gender
            if (processedData.normalized30DMAWithGender?.partyMap[partyCode] && processedData.normalized30DMAWithGender.totalCount > 0) {
                const count = processedData.normalized30DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized30DMAWithGender.totalCount;
                finalData[partyName]['30dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['30dma_with_gender'] = '0.00';
            }
        }
        else if (pageNumber === 6) {
            // 45DMA Without Gender
            if (processedData.normalized45DMAWithoutGender?.partyMap[partyCode] && processedData.normalized45DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized45DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized45DMAWithoutGender.totalCount;
                finalData[partyName]['45dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['45dma_without_gender'] = '0.00';
            }
            // 45DMA With Gender
            if (processedData.normalized45DMAWithGender?.partyMap[partyCode] && processedData.normalized45DMAWithGender.totalCount > 0) {
                const count = processedData.normalized45DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized45DMAWithGender.totalCount;
                finalData[partyName]['45dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['45dma_with_gender'] = '0.00';
            }
            // 90DMA Without Gender
            if (processedData.normalized90DMAWithoutGender?.partyMap[partyCode] && processedData.normalized90DMAWithoutGender.totalCount > 0) {
                const count = processedData.normalized90DMAWithoutGender.partyMap[partyCode];
                const total = processedData.normalized90DMAWithoutGender.totalCount;
                finalData[partyName]['90dma_without_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['90dma_without_gender'] = '0.00';
            }
            // 90DMA With Gender
            if (processedData.normalized90DMAWithGender?.partyMap[partyCode] && processedData.normalized90DMAWithGender.totalCount > 0) {
                const count = processedData.normalized90DMAWithGender.partyMap[partyCode];
                const total = processedData.normalized90DMAWithGender.totalCount;
                finalData[partyName]['90dma_with_gender'] = calculatePercentage(count, total);
            }
            else {
                finalData[partyName]['90dma_with_gender'] = '0.00';
            }
        }
    }
    return finalData;
}
/**
 * Fetch page data from database - reads queries from JSON config
 */
async function fetchPageData(pageNumber) {
    try {
        // Read JSON config file
        const projectRoot = path_1.default.resolve(__dirname, '../../');
        const jsonPath = path_1.default.join(projectRoot, 'report_html_pages', `page_${String(pageNumber).padStart(3, '0')}.json`);
        let jsonContent;
        try {
            jsonContent = await promises_1.default.readFile(jsonPath, 'utf8');
        }
        catch (error) {
            logger_1.logger.error(`JSON file not found for page ${pageNumber}:`, jsonPath);
            // Fallback to generated queries
            return fetchPageDataGenerated(pageNumber);
        }
        const config = JSON.parse(jsonContent);
        // Get queries from JSON config
        let queries = {};
        if (config.metadata?.databaseQuery?.queries) {
            // Use queries from JSON
            const jsonQueries = config.metadata.databaseQuery.queries;
            for (const [key, value] of Object.entries(jsonQueries)) {
                if (typeof value === 'string' && value.trim().length > 0 && !value.includes('Generated dynamically')) {
                    queries[key] = value;
                }
            }
        }
        // If no queries found in JSON, use generated queries as fallback
        if (Object.keys(queries).length === 0) {
            logger_1.logger.warn(`No valid queries found in JSON for page ${pageNumber}, using generated queries`);
            queries = generateQueriesForPage(pageNumber);
        }
        const rawData = {};
        // Execute all queries
        logger_1.logger.info(`Executing ${Object.keys(queries).length} queries for page ${pageNumber}`);
        for (const [key, query] of Object.entries(queries)) {
            try {
                logger_1.logger.debug(`Executing query: ${key}`);
                logger_1.logger.debug(`Query SQL: ${query.substring(0, 200)}...`);
                // Use non-prepared query for complex queries with CASE and INTERVAL
                const results = await (0, analytics_1.executeAnalyticsQueryNonPrepared)(query);
                rawData[key] = results;
                logger_1.logger.info(`Query ${key} executed successfully: ${results.length} rows returned`);
                // Log first few results for debugging
                if (results.length > 0) {
                    logger_1.logger.debug(`Sample result from ${key}:`, JSON.stringify(results[0]));
                }
            }
            catch (error) {
                logger_1.logger.error(`Error executing query ${key}:`, error);
                logger_1.logger.error(`Query was: ${query.substring(0, 200)}...`);
                rawData[key] = [];
            }
        }
        logger_1.logger.info(`All queries executed. Raw data keys: ${Object.keys(rawData).join(', ')}`);
        // Process data
        logger_1.logger.info('Processing data and calculating percentages...');
        const finalData = processDataForPage(rawData, pageNumber);
        logger_1.logger.info(`Processed data for ${Object.keys(finalData).length} parties`);
        // Log sample processed data
        if (Object.keys(finalData).length > 0) {
            const firstParty = Object.keys(finalData)[0];
            logger_1.logger.debug(`Sample processed data (${firstParty}):`, JSON.stringify(finalData[firstParty]));
        }
        return {
            success: true,
            data: finalData,
            partyOrder
        };
    }
    catch (error) {
        logger_1.logger.error(`Error fetching page ${pageNumber} data:`, error);
        return { error: error.message };
    }
}
/**
 * Fallback: Fetch page data using generated queries
 */
async function fetchPageDataGenerated(pageNumber) {
    try {
        const queries = generateQueriesForPage(pageNumber);
        const rawData = {};
        for (const [key, query] of Object.entries(queries)) {
            try {
                // Use non-prepared query for complex queries
                const results = await (0, analytics_1.executeAnalyticsQueryNonPrepared)(query);
                rawData[key] = results;
            }
            catch (error) {
                logger_1.logger.error(`Error executing query ${key}:`, error);
                rawData[key] = [];
            }
        }
        const finalData = processDataForPage(rawData, pageNumber);
        return {
            success: true,
            data: finalData,
            partyOrder
        };
    }
    catch (error) {
        logger_1.logger.error(`Error in generated query fallback:`, error);
        return { error: error.message };
    }
}
/**
 * GET /api/report/page/:pageNumber/data
 * Fetch dynamic data for a report page (supports pages 4, 5, 6)
 */
router.get('/page/:pageNumber/data', async (req, res) => {
    try {
        const pageNumber = parseInt(req.params.pageNumber);
        if (isNaN(pageNumber) || ![4, 5, 6].includes(pageNumber)) {
            return res.status(400).json({
                error: 'Invalid page number. Supported pages: 4, 5, 6'
            });
        }
        const result = await fetchPageData(pageNumber);
        if (result.error) {
            return res.status(500).json(result);
        }
        res.json(result);
    }
    catch (error) {
        logger_1.logger.error('Error in report page data route:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.default = router;
