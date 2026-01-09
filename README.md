# Accessibility Testing Framework

A comprehensive accessibility testing framework for ensuring WCAG 2.1 AA compliance and creating inclusive web experiences.

## Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Testing Tools](#testing-tools)
- [Documentation](#documentation)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Contributing](#contributing)

## Overview

This framework provides a complete solution for automated and manual accessibility testing, including:

- **Automated Testing**: axe-core, pa11y, and Lighthouse integration
- **WCAG 2.1 AA Compliance**: Comprehensive checklists and guidelines
- **Manual Review Procedures**: Step-by-step guides for manual testing
- **Common Issues Database**: Examples and fixes for typical accessibility problems
- **Workflow Integration**: Best practices for incorporating accessibility into your development process

## Quick Start

### Prerequisites

- Node.js 14.x or higher
- npm 6.x or higher
- Modern web browser (Chrome, Firefox, or Edge)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Accessibilitytesting

# Install dependencies
npm install

# Verify installation
npm run test:accessibility
```

## Testing Tools

This framework includes three powerful accessibility testing tools:

### 1. axe-core
- **Best for**: Component-level automated testing
- **Coverage**: WCAG 2.0, WCAG 2.1, Section 508
- **Integration**: Browser extensions, CLI, CI/CD pipelines

### 2. pa11y
- **Best for**: Automated testing of entire pages and sites
- **Coverage**: WCAG 2.0, WCAG 2.1, Section 508
- **Integration**: CLI, CI/CD pipelines, scheduled testing

### 3. Lighthouse
- **Best for**: Performance and accessibility audits
- **Coverage**: Accessibility, performance, SEO, best practices
- **Integration**: Chrome DevTools, CLI, CI/CD pipelines

## Documentation

- **[WCAG 2.1 Checklist](./WCAG-2.1-CHECKLIST.md)**: Complete WCAG 2.1 AA compliance checklist
- **[Testing Guide](./ACCESSIBILITY_TESTING_GUIDE.md)**: Instructions for running accessibility tests
- **[Manual Review Guide](./MANUAL_REVIEW_GUIDE.md)**: Manual accessibility review procedures
- **[Workflow](./WORKFLOW.md)**: Accessibility review workflow and best practices
- **[Common Issues](./COMMON_ISSUES.md)**: Examples of common accessibility issues and fixes

## Getting Started

### 1. Review the Documentation

Start by familiarizing yourself with the documentation:

```bash
# Read the WCAG 2.1 checklist
cat WCAG-2.1-CHECKLIST.md

# Review the testing guide
cat ACCESSIBILITY_TESTING_GUIDE.md
```

### 2. Configure Your Tools

Configuration files are located in the `/config` directory:

- `.pa11yrc`: pa11y configuration
- `lighthouse.config.js`: Lighthouse configuration
- `axe.config.js`: axe-core configuration

### 3. Run Your First Test

```bash
# Run automated tests on a URL
npm run test:url -- https://example.com

# Run tests on local HTML file
npm run test:file -- ./path/to/file.html

# Generate a full accessibility report
npm run report
```

## Running Tests

### Automated Testing

#### Test a Single URL
```bash
npm run test:url -- https://yoursite.com
```

#### Test Multiple URLs
```bash
npm run test:urls -- urls.txt
```

#### Test Local Files
```bash
npm run test:file -- ./index.html
```

### Manual Testing

Follow the procedures outlined in [MANUAL_REVIEW_GUIDE.md](./MANUAL_REVIEW_GUIDE.md):

1. Keyboard navigation testing
2. Screen reader testing
3. Color contrast verification
4. Focus management review
5. Form accessibility audit

### CI/CD Integration

#### GitHub Actions Example

```yaml
name: Accessibility Tests

on: [push, pull_request]

jobs:
  a11y:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '14'
      - run: npm install
      - run: npm run test:accessibility
```

#### GitLab CI Example

```yaml
accessibility:
  stage: test
  script:
    - npm install
    - npm run test:accessibility
  artifacts:
    reports:
      junit: reports/accessibility-report.xml
```

## Test Templates

Sample test files and templates are available in the `/templates` directory:

- `axe-test-template.js`: Template for axe-core tests
- `pa11y-test-template.js`: Template for pa11y tests
- `manual-test-template.md`: Template for manual testing documentation
- `issue-report-template.md`: Template for reporting accessibility issues

## Reports and Output

Test results are saved to the `/reports` directory:

```
/reports
  ├── axe-results.json
  ├── pa11y-results.json
  ├── lighthouse-results.html
  └── summary-report.html
```

## Project Structure

```
Accessibilitytesting/
├── README.md                          # This file
├── WCAG-2.1-CHECKLIST.md             # WCAG 2.1 AA compliance checklist
├── ACCESSIBILITY_TESTING_GUIDE.md     # Guide for running tests
├── MANUAL_REVIEW_GUIDE.md            # Manual review procedures
├── WORKFLOW.md                        # Accessibility workflow
├── COMMON_ISSUES.md                   # Common issues and fixes
├── package.json                       # Node.js dependencies
├── .pa11yrc                          # pa11y configuration
├── config/
│   ├── axe.config.js                 # axe-core configuration
│   └── lighthouse.config.js          # Lighthouse configuration
├── tests/
│   ├── axe-tests.js                  # Sample axe tests
│   ├── pa11y-tests.js                # Sample pa11y tests
│   └── lighthouse-tests.js           # Sample Lighthouse tests
├── templates/
│   ├── axe-test-template.js
│   ├── pa11y-test-template.js
│   ├── manual-test-template.md
│   └── issue-report-template.md
└── reports/                           # Test results (generated)
```

## Contributing

We welcome contributions! Please follow these guidelines:

1. Review existing accessibility issues and PRs
2. Follow the coding standards in our style guide
3. Ensure all tests pass before submitting
4. Add tests for new features
5. Update documentation as needed

## Support

For questions or issues:

- Review the [Common Issues](./COMMON_ISSUES.md) guide
- Check the [FAQ](./FAQ.md)
- Open an issue in the repository

## Resources

### Web Accessibility Standards
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Section 508 Standards](https://www.section508.gov/)
- [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)

### Testing Tools Documentation
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [pa11y Documentation](https://pa11y.org/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)

### Additional Resources
- [WebAIM](https://webaim.org/)
- [A11Y Project](https://www.a11yproject.com/)
- [Inclusive Components](https://inclusive-components.design/)

## Documentation Index

- 📖 **[Quick Start Guide](./QUICKSTART.md)** - Get started in 5 minutes
- ✅ **[WCAG 2.1 Checklist](./WCAG-2.1-CHECKLIST.md)** - Complete compliance checklist
- 🧪 **[Testing Guide](./ACCESSIBILITY_TESTING_GUIDE.md)** - How to run automated tests
- 👋 **[Manual Review Guide](./MANUAL_REVIEW_GUIDE.md)** - Manual testing procedures
- 🔄 **[Workflow Guide](./WORKFLOW.md)** - Integration and best practices
- 🔧 **[Common Issues](./COMMON_ISSUES.md)** - Quick fixes for common problems
- ❓ **[FAQ](./FAQ.md)** - Frequently asked questions

## Scripts

```bash
# Run all accessibility tests
./run-tests.sh https://example.com

# Or use npm scripts
npm run test:accessibility
npm run test:axe
npm run test:pa11y
npm run verify
```

## Version

Current Version: 1.0.0  
Last Updated: 2026-01-09
