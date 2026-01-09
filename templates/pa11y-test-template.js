// Template for creating pa11y test files

const pa11y = require('pa11y');

async function testMyPage() {
  try {
    const results = await pa11y('YOUR_URL_HERE', {
      standard: 'WCAG2AA',
      
      // Optional: Run actions before testing
      actions: [
        // 'click element #button',
        // 'wait for element #result to be visible',
        // 'set field #email to test@example.com'
      ],
      
      // Optional: Hide elements
      hideElements: '.advertisement, .cookie-banner',
      
      // Optional: Custom viewport
      viewport: {
        width: 1280,
        height: 1024
      }
    });
    
    console.log('Issues found:', results.issues.length);
    
    results.issues.forEach(issue => {
      console.log(`\n${issue.type}: ${issue.message}`);
      console.log(`Code: ${issue.code}`);
      console.log(`Selector: ${issue.selector}`);
      console.log(`Context: ${issue.context}`);
    });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testMyPage();
