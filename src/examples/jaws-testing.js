/**
 * Example: JAWS-Specific Testing
 * Demonstrates JAWS screen reader compatibility testing
 */

const AccessibilityTestingFramework = require('../index');

async function runJAWSTest() {
  console.log('═══════════════════════════════════════════════════════════');
  console.log('  JAWS Screen Reader Compatibility Testing');
  console.log('═══════════════════════════════════════════════════════════\n');

  // Sample HTML with various JAWS compatibility scenarios
  const complexHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>JAWS Compatibility Test Page</title>
</head>
<body>
    <header role="banner">
        <nav aria-label="Main navigation">
            <ul>
                <li><a href="#main">Skip to main content</a></li>
                <li><a href="/home">Home</a></li>
                <li><a href="/about">About</a></li>
            </ul>
        </nav>
    </header>

    <main id="main" role="main">
        <h1>Accessibility Test Page</h1>
        
        <section aria-labelledby="form-heading">
            <h2 id="form-heading">Contact Form</h2>
            <form>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
                
                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
                
                <label for="message">Message:</label>
                <textarea id="message" name="message" aria-describedby="message-help"></textarea>
                <span id="message-help">Please provide detailed information</span>
                
                <button type="submit">Send Message</button>
            </form>
        </section>

        <section aria-labelledby="data-heading">
            <h2 id="data-heading">Data Table</h2>
            <table>
                <caption>Sales Data for Q1 2024</caption>
                <thead>
                    <tr>
                        <th scope="col">Month</th>
                        <th scope="col">Revenue</th>
                        <th scope="col">Units Sold</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">January</th>
                        <td>$50,000</td>
                        <td>1,250</td>
                    </tr>
                    <tr>
                        <th scope="row">February</th>
                        <td>$45,000</td>
                        <td>1,100</td>
                    </tr>
                    <tr>
                        <th scope="row">March</th>
                        <td>$55,000</td>
                        <td>1,400</td>
                    </tr>
                </tbody>
            </table>
        </section>

        <section>
            <h2>Important Announcement</h2>
            <div role="alert" aria-live="assertive">
                System maintenance scheduled for tonight at 10 PM
            </div>
        </section>

        <section>
            <h2>Image Gallery</h2>
            <img src="product1.jpg" alt="Blue widget with chrome finish">
            <img src="product2.jpg" alt="Red widget with matte finish">
            <img src="decorative.jpg" alt="" role="presentation">
        </section>
    </main>

    <footer role="contentinfo">
        <p>&copy; 2024 Accessibility Demo. All rights reserved.</p>
    </footer>
</body>
</html>
  `;

  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA',
    screenReaders: ['JAWS']
  });

  console.log('Testing JAWS compatibility...\n');

  // Run JAWS-specific checks
  const jawsResults = framework.checkJAWSCompatibility(complexHTML);

  console.log('JAWS Compatibility Results:');
  console.log('─'.repeat(60));
  console.log(`Overall Compatible: ${jawsResults.compatible ? '✓ YES' : '✗ NO'}`);
  console.log(`Total Issues: ${jawsResults.issues.length}`);
  console.log(`Total Warnings: ${jawsResults.warnings.length}`);
  console.log(`Total Recommendations: ${jawsResults.recommendations.length}`);
  console.log('');

  // Display JAWS-specific features
  console.log('JAWS-Specific Features:');
  console.log('─'.repeat(60));
  console.log('Virtual Cursor Support:');
  console.log(`  Supported: ${jawsResults.jawsSpecific.virtualCursorSupport.supported}`);
  console.log(`  Headings: ${jawsResults.jawsSpecific.virtualCursorSupport.elements.headings}`);
  console.log(`  Links: ${jawsResults.jawsSpecific.virtualCursorSupport.elements.links}`);
  console.log(`  Buttons: ${jawsResults.jawsSpecific.virtualCursorSupport.elements.buttons}`);
  console.log('');

  console.log('Form Mode Support:');
  console.log(`  Supported: ${jawsResults.jawsSpecific.formModeSupport.supported}`);
  console.log(`  Forms: ${jawsResults.jawsSpecific.formModeSupport.formCount}`);
  console.log('');

  console.log('Table Navigation Support:');
  console.log(`  Supported: ${jawsResults.jawsSpecific.tableNavigationSupport.supported}`);
  console.log(`  Tables: ${jawsResults.jawsSpecific.tableNavigationSupport.tableCount}`);
  console.log('');

  // Display detailed issues
  if (jawsResults.issues.length > 0) {
    console.log('\nISSUES FOUND:');
    console.log('─'.repeat(60));
    jawsResults.issues.forEach((issue, index) => {
      console.log(`${index + 1}. [${issue.severity.toUpperCase()}] ${issue.rule}`);
      console.log(`   ${issue.message}`);
      console.log(`   Impact: ${issue.impact}`);
      console.log('');
    });
  }

  // Display warnings
  if (jawsResults.warnings.length > 0) {
    console.log('\nWARNINGS:');
    console.log('─'.repeat(60));
    jawsResults.warnings.forEach((warning, index) => {
      console.log(`${index + 1}. ${warning.message}`);
    });
    console.log('');
  }

  // Display recommendations
  if (jawsResults.recommendations.length > 0) {
    console.log('\nRECOMMENDATIONS:');
    console.log('─'.repeat(60));
    jawsResults.recommendations.forEach((rec, index) => {
      console.log(`${index + 1}. ${rec.message}`);
    });
    console.log('');
  }

  // Generate comprehensive report
  console.log('Generating comprehensive JAWS report...');
  await framework.saveReport('./reports/jaws-test-report.html', { format: 'html' });
  console.log('✓ JAWS report saved to ./reports/jaws-test-report.html\n');

  console.log('═══════════════════════════════════════════════════════════');
  console.log('JAWS Testing Key Takeaways:');
  console.log('═══════════════════════════════════════════════════════════');
  console.log('1. JAWS uses virtual cursor mode by default');
  console.log('2. Forms mode activates automatically for form controls');
  console.log('3. Table navigation uses Ctrl+Alt+Arrow keys');
  console.log('4. Heading navigation uses H key');
  console.log('5. Link navigation uses Tab or L key');
  console.log('6. Landmark navigation uses R key');
  console.log('═══════════════════════════════════════════════════════════\n');
}

// Run the JAWS test
runJAWSTest().catch(error => {
  console.error('Error running JAWS test:', error);
  process.exit(1);
});
