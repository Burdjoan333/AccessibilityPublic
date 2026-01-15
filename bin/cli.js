#!/usr/bin/env node

/**
 * CLI Interface for Accessibility Testing Framework
 */

const { Command } = require('commander');
const AccessibilityTestingFramework = require('../index');
const fs = require('fs');
const path = require('path');

const program = new Command();

program
  .name('a11y-test')
  .description('Accessibility Testing Framework CLI')
  .version('1.0.0');

program
  .command('test <url>')
  .description('Run accessibility tests on a URL or file')
  .option('-o, --output <file>', 'Output file for report')
  .option('-f, --format <format>', 'Report format (text, json, html, markdown)', 'text')
  .option('-l, --level <level>', 'WCAG level (A, AA, AAA)', 'AA')
  .option('--jaws', 'Include JAWS-specific tests')
  .option('--screen-reader', 'Include general screen reader tests')
  .action(async (url, options) => {
    try {
      console.log(`Testing: ${url}`);
      console.log(`WCAG Level: ${options.level}`);
      console.log('─'.repeat(60));

      const framework = new AccessibilityTestingFramework({
        wcagLevel: options.level,
        format: options.format
      });

      // Read content if it's a file
      let content = url;
      if (fs.existsSync(url)) {
        content = fs.readFileSync(url, 'utf8');
      }

      // Run tests
      await framework.runAccessibilityTests(url);

      if (options.screenReader) {
        framework.checkScreenReaderCompatibility(content);
      }

      if (options.jaws) {
        framework.checkJAWSCompatibility(content);
      }

      // Generate report
      const report = framework.generateReport({ format: options.format });

      // Output report
      if (options.output) {
        await framework.saveReport(options.output, { format: options.format });
        console.log(`\nReport saved to: ${options.output}`);
      } else {
        console.log('\n' + report);
      }

      // Print summary
      const summary = framework.getSummary();
      console.log('\n' + '═'.repeat(60));
      console.log('SUMMARY');
      console.log('═'.repeat(60));
      console.log(`Total Tests: ${summary.totalTests}`);
      console.log(`Total Violations: ${summary.totalViolations}`);
      console.log(`Total Passes: ${summary.totalPasses}`);
      
      // Exit with appropriate code
      process.exit(summary.totalViolations > 0 ? 1 : 0);
    } catch (error) {
      console.error('Error running tests:', error.message);
      process.exit(1);
    }
  });

program
  .command('report <results-file>')
  .description('Generate report from saved test results')
  .option('-o, --output <file>', 'Output file for report')
  .option('-f, --format <format>', 'Report format (text, json, html, markdown)', 'text')
  .action(async (resultsFile, options) => {
    try {
      const results = JSON.parse(fs.readFileSync(resultsFile, 'utf8'));
      
      const framework = new AccessibilityTestingFramework({
        format: options.format
      });

      framework.results = results.results || results;

      const report = framework.generateReport({ format: options.format });

      if (options.output) {
        await framework.saveReport(options.output, { format: options.format });
        console.log(`Report saved to: ${options.output}`);
      } else {
        console.log(report);
      }
    } catch (error) {
      console.error('Error generating report:', error.message);
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
