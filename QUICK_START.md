# Quick Start Guide

Get started with the Accessibility Testing Framework in 5 minutes!

## Step 1: Installation (1 minute)

```bash
# Clone the repository
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic

# Install dependencies
npm install
```

## Step 2: Run Your First Test (2 minutes)

### Option A: Use Sample Files

Test the problematic sample page:

```bash
node bin/cli.js test examples/sample-problematic-page.html
```

You should see multiple violations detected!

Test the accessible sample page:

```bash
node bin/cli.js test examples/sample-accessible-page.html
```

Much better results!

### Option B: Test Your Own Page

```bash
node bin/cli.js test path/to/your/page.html
```

## Step 3: Generate a Report (1 minute)

Create an HTML report to share with your team:

```bash
node bin/cli.js test examples/sample-problematic-page.html \
  --format html \
  --output my-first-report.html
```

Open `my-first-report.html` in your browser to see the results!

## Step 4: Try JAWS Testing (1 minute)

Test for JAWS screen reader compatibility:

```bash
node bin/cli.js test examples/sample-accessible-page.html --jaws
```

## Step 5: Run Examples

See the framework in action:

```bash
# Run the demo
npm run test:demo

# Run basic usage example
node src/examples/basic-usage.js

# Run JAWS testing example
node src/examples/jaws-testing.js
```

## What's Next?

### Learn More
- Read the [User Guide](docs/USER_GUIDE.md) for detailed instructions
- Check out [README.md](README.md) for full documentation
- Review [examples](src/examples/) for code samples

### Integrate into Your Workflow

Add to your `package.json`:

```json
{
  "scripts": {
    "test:a11y": "node bin/cli.js test index.html",
    "report:a11y": "node bin/cli.js test index.html --format html --output report.html"
  }
}
```

Then run:

```bash
npm run test:a11y
```

### Use Programmatically

Create a test script:

```javascript
// test-my-site.js
const AccessibilityTestingFramework = require('./src/index');
const fs = require('fs');

async function testMySite() {
  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA'
  });

  const html = fs.readFileSync('index.html', 'utf8');
  
  await framework.runAccessibilityTests('index.html');
  framework.checkScreenReaderCompatibility(html);
  
  await framework.saveReport('./report.html', { format: 'html' });
  
  const summary = framework.getSummary();
  console.log(`Found ${summary.totalViolations} violations`);
}

testMySite();
```

Run it:

```bash
node test-my-site.js
```

## Common First Tasks

### 1. Check Your Homepage

```bash
node bin/cli.js test index.html --output homepage-report.html --format html
```

### 2. Test Multiple Pages

Create a script:

```javascript
// test-all.js
const pages = ['index.html', 'about.html', 'contact.html'];
const AccessibilityTestingFramework = require('./src/index');
const fs = require('fs');

async function testAll() {
  for (const page of pages) {
    console.log(`Testing ${page}...`);
    const framework = new AccessibilityTestingFramework();
    const html = fs.readFileSync(page, 'utf8');
    await framework.runAccessibilityTests(page);
    await framework.saveReport(`reports/${page}-report.html`, { format: 'html' });
  }
}

testAll();
```

### 3. Set Up CI/CD

Add to `.github/workflows/accessibility.yml`:

```yaml
name: Accessibility Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: node bin/cli.js test index.html
```

## Tips for Success

1. **Start with Critical Issues**: Fix violations with "critical" impact first
2. **Test Early**: Run tests during development, not just before deployment
3. **Use Multiple Formats**: 
   - HTML for team reviews
   - JSON for automation
   - Text for quick checks
4. **Check Regularly**: Run tests on every major change
5. **Learn from Results**: Each violation includes help and documentation links

## Getting Help

- **Issues?** Check the [Troubleshooting](docs/USER_GUIDE.md#troubleshooting) section
- **Questions?** Open an [issue](https://github.com/Burdjoan333/AccessibilityPublic/issues)
- **Want to Contribute?** See [CONTRIBUTING.md](CONTRIBUTING.md)

## Understanding Your Results

### Result Types

- **Violations**: ❌ Must fix - blocks accessibility
- **Warnings**: ⚠️ Should review - potential issues
- **Passes**: ✅ Good - meets standards
- **Recommendations**: 💡 Could improve - suggestions

### Impact Levels

- **Critical**: Prevents access - fix immediately
- **Serious**: Major barrier - fix ASAP
- **Moderate**: Notable issue - fix soon
- **Minor**: Small issue - fix when convenient

### Compatibility Score

- **90-100**: Excellent ⭐⭐⭐⭐⭐
- **75-89**: Good ⭐⭐⭐⭐
- **60-74**: Fair ⭐⭐⭐
- **Below 60**: Needs work ⭐⭐

## Quick Reference Commands

```bash
# Basic test
node bin/cli.js test <file>

# With JAWS testing
node bin/cli.js test <file> --jaws

# Generate HTML report
node bin/cli.js test <file> --format html --output report.html

# Generate JSON results
node bin/cli.js test <file> --format json --output results.json

# Set WCAG level
node bin/cli.js test <file> --level AAA

# All options
node bin/cli.js test <file> --jaws --screen-reader --format html --output report.html --level AA
```

## Next Steps

1. ✅ Run tests on your pages
2. ✅ Review the generated reports
3. ✅ Fix critical violations
4. ✅ Set up automated testing
5. ✅ Share results with your team
6. ✅ Test with real screen readers
7. ✅ Make accessibility part of your workflow

**Congratulations! You're on your way to building more accessible websites! 🎉**

---

For detailed documentation, see:
- [Full README](README.md)
- [User Guide](docs/USER_GUIDE.md)
- [API Documentation](README.md#api-documentation)
- [Contributing Guide](CONTRIBUTING.md)
