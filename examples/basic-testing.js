/**
 * Basic Accessibility Testing Examples
 * 
 * This file demonstrates basic usage of the Accessibility Testing Tool
 * to test the sample pages in this repository.
 * 
 * Prerequisites:
 * - Install the Accessibility Testing Tool
 * - Run from the AccessibilityPublic directory
 */

// Adjust the path based on where the testing tool is installed
const path = require('path');

// If the testing tool is installed globally or as a dependency
// const { AccessibilityScanner } = require('accessibility-testing-tool');

// If running from a sibling directory (adjust path as needed)
const AccessibilityScanner = require('../../Accessibilitytesting/src/index').AccessibilityScanner;

/**
 * Test a single file and display results
 */
async function testSingleFile(filePath, description) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Testing: ${description}`);
  console.log(`File: ${filePath}`);
  console.log('='.repeat(60));

  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });

  try {
    const results = await scanner.scanFile(filePath);
    
    console.log('\n📊 Summary:');
    console.log(`  ✅ Passes: ${results.summary.passes}`);
    console.log(`  ❌ Violations: ${results.summary.violations}`);
    console.log(`  ⚠️  Incomplete: ${results.summary.incomplete}`);
    console.log(`  ➖ Inapplicable: ${results.summary.inapplicable}`);
    
    if (results.summary.violations > 0) {
      console.log('\n🔴 Violations by Severity:');
      console.log(`  Critical: ${results.summary.criticalCount}`);
      console.log(`  Serious: ${results.summary.seriousCount}`);
      console.log(`  Moderate: ${results.summary.moderateCount}`);
      console.log(`  Minor: ${results.summary.minorCount}`);
      
      console.log('\n📋 Violation Details:');
      results.violations.forEach((violation, index) => {
        console.log(`\n  ${index + 1}. ${violation.description}`);
        console.log(`     Impact: ${violation.impact}`);
        console.log(`     Help: ${violation.help}`);
        console.log(`     Affected elements: ${violation.nodes.length}`);
        console.log(`     Learn more: ${violation.helpUrl}`);
      });
    } else {
      console.log('\n✅ No violations found!');
    }
    
    return results;
  } catch (error) {
    console.error(`\n❌ Error testing file: ${error.message}`);
    return null;
  }
}

/**
 * Compare good vs bad examples
 */
async function compareExamples(goodFile, badFile, category) {
  console.log(`\n${'#'.repeat(60)}`);
  console.log(`Comparing ${category} Examples`);
  console.log('#'.repeat(60));
  
  const goodResults = await testSingleFile(goodFile, `${category} - Good Example`);
  const badResults = await testSingleFile(badFile, `${category} - Bad Example`);
  
  if (goodResults && badResults) {
    console.log(`\n📈 Comparison Summary for ${category}:`);
    console.log(`  Good Example Violations: ${goodResults.summary.violations}`);
    console.log(`  Bad Example Violations: ${badResults.summary.violations}`);
    console.log(`  Difference: ${badResults.summary.violations - goodResults.summary.violations} more violations in bad example`);
  }
}

/**
 * Main function to run all basic tests
 */
async function main() {
  console.log('🚀 Starting Accessibility Testing Examples\n');
  
  const testCasesDir = path.join(__dirname, '../test-cases');
  
  // Example 1: Test a single good example
  console.log('\n' + '='.repeat(60));
  console.log('EXAMPLE 1: Testing a Single File');
  console.log('='.repeat(60));
  await testSingleFile(
    path.join(testCasesDir, 'keyboard-navigation/good-example.html'),
    'Keyboard Navigation - Good Example'
  );
  
  // Example 2: Test a single bad example
  console.log('\n' + '='.repeat(60));
  console.log('EXAMPLE 2: Testing a File with Issues');
  console.log('='.repeat(60));
  await testSingleFile(
    path.join(testCasesDir, 'color-contrast/bad-example.html'),
    'Color Contrast - Bad Example'
  );
  
  // Example 3: Compare good vs bad examples
  console.log('\n' + '='.repeat(60));
  console.log('EXAMPLE 3: Comparing Good vs Bad Examples');
  console.log('='.repeat(60));
  
  await compareExamples(
    path.join(testCasesDir, 'images-alt-text/good-example.html'),
    path.join(testCasesDir, 'images-alt-text/bad-example.html'),
    'Alt Text for Images'
  );
  
  // Example 4: Test with different WCAG levels
  console.log('\n' + '='.repeat(60));
  console.log('EXAMPLE 4: Testing with Different WCAG Levels');
  console.log('='.repeat(60));
  
  const testFile = path.join(testCasesDir, 'color-contrast/good-example.html');
  
  console.log('\nTesting with WCAG Level AA:');
  const scannerAA = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });
  const resultsAA = await scannerAA.scanFile(testFile);
  console.log(`  Violations: ${resultsAA.summary.violations}`);
  
  console.log('\nTesting with WCAG Level AAA:');
  const scannerAAA = new AccessibilityScanner({
    wcagLevel: 'AAA',
    wcagVersion: '2.1'
  });
  const resultsAAA = await scannerAAA.scanFile(testFile);
  console.log(`  Violations: ${resultsAAA.summary.violations}`);
  
  console.log('\n✨ All examples completed!\n');
}

// Run the examples
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  testSingleFile,
  compareExamples
};
