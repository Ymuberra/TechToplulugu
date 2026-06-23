const express = require('express');
const router = express.Router();
const sitemapController = require('../controller/sitemapController');

// GET /sitemap.xml
router.get('/', sitemapController.getSitemap);

module.exports = router;
