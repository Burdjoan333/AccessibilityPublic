/**
 * Example: Basic Usage
 * Demonstrates how to use the Accessibility Testing Framework
 */

const AccessibilityTestingFramework = require('../index');

async function runBasicTest() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('  Accessibility Testing Framework - Basic Usage Example');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Sample HTML with accessibility issues
  const sampleHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>Sample Page</title>
</head>
<body>
    <h2>Welcome to Our Site</h2>
    <img src="logo.png">
    <div onclick="handleClick()">Click me</div>
    <form>
        <input type="text" name="username">
        <input type="email" name="email">
        <button type="submit">Submit</button>
    </form>
    <a>Link without href</a>
    <table>
        <tr>
            <td>Cell 1</td>
            <td>Cell 2</td>
        </tr>
    </table>
</body>
</html>
  `;

  // Initialize the framework
  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA',
    format: 'text'
  });

  console.log('Running Tests...\n');

  // Test 1: Automated accessibility testing
  console.log('1. Running automated accessibility tests...');
  const accessibilityResults = await framework.runAccessibilityTests('sample.html', {
    context: sampleHTML
  });
  console.log(`   ✓ Found ${accessibilityResults.violations.length} violations\n`);

  // Test 2: Screen reader compatibility check
  console.log('2. Checking screen reader compatibility...');
  const screenReaderResults = framework.checkScreenReaderCompatibility(sampleHTML);
  console.log(`   ✓ Compatibility score: ${screenReaderResults.summary.compatibilityScore}%\n`);

  // Test 3: JAWS-specific checks
  console.log('3. Checking JAWS compatibility...');
  const jawsResults = framework.checkJAWSCompatibility(sampleHTML);
  console.log(`   ✓ JAWS compatible: ${jawsResults.compatible ? 'Yes' : 'No'}\n`);

  // Generate and display report
  console.log('4. Generating report...\n');
  const report = framework.generateReport({ format: 'text' });
  console.log(report);

  // Display summary
  const summary = framework.getSummary();
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('FINAL SUMMARY');
  console.log('═══════════════════════════════════════════════════════════');
  console.log(`Total Tests Run: ${summary.totalTests}`);
  console.log(`Total Violations: ${summary.totalViolations}`);
  console.log(`Total Passes: ${summary.totalPasses}`);
  console.log('═══════════════════════════════════════════════════════════\n');

  // Save report to file
  console.log('5. Saving report to file...');
  await framework.saveReport('./reports/basic-test-report.txt', { format: 'text' });
  console.log('   ✓ Report saved to ./reports/basic-test-report.txt\n');

  // Also generate HTML report
  await framework.saveReport('./reports/basic-test-report.html', { format: 'html' });
  console.log('   ✓ HTML report saved to ./reports/basic-test-report.html\n');

  // Generate JSON report for further processing
  await framework.saveReport('./reports/basic-test-results.json', { format: 'json' });
  console.log('   ✓ JSON results saved to ./reports/basic-test-results.json\n');

  console.log('Example completed successfully!');
}

// Run the example
runBasicTest().catch(error => {
  console.error('Error running example:', error);
  process.exit(1);
});
