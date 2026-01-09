const pa11y = require('pa11y');
const fs = require('fs');
const path = require('path');

async function runPa11yTest(url) {
  console.log(`Running pa11y tests on: ${url}`);
  
  try {
    const results = await pa11y(url, {
      standard: 'WCAG2AA',
      timeout: 30000,
      wait: 1000,
      chromeLaunchConfig: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
    });
    
    // Save results
    const reportsDir = path.join(__dirname, '../reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    
    fs.writeFileSync(
      path.join(reportsDir, 'pa11y-results.json'),
      JSON.stringify(results, null, 2)
    );
    
    // Print summary
    console.log('\n=== pa11y Test Results ===');
    console.log(`Total Issues: ${results.issues.length}`);
    
    const byType = results.issues.reduce((acc, issue) => {
      acc[issue.type] = (acc[issue.type] || 0) + 1;
      return acc;
    }, {});
    
    Object.entries(byType).forEach(([type, count]) => {
      console.log(`  ${type}: ${count}`);
    });
    
    console.log(`\nFull report saved to: ${path.join(reportsDir, 'pa11y-results.json')}`);
    
    return results;
  } catch (error) {
    console.error('Error running pa11y:', error.message);
    throw error;
  }
}

// CLI usage
if (require.main === module) {
  const url = process.argv[2] || 'http://localhost:3000';
  runPa11yTest(url).catch(console.error);
}

module.exports = { runPa11yTest };
