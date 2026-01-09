const { AxePuppeteer } = require('axe-puppeteer');
const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const axeConfig = require('../config/axe.config');

async function runAxeTests(url) {
  console.log(`Running axe-core tests on: ${url}`);
  
  const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });
    
    const results = await new AxePuppeteer(page)
      .configure(axeConfig)
      .analyze();
    
    // Save results
    const reportsDir = path.join(__dirname, '../reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }
    
    fs.writeFileSync(
      path.join(reportsDir, 'axe-results.json'),
      JSON.stringify(results, null, 2)
    );
    
    // Print summary
    console.log('\n=== axe-core Test Results ===');
    console.log(`Violations: ${results.violations.length}`);
    console.log(`Passes: ${results.passes.length}`);
    console.log(`Incomplete: ${results.incomplete.length}`);
    
    if (results.violations.length > 0) {
      console.log('\nViolations by Impact:');
      const bySeverity = results.violations.reduce((acc, v) => {
        acc[v.impact] = (acc[v.impact] || 0) + 1;
        return acc;
      }, {});
      Object.entries(bySeverity).forEach(([impact, count]) => {
        console.log(`  ${impact}: ${count}`);
      });
    }
    
    console.log(`\nFull report saved to: ${path.join(reportsDir, 'axe-results.json')}`);
    
    return results;
  } finally {
    await browser.close();
  }
}

// CLI usage
if (require.main === module) {
  const url = process.argv[2] || 'http://localhost:3000';
  runAxeTests(url).catch(console.error);
}

module.exports = { runAxeTests };
