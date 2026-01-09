// Template for creating axe-core test files

const { AxePuppeteer } = require('axe-puppeteer');
const puppeteer = require('puppeteer');

async function testMyPage() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Navigate to your page
  await page.goto('YOUR_URL_HERE');
  
  // Run axe tests
  const results = await new AxePuppeteer(page)
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  
  // Check results
  console.log('Violations:', results.violations.length);
  
  // Print violations
  results.violations.forEach(violation => {
    console.log(`\n${violation.id}: ${violation.description}`);
    console.log(`Impact: ${violation.impact}`);
    console.log(`Help: ${violation.helpUrl}`);
  });
  
  await browser.close();
}

testMyPage().catch(console.error);
