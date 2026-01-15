/**
 * Report Generator Module
 * Generates comprehensive accessibility test reports in various formats
 */

const fs = require('fs');
const path = require('path');

class ReportGenerator {
  constructor(config = {}) {
    this.config = {
      format: config.format || 'text',
      includeDetails: config.includeDetails !== false,
      includeSummary: config.includeSummary !== false,
      ...config
    };
  }

  /**
   * Generate report from test results
   * @param {Array} results - Test results
   * @param {Object} options - Report options
   * @returns {string} Generated report
   */
  generate(results, options = {}) {
    const reportOptions = { ...this.config, ...options };
    const format = reportOptions.format || 'text';

    switch (format.toLowerCase()) {
      case 'json':
        return this.generateJSON(results, reportOptions);
      case 'html':
        return this.generateHTML(results, reportOptions);
      case 'markdown':
      case 'md':
        return this.generateMarkdown(results, reportOptions);
      case 'text':
      default:
        return this.generateText(results, reportOptions);
    }
  }

  /**
   * Generate text report
   */
  generateText(results, options) {
    let report = '';
    report += '═══════════════════════════════════════════════════════════\n';
    report += '        ACCESSIBILITY TEST REPORT\n';
    report += '═══════════════════════════════════════════════════════════\n';
    report += `Generated: ${new Date().toLocaleString()}\n`;
    report += `Total Tests: ${results.length}\n`;
    report += '═══════════════════════════════════════════════════════════\n\n';

    // Summary section
    if (options.includeSummary) {
      report += this.generateSummaryText(results);
      report += '\n';
    }

    // Detailed results
    if (options.includeDetails) {
      results.forEach((result, index) => {
        report += `\n${'─'.repeat(60)}\n`;
        report += `TEST ${index + 1}: ${result.type.toUpperCase()}\n`;
        report += `${'─'.repeat(60)}\n`;
        report += `Timestamp: ${result.timestamp}\n`;
        
        if (result.url) {
          report += `URL: ${result.url}\n`;
        }

        report += '\n';
        report += this.formatResultText(result.results);
        report += '\n';
      });
    }

    report += '\n═══════════════════════════════════════════════════════════\n';
    report += '                    END OF REPORT\n';
    report += '═══════════════════════════════════════════════════════════\n';

    return report;
  }

  /**
   * Generate summary text
   */
  generateSummaryText(results) {
    let summary = 'SUMMARY\n';
    summary += '─'.repeat(60) + '\n';

    let totalViolations = 0;
    let totalWarnings = 0;
    let totalPasses = 0;
    let criticalIssues = 0;
    let seriousIssues = 0;

    results.forEach(result => {
      if (result.results.violations) {
        totalViolations += result.results.violations.length;
        result.results.violations.forEach(v => {
          if (v.impact === 'critical') criticalIssues++;
          if (v.impact === 'serious') seriousIssues++;
        });
      }
      if (result.results.warnings) {
        totalWarnings += result.results.warnings.length;
      }
      if (result.results.passes) {
        totalPasses += result.results.passes.length;
      }
      if (result.results.issues) {
        totalViolations += result.results.issues.length;
      }
    });

    summary += `Total Violations: ${totalViolations}\n`;
    summary += `  - Critical: ${criticalIssues}\n`;
    summary += `  - Serious: ${seriousIssues}\n`;
    summary += `Total Warnings: ${totalWarnings}\n`;
    summary += `Total Passes: ${totalPasses}\n`;
    summary += '\n';

    // Overall status
    if (totalViolations === 0) {
      summary += 'Status: ✓ PASSED - No accessibility violations found\n';
    } else if (criticalIssues > 0) {
      summary += 'Status: ✗ FAILED - Critical accessibility issues found\n';
    } else {
      summary += 'Status: ⚠ WARNING - Accessibility issues need attention\n';
    }

    return summary;
  }

  /**
   * Format result as text
   */
  formatResultText(result) {
    let text = '';

    if (result.violations && result.violations.length > 0) {
      text += `VIOLATIONS (${result.violations.length}):\n`;
      result.violations.forEach((violation, index) => {
        text += `\n  ${index + 1}. ${violation.id}\n`;
        text += `     Impact: ${violation.impact || 'N/A'}\n`;
        text += `     Description: ${violation.description || violation.message}\n`;
        if (violation.help) {
          text += `     Help: ${violation.help}\n`;
        }
        if (violation.nodes && violation.nodes.length > 0) {
          text += `     Affected Elements: ${violation.nodes.length}\n`;
        }
      });
      text += '\n';
    }

    if (result.issues && result.issues.length > 0) {
      text += `ISSUES (${result.issues.length}):\n`;
      result.issues.forEach((issue, index) => {
        text += `\n  ${index + 1}. ${issue.rule}\n`;
        text += `     Severity: ${issue.severity}\n`;
        text += `     Message: ${issue.message}\n`;
        text += `     Impact: ${issue.impact}\n`;
      });
      text += '\n';
    }

    if (result.warnings && result.warnings.length > 0) {
      text += `WARNINGS (${result.warnings.length}):\n`;
      result.warnings.forEach((warning, index) => {
        text += `  ${index + 1}. ${warning.message || warning.rule}\n`;
      });
      text += '\n';
    }

    if (result.recommendations && result.recommendations.length > 0) {
      text += `RECOMMENDATIONS (${result.recommendations.length}):\n`;
      result.recommendations.forEach((rec, index) => {
        text += `  ${index + 1}. ${rec.message || rec.rule}\n`;
      });
      text += '\n';
    }

    if (result.passes && result.passes.length > 0) {
      text += `PASSED CHECKS: ${result.passes.length}\n\n`;
    }

    if (result.summary) {
      text += 'SUMMARY:\n';
      Object.keys(result.summary).forEach(key => {
        text += `  ${key}: ${result.summary[key]}\n`;
      });
    }

    return text;
  }

  /**
   * Generate JSON report
   */
  generateJSON(results, options) {
    const report = {
      timestamp: new Date().toISOString(),
      totalTests: results.length,
      results: results
    };

    if (options.includeSummary) {
      report.summary = this.calculateSummary(results);
    }

    return JSON.stringify(report, null, 2);
  }

  /**
   * Generate HTML report
   */
  generateHTML(results, options) {
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accessibility Test Report</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            line-height: 1.6;
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .header {
            background: #2c3e50;
            color: white;
            padding: 30px;
            border-radius: 8px;
            margin-bottom: 30px;
        }
        .header h1 {
            margin: 0;
            font-size: 2em;
        }
        .summary {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .summary h2 {
            margin-top: 0;
            color: #2c3e50;
        }
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }
        .stat {
            background: #ecf0f1;
            padding: 15px;
            border-radius: 5px;
            text-align: center;
        }
        .stat-value {
            font-size: 2em;
            font-weight: bold;
            color: #2c3e50;
        }
        .stat-label {
            color: #7f8c8d;
            font-size: 0.9em;
            margin-top: 5px;
        }
        .test-result {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .test-result h3 {
            margin-top: 0;
            color: #2c3e50;
            border-bottom: 2px solid #ecf0f1;
            padding-bottom: 10px;
        }
        .violation {
            background: #fee;
            border-left: 4px solid #e74c3c;
            padding: 15px;
            margin: 10px 0;
            border-radius: 4px;
        }
        .warning {
            background: #ffeaa7;
            border-left: 4px solid #f39c12;
            padding: 15px;
            margin: 10px 0;
            border-radius: 4px;
        }
        .pass {
            background: #d5f4e6;
            border-left: 4px solid #27ae60;
            padding: 15px;
            margin: 10px 0;
            border-radius: 4px;
        }
        .impact-critical { color: #c0392b; font-weight: bold; }
        .impact-serious { color: #e67e22; font-weight: bold; }
        .impact-moderate { color: #f39c12; }
        .impact-minor { color: #3498db; }
        .badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 3px;
            font-size: 0.85em;
            font-weight: bold;
            margin-right: 8px;
        }
        .badge-critical { background: #e74c3c; color: white; }
        .badge-serious { background: #e67e22; color: white; }
        .badge-warning { background: #f39c12; color: white; }
        .badge-pass { background: #27ae60; color: white; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🔍 Accessibility Test Report</h1>
        <p>Generated: ${new Date().toLocaleString()}</p>
    </div>
`;

    if (options.includeSummary) {
      html += this.generateHTMLSummary(results);
    }

    if (options.includeDetails) {
      results.forEach((result, index) => {
        html += this.formatResultHTML(result, index);
      });
    }

    html += `
</body>
</html>`;

    return html;
  }

  /**
   * Generate HTML summary
   */
  generateHTMLSummary(results) {
    const summary = this.calculateSummary(results);
    
    return `
    <div class="summary">
        <h2>Summary</h2>
        <div class="stats">
            <div class="stat">
                <div class="stat-value">${summary.totalViolations}</div>
                <div class="stat-label">Violations</div>
            </div>
            <div class="stat">
                <div class="stat-value">${summary.criticalIssues}</div>
                <div class="stat-label">Critical</div>
            </div>
            <div class="stat">
                <div class="stat-value">${summary.seriousIssues}</div>
                <div class="stat-label">Serious</div>
            </div>
            <div class="stat">
                <div class="stat-value">${summary.totalWarnings}</div>
                <div class="stat-label">Warnings</div>
            </div>
            <div class="stat">
                <div class="stat-value">${summary.totalPasses}</div>
                <div class="stat-label">Passed</div>
            </div>
        </div>
    </div>
`;
  }

  /**
   * Format result as HTML
   */
  formatResultHTML(result, index) {
    let html = `
    <div class="test-result">
        <h3>Test ${index + 1}: ${result.type.toUpperCase()}</h3>
        <p><strong>Timestamp:</strong> ${result.timestamp}</p>
`;

    if (result.url) {
      html += `        <p><strong>URL:</strong> ${result.url}</p>\n`;
    }

    const res = result.results;

    if (res.violations && res.violations.length > 0) {
      html += `        <h4>Violations (${res.violations.length})</h4>\n`;
      res.violations.forEach(violation => {
        const impact = violation.impact || 'unknown';
        html += `
        <div class="violation">
            <span class="badge badge-critical">${impact.toUpperCase()}</span>
            <strong>${violation.id || violation.rule}</strong>
            <p>${violation.description || violation.message}</p>
            ${violation.help ? `<p><em>${violation.help}</em></p>` : ''}
        </div>
`;
      });
    }

    if (res.issues && res.issues.length > 0) {
      html += `        <h4>Issues (${res.issues.length})</h4>\n`;
      res.issues.forEach(issue => {
        html += `
        <div class="violation">
            <span class="badge badge-serious">${issue.severity.toUpperCase()}</span>
            <strong>${issue.rule}</strong>
            <p>${issue.message}</p>
            <p><em>Impact: ${issue.impact}</em></p>
        </div>
`;
      });
    }

    if (res.warnings && res.warnings.length > 0) {
      html += `        <h4>Warnings (${res.warnings.length})</h4>\n`;
      res.warnings.forEach(warning => {
        html += `        <div class="warning">${warning.message || warning.rule}</div>\n`;
      });
    }

    if (res.passes && res.passes.length > 0) {
      html += `        <div class="pass">✓ ${res.passes.length} checks passed</div>\n`;
    }

    html += `    </div>\n`;

    return html;
  }

  /**
   * Generate Markdown report
   */
  generateMarkdown(results, options) {
    let md = '# Accessibility Test Report\n\n';
    md += `**Generated:** ${new Date().toLocaleString()}\n\n`;
    md += `**Total Tests:** ${results.length}\n\n`;
    md += '---\n\n';

    if (options.includeSummary) {
      md += this.generateMarkdownSummary(results);
      md += '\n';
    }

    if (options.includeDetails) {
      results.forEach((result, index) => {
        md += `## Test ${index + 1}: ${result.type.toUpperCase()}\n\n`;
        md += `**Timestamp:** ${result.timestamp}\n\n`;
        if (result.url) {
          md += `**URL:** ${result.url}\n\n`;
        }
        md += this.formatResultMarkdown(result.results);
        md += '\n---\n\n';
      });
    }

    return md;
  }

  /**
   * Generate Markdown summary
   */
  generateMarkdownSummary(results) {
    const summary = this.calculateSummary(results);
    
    let md = '## Summary\n\n';
    md += '| Metric | Count |\n';
    md += '|--------|-------|\n';
    md += `| Total Violations | ${summary.totalViolations} |\n`;
    md += `| Critical Issues | ${summary.criticalIssues} |\n`;
    md += `| Serious Issues | ${summary.seriousIssues} |\n`;
    md += `| Warnings | ${summary.totalWarnings} |\n`;
    md += `| Passed Checks | ${summary.totalPasses} |\n\n`;

    return md;
  }

  /**
   * Format result as Markdown
   */
  formatResultMarkdown(result) {
    let md = '';

    if (result.violations && result.violations.length > 0) {
      md += `### ❌ Violations (${result.violations.length})\n\n`;
      result.violations.forEach((violation, index) => {
        md += `${index + 1}. **${violation.id || violation.rule}**\n`;
        md += `   - Impact: ${violation.impact || 'N/A'}\n`;
        md += `   - ${violation.description || violation.message}\n`;
        if (violation.help) {
          md += `   - Help: ${violation.help}\n`;
        }
        md += '\n';
      });
    }

    if (result.issues && result.issues.length > 0) {
      md += `### ⚠️ Issues (${result.issues.length})\n\n`;
      result.issues.forEach((issue, index) => {
        md += `${index + 1}. **${issue.rule}** (${issue.severity})\n`;
        md += `   - ${issue.message}\n`;
        md += `   - Impact: ${issue.impact}\n\n`;
      });
    }

    if (result.warnings && result.warnings.length > 0) {
      md += `### ⚠️ Warnings (${result.warnings.length})\n\n`;
      result.warnings.forEach((warning, index) => {
        md += `${index + 1}. ${warning.message || warning.rule}\n`;
      });
      md += '\n';
    }

    if (result.passes && result.passes.length > 0) {
      md += `### ✅ Passed (${result.passes.length})\n\n`;
    }

    return md;
  }

  /**
   * Calculate summary statistics
   */
  calculateSummary(results) {
    const summary = {
      totalViolations: 0,
      totalWarnings: 0,
      totalPasses: 0,
      criticalIssues: 0,
      seriousIssues: 0,
      moderateIssues: 0,
      minorIssues: 0
    };

    results.forEach(result => {
      if (result.results.violations) {
        summary.totalViolations += result.results.violations.length;
        result.results.violations.forEach(v => {
          switch (v.impact) {
            case 'critical':
              summary.criticalIssues++;
              break;
            case 'serious':
              summary.seriousIssues++;
              break;
            case 'moderate':
              summary.moderateIssues++;
              break;
            case 'minor':
              summary.minorIssues++;
              break;
          }
        });
      }
      if (result.results.warnings) {
        summary.totalWarnings += result.results.warnings.length;
      }
      if (result.results.passes) {
        summary.totalPasses += result.results.passes.length;
      }
      if (result.results.issues) {
        summary.totalViolations += result.results.issues.length;
      }
    });

    return summary;
  }

  /**
   * Save report to file
   * @param {string} report - Report content
   * @param {string} filepath - File path
   */
  async save(report, filepath) {
    return new Promise((resolve, reject) => {
      const dir = path.dirname(filepath);
      
      // Create directory if it doesn't exist
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFile(filepath, report, 'utf8', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve(filepath);
        }
      });
    });
  }
}

module.exports = ReportGenerator;
