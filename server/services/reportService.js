const puppeteer = require('puppeteer');

class ReportService {
  /**
   * Generate PDF report from test results
   */
  async generatePdfReport(results) {
    const htmlReport = this.generateHtmlReport(results);
    
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });

      const page = await browser.newPage();
      await page.setContent(htmlReport, { waitUntil: 'networkidle0' });

      const pdfBuffer = await page.pdf({
        format: 'A4',
        margin: {
          top: '20mm',
          right: '15mm',
          bottom: '20mm',
          left: '15mm'
        },
        printBackground: true
      });

      return pdfBuffer;
    } catch (error) {
      throw new Error(`Failed to generate PDF: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  /**
   * Generate HTML report from test results
   */
  generateHtmlReport(results) {
    const { summary, violations, incomplete, passes } = results;
    
    const impactColors = {
      critical: '#dc2626',
      serious: '#ea580c',
      moderate: '#f59e0b',
      minor: '#3b82f6',
      unknown: '#6b7280'
    };

    const impactBgColors = {
      critical: '#fee2e2',
      serious: '#fed7aa',
      moderate: '#fef3c7',
      minor: '#dbeafe',
      unknown: '#f3f4f6'
    };

    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessibility Test Report - ${this.escapeHtml(summary.pageTitle)}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background: #ffffff;
      padding: 20px;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 40px;
      border-radius: 8px;
      margin-bottom: 30px;
    }
    
    .header h1 {
      font-size: 32px;
      margin-bottom: 10px;
    }
    
    .header p {
      font-size: 16px;
      opacity: 0.9;
    }
    
    .summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    
    .summary-card {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
    }
    
    .summary-card h3 {
      font-size: 14px;
      color: #6b7280;
      text-transform: uppercase;
      margin-bottom: 10px;
      font-weight: 600;
    }
    
    .summary-card .value {
      font-size: 36px;
      font-weight: bold;
      color: #1f2937;
    }
    
    .summary-card.violations .value {
      color: #dc2626;
    }
    
    .summary-card.incomplete .value {
      color: #f59e0b;
    }
    
    .summary-card.passes .value {
      color: #10b981;
    }
    
    .section {
      background: white;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      padding: 30px;
      margin-bottom: 30px;
    }
    
    .section h2 {
      font-size: 24px;
      margin-bottom: 20px;
      color: #1f2937;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 10px;
    }
    
    .violation-item, .incomplete-item {
      border-left: 4px solid #e5e7eb;
      padding: 20px;
      margin-bottom: 20px;
      background: #f9fafb;
      border-radius: 4px;
    }
    
    .violation-item.critical {
      border-left-color: ${impactColors.critical};
      background: ${impactBgColors.critical};
    }
    
    .violation-item.serious {
      border-left-color: ${impactColors.serious};
      background: ${impactBgColors.serious};
    }
    
    .violation-item.moderate {
      border-left-color: ${impactColors.moderate};
      background: ${impactBgColors.moderate};
    }
    
    .violation-item.minor {
      border-left-color: ${impactColors.minor};
      background: ${impactBgColors.minor};
    }
    
    .impact-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    
    .impact-badge.critical {
      background: ${impactColors.critical};
      color: white;
    }
    
    .impact-badge.serious {
      background: ${impactColors.serious};
      color: white;
    }
    
    .impact-badge.moderate {
      background: ${impactColors.moderate};
      color: white;
    }
    
    .impact-badge.minor {
      background: ${impactColors.minor};
      color: white;
    }
    
    .impact-badge.unknown {
      background: ${impactColors.unknown};
      color: white;
    }
    
    .violation-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 10px;
      color: #1f2937;
    }
    
    .violation-description {
      font-size: 14px;
      color: #4b5563;
      margin-bottom: 15px;
    }
    
    .wcag-tags {
      margin-bottom: 15px;
    }
    
    .tag {
      display: inline-block;
      background: #e0e7ff;
      color: #4338ca;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      margin-right: 8px;
      margin-bottom: 4px;
    }
    
    .help-link {
      color: #2563eb;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
    }
    
    .help-link:hover {
      text-decoration: underline;
    }
    
    .remediation {
      margin-top: 15px;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 15px;
    }
    
    .remediation h4 {
      font-size: 14px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 10px;
    }
    
    .remediation ul {
      list-style: none;
      padding-left: 0;
    }
    
    .remediation li {
      font-size: 14px;
      color: #4b5563;
      padding: 6px 0;
      padding-left: 20px;
      position: relative;
    }
    
    .remediation li:before {
      content: "→";
      position: absolute;
      left: 0;
      color: #10b981;
      font-weight: bold;
    }
    
    .affected-elements {
      margin-top: 15px;
      background: white;
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 15px;
    }
    
    .affected-elements h4 {
      font-size: 14px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 10px;
    }
    
    .element-code {
      background: #1f2937;
      color: #e5e7eb;
      padding: 10px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      overflow-x: auto;
      margin-bottom: 10px;
    }
    
    .element-target {
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 5px;
    }
    
    .metadata {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 10px;
      margin-bottom: 20px;
      padding: 15px;
      background: #f3f4f6;
      border-radius: 4px;
    }
    
    .metadata-item {
      font-size: 14px;
    }
    
    .metadata-label {
      font-weight: 600;
      color: #4b5563;
    }
    
    .metadata-value {
      color: #1f2937;
    }
    
    .no-issues {
      text-align: center;
      padding: 40px;
      color: #6b7280;
      font-size: 16px;
    }
    
    .footer {
      text-align: center;
      padding: 20px;
      color: #6b7280;
      font-size: 14px;
      margin-top: 30px;
      border-top: 2px solid #e5e7eb;
    }
    
    @media print {
      body {
        padding: 0;
      }
      
      .section {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>Accessibility Test Report</h1>
      <p>${this.escapeHtml(summary.pageTitle)}</p>
    </div>

    <!-- Metadata -->
    <div class="metadata">
      <div class="metadata-item">
        <span class="metadata-label">URL/Source:</span>
        <span class="metadata-value">${this.escapeHtml(summary.pageUrl)}</span>
      </div>
      <div class="metadata-item">
        <span class="metadata-label">Test Date:</span>
        <span class="metadata-value">${new Date(summary.timestamp).toLocaleString()}</span>
      </div>
      <div class="metadata-item">
        <span class="metadata-label">WCAG Standard:</span>
        <span class="metadata-value">${summary.standard}</span>
      </div>
      <div class="metadata-item">
        <span class="metadata-label">WCAG Level:</span>
        <span class="metadata-value">Level ${summary.wcagLevel}</span>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="summary">
      <div class="summary-card violations">
        <h3>Violations</h3>
        <div class="value">${summary.totalViolations}</div>
      </div>
      <div class="summary-card incomplete">
        <h3>Needs Review</h3>
        <div class="value">${summary.totalIncomplete}</div>
      </div>
      <div class="summary-card passes">
        <h3>Passed</h3>
        <div class="value">${summary.totalPasses}</div>
      </div>
      <div class="summary-card">
        <h3>Not Applicable</h3>
        <div class="value">${summary.totalInapplicable}</div>
      </div>
    </div>

    <!-- Violations by Severity -->
    ${summary.totalViolations > 0 ? `
    <div class="section">
      <h2>Violations by Severity</h2>
      <div class="summary">
        <div class="summary-card">
          <h3>Critical</h3>
          <div class="value" style="color: ${impactColors.critical}">${summary.violationsBySeverity.critical}</div>
        </div>
        <div class="summary-card">
          <h3>Serious</h3>
          <div class="value" style="color: ${impactColors.serious}">${summary.violationsBySeverity.serious}</div>
        </div>
        <div class="summary-card">
          <h3>Moderate</h3>
          <div class="value" style="color: ${impactColors.moderate}">${summary.violationsBySeverity.moderate}</div>
        </div>
        <div class="summary-card">
          <h3>Minor</h3>
          <div class="value" style="color: ${impactColors.minor}">${summary.violationsBySeverity.minor}</div>
        </div>
      </div>
    </div>
    ` : ''}

    <!-- Violations Details -->
    <div class="section">
      <h2>Accessibility Violations (${summary.totalViolations})</h2>
      ${violations.length === 0 ? 
        '<div class="no-issues">✓ No accessibility violations found! Great job!</div>' :
        violations.map(violation => `
          <div class="violation-item ${violation.impact}">
            <span class="impact-badge ${violation.impact}">${violation.impact}</span>
            <div class="violation-title">${this.escapeHtml(violation.help)}</div>
            <div class="violation-description">${this.escapeHtml(violation.description)}</div>
            
            <div class="wcag-tags">
              ${violation.wcagCriteria.map(tag => `<span class="tag">${this.escapeHtml(tag)}</span>`).join('')}
            </div>
            
            <a href="${violation.helpUrl}" class="help-link" target="_blank">Learn more about this issue →</a>
            
            <div class="remediation">
              <h4>How to Fix:</h4>
              <ul>
                ${violation.remediation.map(step => `<li>${this.escapeHtml(step)}</li>`).join('')}
              </ul>
            </div>
            
            <div class="affected-elements">
              <h4>Affected Elements (${violation.nodes.length}):</h4>
              ${violation.nodes.slice(0, 3).map(node => `
                <div class="element-target">Target: ${this.escapeHtml(JSON.stringify(node.target))}</div>
                <div class="element-code">${this.escapeHtml(node.html)}</div>
              `).join('')}
              ${violation.nodes.length > 3 ? `<p style="color: #6b7280; font-size: 14px;">... and ${violation.nodes.length - 3} more element(s)</p>` : ''}
            </div>
          </div>
        `).join('')
      }
    </div>

    <!-- Incomplete Items -->
    ${incomplete.length > 0 ? `
    <div class="section">
      <h2>Items Needing Manual Review (${summary.totalIncomplete})</h2>
      <p style="color: #6b7280; margin-bottom: 20px;">These items require manual verification to determine if they are accessibility issues.</p>
      ${incomplete.map(item => `
        <div class="incomplete-item">
          <span class="impact-badge ${item.impact || 'unknown'}">${item.impact || 'needs review'}</span>
          <div class="violation-title">${this.escapeHtml(item.help)}</div>
          <div class="violation-description">${this.escapeHtml(item.description)}</div>
          
          <div class="wcag-tags">
            ${item.wcagCriteria.map(tag => `<span class="tag">${this.escapeHtml(tag)}</span>`).join('')}
          </div>
          
          <a href="${item.helpUrl}" class="help-link" target="_blank">Learn more →</a>
          
          <div class="affected-elements">
            <h4>Elements to Review (${item.nodes.length}):</h4>
            ${item.nodes.slice(0, 2).map(node => `
              <div class="element-target">Target: ${this.escapeHtml(JSON.stringify(node.target))}</div>
              <div class="element-code">${this.escapeHtml(node.html)}</div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    ` : ''}

    <!-- Passed Tests -->
    ${passes.length > 0 ? `
    <div class="section">
      <h2>Passed Tests (${summary.totalPasses})</h2>
      <p style="color: #10b981; margin-bottom: 20px;">✓ These accessibility checks passed successfully!</p>
      <ul style="list-style: none; padding: 0;">
        ${passes.slice(0, 20).map(pass => `
          <li style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
            <span style="color: #10b981; margin-right: 8px;">✓</span>
            ${this.escapeHtml(pass.description)}
            <span style="color: #6b7280; font-size: 12px;">(${pass.nodes} element${pass.nodes !== 1 ? 's' : ''})</span>
          </li>
        `).join('')}
        ${passes.length > 20 ? `<li style="padding: 8px 0; color: #6b7280;">... and ${passes.length - 20} more passed tests</li>` : ''}
      </ul>
    </div>
    ` : ''}

    <!-- Footer -->
    <div class="footer">
      <p>Generated by Accessibility Testing Application</p>
      <p>Powered by axe-core | Report generated on ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
    `.trim();
  }

  /**
   * Escape HTML to prevent XSS
   */
  escapeHtml(text) {
    if (typeof text !== 'string') {
      return '';
    }
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
  }
}

module.exports = new ReportService();
