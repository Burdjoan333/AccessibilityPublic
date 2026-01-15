/**
 * Demo Test Runner
 * Quick demonstration of the framework capabilities
 */

const AccessibilityTestingFramework = require('../index');

async function runDemo() {
  console.log('\n' + '═'.repeat(70));
  console.log('   ACCESSIBILITY TESTING FRAMEWORK - DEMO');
  console.log('═'.repeat(70) + '\n');

  // Sample problematic HTML
  const problematicHTML = `
<!DOCTYPE html>
<html>
<head>
    <title>Demo Page with Accessibility Issues</title>
</head>
<body>
    <h2>Welcome</h2>
    <h4>About Us</h4>
    
    <img src="hero.jpg">
    
    <div onclick="openMenu()">Menu</div>
    
    <form>
        <input type="text">
        <input type="password">
        <button>Login</button>
    </form>
    
    <a>Click here for more info</a>
    
    <table>
        <tr><td>Data 1</td><td>Data 2</td></tr>
        <tr><td>Data 3</td><td>Data 4</td></tr>
    </table>
    
    <div style="color: #ccc; background-color: #ddd;">Low contrast text</div>
</body>
</html>
  `;

  // Sample accessible HTML
  const accessibleHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Accessible Demo Page</title>
</head>
<body>
    <header role="banner">
        <nav aria-label="Main navigation">
            <h1>Accessible Website</h1>
        </nav>
    </header>
    
    <main role="main">
        <h1>Welcome to Our Accessible Site</h1>
        
        <section>
            <h2>About Us</h2>
            <p>We care about accessibility.</p>
        </section>
        
        <img src="hero.jpg" alt="Team members collaborating in office">
        
        <button onclick="openMenu()">Menu</button>
        
        <form aria-labelledby="login-heading">
            <h2 id="login-heading">Login</h2>
            <label for="username">Username:</label>
            <input type="text" id="username" name="username">
            
            <label for="password">Password:</label>
            <input type="password" id="password" name="password">
            
            <button type="submit">Login</button>
        </form>
        
        <a href="/info">Click here for more info</a>
        
        <table>
            <caption>Sample Data Table</caption>
            <thead>
                <tr>
                    <th scope="col">Column 1</th>
                    <th scope="col">Column 2</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Data 1</td>
                    <td>Data 2</td>
                </tr>
                <tr>
                    <td>Data 3</td>
                    <td>Data 4</td>
                </tr>
            </tbody>
        </table>
    </main>
    
    <footer role="contentinfo">
        <p>&copy; 2024 Accessible Demo</p>
    </footer>
</body>
</html>
  `;

  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA',
    format: 'text'
  });

  // Test 1: Problematic HTML
  console.log('TEST 1: Problematic HTML');
  console.log('─'.repeat(70));
  
  await framework.runAccessibilityTests('problematic.html');
  framework.checkScreenReaderCompatibility(problematicHTML);
  framework.checkJAWSCompatibility(problematicHTML);
  
  const summary1 = framework.getSummary();
  console.log(`✗ Violations: ${summary1.totalViolations}`);
  console.log(`⚠ Warnings: ${summary1.totalIncomplete}`);
  console.log(`✓ Passes: ${summary1.totalPasses}\n`);

  // Clear results for next test
  framework.clearResults();

  // Test 2: Accessible HTML
  console.log('TEST 2: Accessible HTML');
  console.log('─'.repeat(70));
  
  await framework.runAccessibilityTests('accessible.html');
  framework.checkScreenReaderCompatibility(accessibleHTML);
  framework.checkJAWSCompatibility(accessibleHTML);
  
  const summary2 = framework.getSummary();
  console.log(`✗ Violations: ${summary2.totalViolations}`);
  console.log(`⚠ Warnings: ${summary2.totalIncomplete}`);
  console.log(`✓ Passes: ${summary2.totalPasses}\n`);

  // Comparison
  console.log('═'.repeat(70));
  console.log('COMPARISON');
  console.log('═'.repeat(70));
  console.log('');
  console.log('                    Problematic  |  Accessible');
  console.log('─'.repeat(70));
  console.log(`Violations:              ${summary1.totalViolations}      |      ${summary2.totalViolations}`);
  console.log(`Passes:                  ${summary1.totalPasses}      |      ${summary2.totalPasses}`);
  console.log('');
  console.log('Improvement: ' + 
    `${summary1.totalViolations - summary2.totalViolations} fewer violations in accessible version`);
  console.log('');

  console.log('═'.repeat(70));
  console.log('DEMO COMPLETE');
  console.log('═'.repeat(70));
  console.log('\nKey Findings:');
  console.log('1. Semantic HTML improves accessibility');
  console.log('2. Proper labeling is crucial for screen readers');
  console.log('3. ARIA attributes enhance assistive technology support');
  console.log('4. Heading hierarchy aids navigation');
  console.log('5. Alternative text makes images accessible');
  console.log('\nFor detailed reports, use the CLI or API to save reports.\n');
}

// Run demo
runDemo().catch(error => {
  console.error('Demo error:', error);
  process.exit(1);
});
