/**
 * Accessibility Testing Framework
 * Main entry point for the accessibility testing framework
 */

const AccessibilityTester = require('./core/tester');
const ScreenReaderChecker = require('./core/screen-reader-checker');
const ReportGenerator = require('./reporting/report-generator');
const { validateConfig } = require('./validators/config-validator');

class AccessibilityTestingFramework {
  constructor(config = {}) {
    this.config = validateConfig(config);
    this.tester = new AccessibilityTester(this.config);
    this.screenReaderChecker = new ScreenReaderChecker(this.config);
    this.reportGenerator = new ReportGenerator(this.config);
    this.results = [];
  }

  /**
   * Run automated accessibility tests
   * @param {string} url - URL or HTML content to test
   * @param {Object} options - Test options
   * @returns {Promise<Object>} Test results
   */
  async runAccessibilityTests(url, options = {}) {
    console.log(`Running accessibility tests on: ${url}`);
    const results = await this.tester.test(url, options);
    this.results.push({
      type: 'accessibility',
      url,
      timestamp: new Date().toISOString(),
      results
    });
    return results;
  }

  /**
   * Check screen reader compatibility
   * @param {string} html - HTML content to check
   * @param {Object} options - Check options
   * @returns {Object} Screen reader compatibility results
   */
  checkScreenReaderCompatibility(html, options = {}) {
    console.log('Checking screen reader compatibility...');
    const results = this.screenReaderChecker.check(html, options);
    this.results.push({
      type: 'screen-reader',
      timestamp: new Date().toISOString(),
      results
    });
    return results;
  }

  /**
   * Check JAWS-specific compatibility
   * @param {string} html - HTML content to check
   * @returns {Object} JAWS compatibility results
   */
  checkJAWSCompatibility(html) {
    console.log('Checking JAWS compatibility...');
    const results = this.screenReaderChecker.checkJAWS(html);
    this.results.push({
      type: 'jaws',
      timestamp: new Date().toISOString(),
      results
    });
    return results;
  }

  /**
   * Generate test report
   * @param {Object} options - Report options
   * @returns {string} Generated report
   */
  generateReport(options = {}) {
    console.log('Generating accessibility test report...');
    return this.reportGenerator.generate(this.results, options);
  }

  /**
   * Save report to file
   * @param {string} filepath - Path to save the report
   * @param {Object} options - Report options
   */
  async saveReport(filepath, options = {}) {
    const report = this.generateReport(options);
    await this.reportGenerator.save(report, filepath);
    console.log(`Report saved to: ${filepath}`);
  }

  /**
   * Get all test results
   * @returns {Array} All test results
   */
  getResults() {
    return this.results;
  }

  /**
   * Clear all test results
   */
  clearResults() {
    this.results = [];
  }

  /**
   * Get summary statistics
   * @returns {Object} Summary statistics
   */
  getSummary() {
    const summary = {
      totalTests: this.results.length,
      byType: {},
      totalViolations: 0,
      totalPasses: 0,
      totalIncomplete: 0
    };

    this.results.forEach(result => {
      if (!summary.byType[result.type]) {
        summary.byType[result.type] = 0;
      }
      summary.byType[result.type]++;

      if (result.results.violations) {
        summary.totalViolations += result.results.violations.length;
      }
      if (result.results.passes) {
        summary.totalPasses += result.results.passes.length;
      }
      if (result.results.incomplete) {
        summary.totalIncomplete += result.results.incomplete.length;
      }
    });

    return summary;
  }
}

module.exports = AccessibilityTestingFramework;
