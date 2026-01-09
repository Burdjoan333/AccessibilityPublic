# Accessibility Testing Guide

This guide provides comprehensive instructions for running automated and manual accessibility tests using our testing framework.

## Table of Contents

- [Getting Started](#getting-started)
- [Automated Testing](#automated-testing)
  - [axe-core Tests](#axe-core-tests)
  - [pa11y Tests](#pa11y-tests)
  - [Lighthouse Tests](#lighthouse-tests)
- [Test Configuration](#test-configuration)
- [Running Tests](#running-tests)
- [Interpreting Results](#interpreting-results)
- [CI/CD Integration](#cicd-integration)
- [Best Practices](#best-practices)

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

```bash
# Check Node.js version (14.x or higher required)
node --version

# Check npm version (6.x or higher required)
npm --version
```

### Installation

```bash
# Install all dependencies
npm install

# Verify tools are installed correctly
npm run verify
```

---

## Automated Testing

### axe-core Tests

axe-core is a comprehensive accessibility testing engine. It's fast, accurate, and catches approximately 57% of WCAG issues automatically.

#### Basic Usage

```bash
# Run axe tests on a URL
npm run test:axe -- --url https://example.com

# Run axe tests on a local file
npm run test:axe -- --file ./index.html

# Run with specific rules
npm run test:axe -- --url https://example.com --rules color-contrast,heading-order
```

#### Advanced Options

```bash
# Test multiple pages
npm run test:axe-batch -- urls.txt

# Test with specific WCAG level
npm run test:axe -- --url https://example.com --level AA

# Generate detailed report
npm run test:axe -- --url https://example.com --output reports/axe-report.json

# Test with authentication
npm run test:axe -- --url https://example.com --auth-token YOUR_TOKEN
```

#### axe-core API Usage

```javascript
const { runAxeTests } = require('./tests/axe-tests');

// Test a URL
runAxeTests({
  url: 'https://example.com',
  options: {
    runOnly: {
      type: 'tag',
      values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
    }
  }
}).then(results => {
  console.log('Violations found:', results.violations.length);
});

// Test HTML content
runAxeTests({
  html: '<div>Your HTML here</div>',
  options: {
    rules: {
      'color-contrast': { enabled: true },
      'heading-order': { enabled: true }
    }
  }
});
```

#### Understanding axe Results

axe-core reports issues in four categories:

1. **Violations**: Definite accessibility issues that must be fixed
2. **Incomplete**: Issues that need manual review
3. **Passes**: Rules that passed successfully
4. **Inapplicable**: Rules that don't apply to the page

Example result structure:
```json
{
  "violations": [
    {
      "id": "color-contrast",
      "impact": "serious",
      "description": "Elements must have sufficient color contrast",
      "help": "Ensures the contrast ratio is at least 4.5:1",
      "helpUrl": "https://dequeuniversity.com/rules/axe/4.4/color-contrast",
      "nodes": [
        {
          "html": "<button>Submit</button>",
          "target": ["#submit-btn"],
          "failureSummary": "Fix contrast ratio"
        }
      ]
    }
  ]
}
```

---

### pa11y Tests

pa11y is a CLI tool for automated accessibility testing. It's excellent for testing entire sites and integrating into CI/CD.

#### Basic Usage

```bash
# Test a single URL
npm run test:pa11y -- https://example.com

# Test with specific standard
npm run test:pa11y -- https://example.com --standard WCAG2AA

# Test multiple URLs from file
npm run test:pa11y-sitemap -- urls.txt
```

#### Advanced Options

```bash
# Test with specific rules only
npm run test:pa11y -- https://example.com --include-notices --include-warnings

# Test with authentication
npm run test:pa11y -- https://example.com --header "Authorization: Bearer TOKEN"

# Test with specific viewport
npm run test:pa11y -- https://example.com --viewport "1920x1080"

# Test with screenshots
npm run test:pa11y -- https://example.com --screenshot reports/screenshot.png

# Test with custom wait time
npm run test:pa11y -- https://example.com --wait 3000
```

#### pa11y Configuration

The `.pa11yrc` file contains default configuration:

```json
{
  "standard": "WCAG2AA",
  "level": "error",
  "reporter": "json",
  "timeout": 30000,
  "wait": 1000,
  "chromeLaunchConfig": {
    "args": ["--no-sandbox", "--disable-setuid-sandbox"]
  },
  "hideElements": ".advertisement, .cookie-banner",
  "ignore": [
    "notice",
    "warning"
  ]
}
```

#### pa11y with Actions

Test interactive elements by simulating user actions:

```javascript
// tests/pa11y-with-actions.js
const pa11y = require('pa11y');

pa11y('https://example.com', {
  actions: [
    'click element #login-button',
    'wait for element #username to be visible',
    'set field #username to testuser',
    'set field #password to testpass',
    'click element #submit',
    'wait for path to be /dashboard'
  ]
}).then(results => {
  console.log('Errors found:', results.issues.length);
});
```

#### Understanding pa11y Results

pa11y reports issues with these properties:

```json
{
  "code": "WCAG2AA.Principle1.Guideline1_4.1_4_3.G18.Fail",
  "type": "error",
  "typeCode": 1,
  "message": "This element has insufficient contrast",
  "context": "<button>Submit</button>",
  "selector": "#submit-btn",
  "runner": "htmlcs"
}
```

---

### Lighthouse Tests

Lighthouse provides comprehensive audits including accessibility, performance, SEO, and best practices.

#### Basic Usage

```bash
# Run Lighthouse on a URL
npm run test:lighthouse -- https://example.com

# Run with specific categories
npm run test:lighthouse -- https://example.com --only-categories=accessibility

# Generate HTML report
npm run test:lighthouse -- https://example.com --output html --output-path reports/lighthouse.html
```

#### Advanced Options

```bash
# Mobile testing
npm run test:lighthouse -- https://example.com --preset=mobile

# Desktop testing
npm run test:lighthouse -- https://example.com --preset=desktop

# Custom configuration
npm run test:lighthouse -- https://example.com --config-path=./config/lighthouse.config.js

# Test with throttling
npm run test:lighthouse -- https://example.com --throttling.cpuSlowdownMultiplier=4

# Test authenticated pages
npm run test:lighthouse -- https://example.com --extra-headers="{\"Authorization\": \"Bearer TOKEN\"}"
```

#### Lighthouse Configuration

Custom configuration in `config/lighthouse.config.js`:

```javascript
module.exports = {
  extends: 'lighthouse:default',
  settings: {
    onlyCategories: ['accessibility'],
    skipAudits: ['uses-http2'],
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1
    }
  }
};
```

#### Understanding Lighthouse Results

Lighthouse scores range from 0-100:

- **90-100**: Good
- **50-89**: Needs improvement
- **0-49**: Poor

Key accessibility audits:
- Color contrast
- Valid ARIA attributes
- Form elements have labels
- Image elements have alt attributes
- Links have discernible names
- Document has a title

---

## Test Configuration

### Configure Test Scope

Edit `package.json` scripts to customize:

```json
{
  "scripts": {
    "test:accessibility": "npm run test:axe && npm run test:pa11y && npm run test:lighthouse",
    "test:quick": "npm run test:axe",
    "test:full": "npm run test:accessibility && npm run test:manual",
    "test:wcag-a": "axe --tags wcag2a,wcag21a",
    "test:wcag-aa": "axe --tags wcag2aa,wcag21aa"
  }
}
```

### Environment Variables

Create a `.env` file for configuration:

```bash
# Base URL for testing
BASE_URL=https://staging.example.com

# Authentication
AUTH_TOKEN=your_auth_token_here

# Test settings
TIMEOUT=30000
VIEWPORT_WIDTH=1920
VIEWPORT_HEIGHT=1080

# Output
REPORT_DIR=./reports
SCREENSHOT_DIR=./screenshots
```

---

## Running Tests

### Single Page Test

```bash
# Quick test with axe
npm run test:quick -- --url https://example.com

# Full test with all tools
npm run test:full -- --url https://example.com
```

### Multiple Pages Test

Create a `urls.txt` file:

```
https://example.com
https://example.com/about
https://example.com/contact
https://example.com/products
```

Run tests:

```bash
# Test all URLs
npm run test:batch -- urls.txt

# Test with specific tool
npm run test:pa11y-batch -- urls.txt
```

### Component Testing

Test individual components:

```bash
# Test React component
npm run test:component -- components/Button.jsx

# Test Vue component
npm run test:component -- components/Button.vue
```

### Regression Testing

Compare current results with baseline:

```bash
# Create baseline
npm run test:baseline -- https://example.com

# Run regression test
npm run test:regression -- https://example.com

# View differences
npm run test:diff
```

---

## Interpreting Results

### Severity Levels

Issues are categorized by severity:

1. **Critical**: Blocks users from completing tasks (e.g., keyboard traps)
2. **Serious**: Significant barriers for users (e.g., missing form labels)
3. **Moderate**: Some users may have difficulty (e.g., poor contrast)
4. **Minor**: Minor inconveniences (e.g., missing page language)

### Priority for Fixes

Fix issues in this order:

1. **Critical violations** - Fix immediately
2. **Serious violations** - Fix in current sprint
3. **Moderate violations** - Plan for next sprint
4. **Minor violations** - Add to backlog

### Common False Positives

Some automated tools report false positives. Review these manually:

- Color contrast on gradient backgrounds
- ARIA attributes on custom components
- Hidden content that's revealed by user interaction
- SVG elements with titles

### Generating Reports

```bash
# Generate comprehensive report
npm run report

# Generate summary report
npm run report:summary

# Generate HTML report with visualizations
npm run report:html

# Export to CSV
npm run report:csv
```

---

## CI/CD Integration

### GitHub Actions

Create `.github/workflows/accessibility.yml`:

```yaml
name: Accessibility Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  accessibility:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '14'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run accessibility tests
        run: npm run test:accessibility
        
      - name: Upload results
        uses: actions/upload-artifact@v2
        if: always()
        with:
          name: accessibility-reports
          path: reports/
          
      - name: Comment PR with results
        uses: actions/github-script@v5
        if: github.event_name == 'pull_request'
        with:
          script: |
            const fs = require('fs');
            const results = JSON.parse(fs.readFileSync('reports/summary.json'));
            const comment = `## Accessibility Test Results
            
            - Violations: ${results.violations}
            - Warnings: ${results.warnings}
            - Passes: ${results.passes}
            
            [View full report](${results.reportUrl})`;
            
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: comment
            });
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
accessibility_tests:
  stage: test
  image: node:14
  
  before_script:
    - npm ci
    
  script:
    - npm run test:accessibility
    
  artifacts:
    reports:
      junit: reports/junit.xml
    paths:
      - reports/
    expire_in: 30 days
    
  only:
    - merge_requests
    - main
```

### Jenkins

Create `Jenkinsfile`:

```groovy
pipeline {
    agent any
    
    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }
        
        stage('Accessibility Tests') {
            steps {
                sh 'npm run test:accessibility'
            }
        }
        
        stage('Publish Results') {
            steps {
                publishHTML([
                    reportDir: 'reports',
                    reportFiles: 'index.html',
                    reportName: 'Accessibility Report'
                ])
            }
        }
    }
    
    post {
        always {
            archiveArtifacts artifacts: 'reports/**/*', fingerprint: true
        }
    }
}
```

---

## Best Practices

### 1. Test Early and Often

- Run tests during development
- Test before committing code
- Include tests in code review process
- Run full test suite before releases

### 2. Combine Automated and Manual Testing

- Automated tests catch ~57% of issues
- Manual testing finds remaining issues
- Use both for comprehensive coverage

### 3. Test with Real Users

- Include users with disabilities in testing
- Conduct usability studies
- Gather feedback on accessibility

### 4. Maintain Test Coverage

- Test new features immediately
- Regression test existing features
- Update tests when requirements change

### 5. Document Issues and Fixes

- Track accessibility issues in issue tracker
- Document remediation approaches
- Share learnings with team

### 6. Set Up Monitoring

- Regular automated testing (daily/weekly)
- Monitor for regressions
- Track improvement over time

### 7. Educate the Team

- Train developers on accessibility
- Share test results and insights
- Celebrate improvements

---

## Troubleshooting

### Common Issues

#### Tests timeout
```bash
# Increase timeout in configuration
npm run test:pa11y -- --timeout 60000
```

#### Authentication required
```bash
# Pass authentication headers
npm run test:pa11y -- --header "Cookie: session=abc123"
```

#### Dynamic content not loaded
```bash
# Add wait time
npm run test:pa11y -- --wait 5000
```

#### False positives
```bash
# Ignore specific rules
npm run test:axe -- --disable color-contrast
```

---

## Resources

- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [pa11y Documentation](https://pa11y.org/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Document Version**: 1.0.0  
**Last Updated**: 2026-01-09
