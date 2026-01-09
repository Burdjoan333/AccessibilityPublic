// Verify installation of all testing tools
console.log('Verifying accessibility testing framework installation...\n');

const checks = [
  { name: 'axe-core', check: () => require('axe-core') },
  { name: 'axe-puppeteer', check: () => require('axe-puppeteer') },
  { name: 'pa11y', check: () => require('pa11y') },
  { name: 'pa11y-ci', check: () => require('pa11y-ci') },
  { name: 'puppeteer', check: () => require('puppeteer') },
  { name: 'lighthouse', check: () => require('lighthouse') }
];

let allPassed = true;

checks.forEach(({ name, check }) => {
  try {
    check();
    console.log(`✅ ${name} is installed`);
  } catch (error) {
    console.log(`❌ ${name} is NOT installed`);
    allPassed = false;
  }
});

console.log('\n' + (allPassed 
  ? '✅ All tools are installed correctly!' 
  : '❌ Some tools are missing. Run: npm install'));

process.exit(allPassed ? 0 : 1);
