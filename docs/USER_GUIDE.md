# User Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Getting Started](#getting-started)
4. [Using the Framework](#using-the-framework)
5. [Understanding Results](#understanding-results)
6. [JAWS Testing](#jaws-testing)
7. [Advanced Usage](#advanced-usage)
8. [Troubleshooting](#troubleshooting)
9. [Best Practices](#best-practices)

## Introduction

The Accessibility Testing Framework helps you ensure your web applications are accessible to all users, including those using assistive technologies like JAWS (Job Access With Speech) screen reader.

### What Does This Framework Do?

- **Automated Testing**: Scans HTML for common accessibility issues
- **Screen Reader Checks**: Validates compatibility with screen readers
- **JAWS Testing**: Specific checks for JAWS screen reader
- **Reports**: Generates detailed reports in multiple formats
- **Guidance**: Provides actionable recommendations

### Who Should Use This?

- Web developers
- QA engineers
- Accessibility specialists
- Content creators
- Product managers

## Installation

### Prerequisites

- Node.js 14.0.0 or higher
- npm (comes with Node.js)

### Install Steps

```bash
# Clone the repository
git clone https://github.com/Burdjoan333/AccessibilityPublic.git

# Navigate to directory
cd AccessibilityPublic

# Install dependencies
npm install

# Verify installation
node bin/cli.js --help
```

## Getting Started

### Your First Test

Create a simple HTML file to test:

```html
<!-- test-page.html -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Test Page</title>
</head>
<body>
    <h1>Welcome</h1>
    <img src="logo.png" alt="Company Logo">
    <p>This is my accessible page.</p>
</body>
</html>
```

Run the test:

```bash
node bin/cli.js test test-page.html
```

You'll see a report showing any accessibility issues found.

### Understanding the Output

The framework will show:
- Number of violations found
- Severity of each issue
- Specific elements affected
- Recommendations for fixes

## Using the Framework

### Method 1: Command Line Interface (CLI)

The CLI is perfect for quick tests and CI/CD integration.

#### Basic Test

```bash
node bin/cli.js test mypage.html
```

#### Test with Options

```bash
# Generate HTML report
node bin/cli.js test mypage.html --format html --output report.html

# Include JAWS-specific tests
node bin/cli.js test mypage.html --jaws

# Include screen reader tests
node bin/cli.js test mypage.html --screen-reader

# Set WCAG level
node bin/cli.js test mypage.html --level AAA

# Combine options
node bin/cli.js test mypage.html --jaws --screen-reader --format html --output full-report.html
```

#### Generate Report from Results

```bash
node bin/cli.js report results.json --format html --output report.html
```

### Method 2: Programmatic API

The API is ideal for integrating into your applications.

#### Basic Example

```javascript
const AccessibilityTestingFramework = require('./src/index');

async function testMyPage() {
  // Create framework instance
  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA'
  });

  // Read your HTML
  const fs = require('fs');
  const html = fs.readFileSync('mypage.html', 'utf8');

  // Run tests
  await framework.runAccessibilityTests('mypage.html');
  framework.checkScreenReaderCompatibility(html);

  // Get results
  const report = framework.generateReport();
  console.log(report);
}

testMyPage();
```

#### Advanced Example

```javascript
const AccessibilityTestingFramework = require('./src/index');
const fs = require('fs');

async function comprehensiveTest() {
  // Configure framework
  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA',
    checkLevel: 'comprehensive',
    format: 'html'
  });

  // Read HTML
  const html = fs.readFileSync('mypage.html', 'utf8');

  // Run all tests
  const accessibilityResults = await framework.runAccessibilityTests('mypage.html');
  const screenReaderResults = framework.checkScreenReaderCompatibility(html);
  const jawsResults = framework.checkJAWSCompatibility(html);

  // Check results
  if (accessibilityResults.violations.length > 0) {
    console.log('Found violations:', accessibilityResults.violations.length);
  }

  // Generate reports in multiple formats
  await framework.saveReport('./reports/report.html', { format: 'html' });
  await framework.saveReport('./reports/report.json', { format: 'json' });
  await framework.saveReport('./reports/report.md', { format: 'markdown' });

  // Get summary
  const summary = framework.getSummary();
  console.log('Summary:', summary);

  return summary.totalViolations === 0;
}

comprehensiveTest()
  .then(passed => {
    console.log(passed ? 'All tests passed!' : 'Tests failed');
    process.exit(passed ? 0 : 1);
  });
```

### Method 3: NPM Scripts

Add scripts to your `package.json`:

```json
{
  "scripts": {
    "test:a11y": "node bin/cli.js test index.html",
    "test:a11y:jaws": "node bin/cli.js test index.html --jaws",
    "report": "node bin/cli.js test index.html --format html --output report.html"
  }
}
```

Then run:

```bash
npm run test:a11y
npm run test:a11y:jaws
npm run report
```

## Understanding Results

### Violation Severity Levels

#### Critical
**Impact**: Prevents access for users with disabilities

**Examples**:
- Images without alt text
- Form inputs without labels
- Missing page language

**Action**: Fix immediately

#### Serious
**Impact**: Makes access very difficult

**Examples**:
- Incorrect heading hierarchy
- Poor color contrast
- Missing ARIA labels on custom widgets

**Action**: Fix as soon as possible

#### Moderate
**Impact**: Causes significant inconvenience

**Examples**:
- Skipped heading levels
- Non-semantic markup
- Missing skip links

**Action**: Fix in next release

#### Minor
**Impact**: Causes slight confusion

**Examples**:
- Missing table captions
- Inconsistent link text
- Redundant ARIA

**Action**: Fix when convenient

### Result Categories

#### Violations
Issues that **must** be fixed. These are definite accessibility problems.

```
VIOLATIONS (3):
1. image-alt
   Impact: critical
   Description: Images must have alternate text
   Affected Elements: 3
```

#### Warnings
Issues that **should** be reviewed. May need fixes depending on context.

```
WARNINGS (2):
1. Consider using semantic HTML elements
2. Custom accesskey attributes may conflict with JAWS
```

#### Passes
Elements that meet accessibility standards.

```
PASSED CHECKS: 15
```

#### Recommendations
Suggestions for improving accessibility beyond basic compliance.

```
RECOMMENDATIONS (4):
1. Consider adding skip navigation links
2. Add ARIA live regions for dynamic content
3. Implement focus management for modals
```

### Compatibility Score

Score range: 0-100

- **90-100**: Excellent - Minor or no issues
- **75-89**: Good - Some improvements needed
- **60-74**: Fair - Several issues to address
- **Below 60**: Poor - Significant accessibility problems

## JAWS Testing

### What is JAWS?

JAWS (Job Access With Speech) is a popular screen reader for Windows. It's one of the most widely used assistive technologies.

### Why Test with JAWS?

- Used by millions of blind and low-vision users
- Has specific navigation modes and features
- Industry standard for accessibility testing
- Required for many compliance standards

### JAWS Features to Test

#### 1. Virtual Cursor Mode

Default mode for browsing web content.

**What it does**:
- Read all page content
- Navigate by elements
- Use quick navigation keys

**Framework checks**:
- Proper semantic structure
- Navigable landmarks
- Heading hierarchy

#### 2. Forms Mode

Automatically activates in form fields.

**What it does**:
- Allow typing in inputs
- Read field labels
- Announce field types

**Framework checks**:
- All inputs have labels
- Labels are properly associated
- Field types are clear

#### 3. Table Navigation

Special mode for data tables.

**What it does**:
- Navigate by rows/columns
- Read table headers
- Announce cell positions

**Framework checks**:
- Tables have headers
- Headers have scope attributes
- Tables have captions

### Running JAWS Tests

```bash
# Command line
node bin/cli.js test mypage.html --jaws

# Programmatic
const results = framework.checkJAWSCompatibility(html);
```

### Interpreting JAWS Results

```javascript
{
  compatible: true/false,
  issues: [],  // Problems that prevent JAWS use
  warnings: [], // Items to review
  recommendations: [], // Suggestions
  jawsSpecific: {
    virtualCursorSupport: { ... },
    formModeSupport: { ... },
    tableNavigationSupport: { ... }
  }
}
```

## Advanced Usage

### Custom Configuration

```javascript
const framework = new AccessibilityTestingFramework({
  // WCAG compliance level
  wcagLevel: 'AAA',
  
  // Standards to check
  standards: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
  
  // Screen readers to test
  screenReaders: ['JAWS', 'NVDA', 'VoiceOver'],
  
  // Testing depth
  checkLevel: 'comprehensive',
  
  // Report format
  format: 'html',
  
  // Report options
  includeDetails: true,
  includeSummary: true,
  
  // Custom rules
  rules: {
    'color-contrast': { enabled: true },
    'image-alt': { enabled: true }
  }
});
```

### Testing Multiple Pages

```javascript
async function testMultiplePages(pages) {
  const framework = new AccessibilityTestingFramework();
  const results = [];

  for (const page of pages) {
    const html = fs.readFileSync(page, 'utf8');
    await framework.runAccessibilityTests(page);
    framework.checkScreenReaderCompatibility(html);
    
    results.push({
      page,
      summary: framework.getSummary()
    });
    
    framework.clearResults();
  }

  return results;
}

const pages = ['index.html', 'about.html', 'contact.html'];
testMultiplePages(pages).then(results => {
  console.log('All pages tested:', results);
});
```

### Integration with CI/CD

```javascript
// test-accessibility.js
const AccessibilityTestingFramework = require('./src/index');
const fs = require('fs');

async function ciTest() {
  const framework = new AccessibilityTestingFramework({
    wcagLevel: 'AA'
  });

  const html = fs.readFileSync('dist/index.html', 'utf8');
  await framework.runAccessibilityTests('index.html');
  
  const summary = framework.getSummary();
  
  // Save report
  await framework.saveReport('./reports/a11y-report.html', {
    format: 'html'
  });
  
  // Fail build if critical violations
  if (summary.totalViolations > 0) {
    console.error(`Found ${summary.totalViolations} violations`);
    process.exit(1);
  }
  
  console.log('Accessibility tests passed!');
}

ciTest();
```

Add to your CI configuration:

```yaml
# .github/workflows/accessibility.yml
name: Accessibility Tests
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: node test-accessibility.js
```

## Troubleshooting

### Common Issues

#### "Module not found"

**Problem**: Dependencies not installed

**Solution**:
```bash
npm install
```

#### "Cannot read file"

**Problem**: File path is incorrect

**Solution**: Check file path is relative to where you run the command
```bash
# If file is in tests folder
node bin/cli.js test tests/mypage.html
```

#### "Too many violations"

**Problem**: Page has many accessibility issues

**Solution**:
1. Start with critical issues
2. Fix one category at a time
3. Re-run tests after each fix
4. Use HTML report to organize work

#### Reports not generating

**Problem**: Output directory doesn't exist

**Solution**: Framework creates directories automatically, but ensure parent directory exists
```bash
mkdir -p reports
node bin/cli.js test page.html --output reports/report.html
```

### Getting Help

1. Check the [README.md](README.md) for examples
2. Run examples: `node src/examples/basic-usage.js`
3. Review sample HTML in examples
4. Open an issue on GitHub

## Best Practices

### 1. Test Early and Often

- Test during development, not just before release
- Run tests on every major change
- Include in CI/CD pipeline

### 2. Fix Critical Issues First

Priority order:
1. Critical violations (blocks access)
2. Serious violations (major barriers)
3. Moderate violations (significant issues)
4. Warnings and recommendations

### 3. Test with Real Users

- Automated tests catch 30-40% of issues
- Manual testing with screen readers is essential
- User testing with people with disabilities is invaluable

### 4. Use Multiple Report Formats

- **HTML**: For reviewing with team
- **JSON**: For processing results programmatically
- **Text**: For quick console checks
- **Markdown**: For documentation

### 5. Document Accessibility

```javascript
// Generate comprehensive documentation
await framework.saveReport('./docs/accessibility.md', {
  format: 'markdown',
  includeDetails: true,
  includeSummary: true
});
```

### 6. Regular Audits

Schedule regular accessibility audits:
- Weekly automated tests
- Monthly manual reviews
- Quarterly comprehensive audits
- Annual professional audits

### 7. Train Your Team

- Share test reports with developers
- Review common issues in team meetings
- Provide accessibility guidelines
- Encourage screen reader testing

### 8. Track Progress

```javascript
// Save results over time
const timestamp = new Date().toISOString().split('T')[0];
await framework.saveReport(`./reports/report-${timestamp}.json`, {
  format: 'json'
});
```

### 9. Set Standards

Define your accessibility standards:
- WCAG level (A, AA, or AAA)
- Screen readers to support
- Browser compatibility
- Acceptable violation counts

### 10. Celebrate Wins

- Recognize improvements
- Share success stories
- Track accessibility metrics
- Make accessibility part of culture

## Quick Reference

### CLI Commands

```bash
# Basic test
node bin/cli.js test <file>

# With options
node bin/cli.js test <file> --jaws --screen-reader --format html --output report.html

# Generate report
node bin/cli.js report <results-file> --format html --output report.html
```

### API Quick Start

```javascript
const framework = new AccessibilityTestingFramework();
await framework.runAccessibilityTests('page.html');
const report = framework.generateReport();
```

### Common Fixes

| Issue | Fix |
|-------|-----|
| Missing alt text | Add `alt="description"` to images |
| No form labels | Add `<label for="id">` for each input |
| No H1 | Add one `<h1>` per page |
| Bad heading order | Use H1 > H2 > H3 hierarchy |
| Missing language | Add `lang="en"` to html element |
| No skip link | Add skip to main content link |

---

**Need more help?** Check the [README.md](README.md) or open an issue on GitHub.
