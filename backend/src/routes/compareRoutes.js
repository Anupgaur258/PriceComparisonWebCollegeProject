const express = require('express');
const router = express.Router();
const compareController = require('../controllers/compareController');
 // all points 
/**
 * @route GET /api/compare
 * @description Compare product across multiple sites
 * @access Public
 * @param {string} product - Product name or URL
 * @param {string} type - 'name' or 'url'
 */
router.get('/', compareController.compareProduct);

/**
 * @route GET /api/compare/scrape
 * @description Scrape specific product URL
 * @access Public
 * @param {string} url - Product URL to scrape
 */
router.get('/scrape', compareController.scrapeUrl);

module.exports = router;
