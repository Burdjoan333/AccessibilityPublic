/**
 * Automated Test Suite for All Test Cases
 * 
 * This script runs automated accessibility tests on all test case files
 * and generates a comprehensive report.
 * 
 * Usage:
 *   node examples/automated-suite.js
 */

const fs = require('fs');
const path = require('path');

// Adjust based on installation location
const AccessibilityScanner = require('../../Accessibilitytesting/src/index').AccessibilityScanner;

/**
 * Find all HTML files in a directory
 */
function findHtmlFiles(dir) {
  const files = [];
  
  function traverse(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        traverse(fullPath);
      } else if (item.endsWith('.html')) {
        files.push(fullPath);
      }
    }
  }
  
  traverse(dir);
  return files;
}

/**
 * Categorize test files
 */
function categorizeFiles(files) {
  const categories = {};
  
  files.forEach(file => {
    const relativePath = path.relative(path.join(__dirname, '../test-cases'), file);
    const parts = relativePath.split(path.sep);
    const category = parts[0];
    const fileName = parts[parts.length - 1];
    
    if (!categories[category]) {
      categories[category] = {
        good: [],
        bad: [],
        mixed: []
      };
    }
    
    if (fileName.includes('good')) {
      categories[category].good.push(file);
    } else if (fileName.includes('bad')) {
      categories[category].bad.push(file);
    } else {
      categories[category].mixed.push(file);
    }
  });
  
  return categories;
}

/**
 * Test all files in a category
 */
async function testCategory(category, files, scanner) {
  const results = {
    category,
    totalViolations: 0,
    totalPasses: 0,
    files: {}
  };
  
  for (const [type, fileList] of Object.entries(files)) {
    for (const file of fileList) {
      const fileName = path.basename(file);
      console.log(`  Testing: ${fileName}...`);
      
      try {
        const scanResult = await scanner.scanFile(file);
        results.files[fileName] = {
          violations: scanResult.summary.violations,
          passes: scanResult.summary.passes,
          critical: scanResult.summary.criticalCount,
          serious: scanResult.summary.seriousCount,
          moderate: scanResult.summary.moderateCount,
          minor: scanResult.summary.minorCount,
          topViolations: scanResult.violations.slice(0, 3).map(v => ({
            description: v.description,
            impact: v.impact,
            count: v.nodes.length
          }))
        };
        
        results.totalViolations += scanResult.summary.violations;
        results.totalPasses += scanResult.summary.passes;
      } catch (error) {
        console.error(`    ❌ Error: ${error.message}`);
        results.files[fileName] = {
          error: error.message
        };
      }
    }
  }
  
  return results;
}

/**
 * Generate summary report
 */
function generateReport(allResults) {
  console.log('\n' + '='.repeat(80));
  console.log('COMPREHENSIVE ACCESSIBILITY TEST REPORT');
  console.log('='.repeat(80));
  console.log(`Generated: ${new Date().toISOString()}`);
  console.log('='.repeat(80));
  
  let totalViolations = 0;
  let totalPasses = 0;
  let totalCritical = 0;
  let totalSerious = 0;
  
  for (const result of allResults) {
    console.log(`\n📁 Category: ${result.category.toUpperCase()}`);
    console.log('─'.repeat(80));
    
    totalViolations += result.totalViolations;
    totalPasses += result.totalPasses;
    
    for (const [fileName, fileResult] of Object.entries(result.files)) {
      if (fileResult.error) {
        console.log(`\n  ❌ ${fileName}: ERROR - ${fileResult.error}`);
        continue;
      }
      
      const isGood = fileName.includes('good');
      const status = fileResult.violations === 0 ? '✅' : '❌';
      
      console.log(`\n  ${status} ${fileName}`);
      console.log(`     Violations: ${fileResult.violations} | Passes: ${fileResult.passes}`);
      
      if (fileResult.violations > 0) {
        console.log(`     Severity: Critical(${fileResult.critical}) Serious(${fileResult.serious}) Moderate(${fileResult.moderate}) Minor(${fileResult.minor})`);
        
        if (fileResult.topViolations.length > 0) {
          console.log(`     Top Issues:`);
          fileResult.topViolations.forEach((v, i) => {
            console.log(`       ${i + 1}. ${v.description} (${v.impact}) - ${v.count} occurrences`);
          });
        }
      }
      
      // Validate expectations
      if (isGood && fileResult.violations > 0) {
        console.log(`     ⚠️  WARNING: Good example has violations!`);
      } else if (!isGood && fileResult.violations === 0) {
        console.log(`     ⚠️  WARNING: Bad example has no violations!`);
      }
      
      totalCritical += fileResult.critical || 0;
      totalSerious += fileResult.serious || 0;
    }
  }
  
  console.log('\n' + '='.repeat(80));
  console.log('OVERALL SUMMARY');
  console.log('='.repeat(80));
  console.log(`Total Test Cases: ${allResults.reduce((sum, r) => sum + Object.keys(r.files).length, 0)}`);
  console.log(`Total Violations: ${totalViolations}`);
  console.log(`Total Passes: ${totalPasses}`);
  console.log(`Critical Issues: ${totalCritical}`);
  console.log(`Serious Issues: ${totalSerious}`);
  console.log('='.repeat(80));
  
  return {
    totalViolations,
    totalPasses,
    totalCritical,
    totalSerious,
    categories: allResults
  };
}

/**
 * Main function
 */
async function runAllTests() {
  console.log('🚀 Starting Automated Accessibility Test Suite\n');
  
  const testCasesDir = path.join(__dirname, '../test-cases');
  
  // Check if directory exists
  if (!fs.existsSync(testCasesDir)) {
    console.error(`❌ Test cases directory not found: ${testCasesDir}`);
    process.exit(1);
  }
  
  // Find all test files
  console.log('🔍 Finding test cases...');
  const htmlFiles = findHtmlFiles(testCasesDir);
  console.log(`   Found ${htmlFiles.length} test files\n`);
  
  // Categorize files
  const categories = categorizeFiles(htmlFiles);
  console.log('📂 Categories found:');
  for (const [category, files] of Object.entries(categories)) {
    const total = files.good.length + files.bad.length + files.mixed.length;
    console.log(`   - ${category}: ${total} files`);
  }
  console.log('');
  
  // Create scanner
  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });
  
  // Test each category
  const allResults = [];
  for (const [category, files] of Object.entries(categories)) {
    console.log(`\n🧪 Testing category: ${category.toUpperCase()}`);
    const result = await testCategory(category, files, scanner);
    allResults.push(result);
  }
  
  // Generate report
  const summary = generateReport(allResults);
  
  // Save report to file
  const reportPath = path.join(__dirname, '../test-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(summary, null, 2));
  console.log(`\n💾 Detailed report saved to: ${reportPath}`);
  
  console.log('\n✨ Test suite completed!\n');
  
  return summary;
}

// Run if called directly
if (require.main === module) {
  runAllTests()
    .then(() => process.exit(0))
    .catch(error => {
      console.error('❌ Fatal error:', error);
      process.exit(1);
    });
}

module.exports = {
  runAllTests,
  findHtmlFiles,
  categorizeFiles
};
