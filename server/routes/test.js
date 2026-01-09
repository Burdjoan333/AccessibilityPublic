const express = require('express');
const router = express.Router();
const multer = require('multer');
const testService = require('../services/testService');

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/html' || file.originalname.endsWith('.html')) {
      cb(null, true);
    } else {
      cb(new Error('Only HTML files are allowed'), false);
    }
  }
});

/**
 * POST /api/test/url
 * Test accessibility of a URL
 */
router.post('/url', async (req, res, next) => {
  try {
    const { url, wcagLevel = 'AA', standard = 'WCAG2AA' } = req.body;

    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL format
    try {
      new URL(url);
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    const results = await testService.testUrl(url, { wcagLevel, standard });
    res.json(results);
  } catch (error) {
    console.error('Error testing URL:', error);
    next(error);
  }
});

/**
 * POST /api/test/html
 * Test accessibility of uploaded HTML content
 */
router.post('/html', upload.single('htmlFile'), async (req, res, next) => {
  try {
    let htmlContent;

    // Check if file was uploaded
    if (req.file) {
      htmlContent = req.file.buffer.toString('utf-8');
    } else if (req.body.htmlContent) {
      htmlContent = req.body.htmlContent;
    } else {
      return res.status(400).json({ error: 'HTML content or file is required' });
    }

    const { wcagLevel = 'AA', standard = 'WCAG2AA' } = req.body;

    const results = await testService.testHtml(htmlContent, { wcagLevel, standard });
    res.json(results);
  } catch (error) {
    console.error('Error testing HTML:', error);
    next(error);
  }
});

/**
 * GET /api/test/standards
 * Get available WCAG standards and levels
 */
router.get('/standards', (req, res) => {
  res.json({
    standards: [
      { value: 'WCAG2A', label: 'WCAG 2.0/2.1 Level A' },
      { value: 'WCAG2AA', label: 'WCAG 2.0/2.1 Level AA' },
      { value: 'WCAG2AAA', label: 'WCAG 2.0/2.1 Level AAA' },
      { value: 'WCAG21AA', label: 'WCAG 2.1 Level AA' }
    ],
    levels: [
      { value: 'A', label: 'Level A (Minimum)' },
      { value: 'AA', label: 'Level AA (Recommended)' },
      { value: 'AAA', label: 'Level AAA (Enhanced)' }
    ]
  });
});

module.exports = router;
