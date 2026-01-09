const express = require('express');
const router = express.Router();
const reportService = require('../services/reportService');

/**
 * POST /api/report/pdf
 * Generate PDF report from test results
 */
router.post('/pdf', async (req, res, next) => {
  try {
    const { results } = req.body;

    if (!results) {
      return res.status(400).json({ error: 'Test results are required' });
    }

    const pdfBuffer = await reportService.generatePdfReport(results);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=accessibility-report.pdf');
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating PDF report:', error);
    next(error);
  }
});

/**
 * POST /api/report/html
 * Generate HTML report from test results
 */
router.post('/html', async (req, res, next) => {
  try {
    const { results } = req.body;

    if (!results) {
      return res.status(400).json({ error: 'Test results are required' });
    }

    const htmlReport = reportService.generateHtmlReport(results);
    
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('Content-Disposition', 'attachment; filename=accessibility-report.html');
    res.send(htmlReport);
  } catch (error) {
    console.error('Error generating HTML report:', error);
    next(error);
  }
});

module.exports = router;
