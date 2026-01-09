# Quick Start Guide

Get started with accessibility testing in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Verify Installation

```bash
npm run verify
```

## Step 3: Run Your First Test

Test the sample page:

```bash
# Option 1: Test local HTML file
npm run test:axe -- file://$(pwd)/examples/sample-page.html

# Option 2: Test a live URL
npm run test:axe -- https://example.com
```

## Step 4: Review Results

Check the `reports/` directory for detailed results:

```bash
cat reports/axe-results.json
```

## Step 5: Test with Multiple Tools

```bash
# Run pa11y
npm run test:pa11y -- https://example.com

# Run all tests
npm run test:accessibility
```

## Next Steps

- Read [ACCESSIBILITY_TESTING_GUIDE.md](./ACCESSIBILITY_TESTING_GUIDE.md) for comprehensive instructions
- Review [WCAG-2.1-CHECKLIST.md](./WCAG-2.1-CHECKLIST.md) for compliance requirements
- Follow [MANUAL_REVIEW_GUIDE.md](./MANUAL_REVIEW_GUIDE.md) for manual testing
- Integrate into CI/CD using [WORKFLOW.md](./WORKFLOW.md)

## Common Commands

```bash
# Test a URL
npm run test:url -- https://yoursite.com

# Generate report
npm run report

# Verify installation
npm run verify
```

## Troubleshooting

**Issue**: `npm install` fails  
**Solution**: Ensure Node.js 14+ is installed

**Issue**: Tests timeout  
**Solution**: Increase timeout in `.pa11yrc` or test config

**Issue**: Chrome/Chromium not found  
**Solution**: Install Chromium or set `CHROME_PATH` environment variable

## Need Help?

- Check [FAQ.md](./FAQ.md) for common questions
- Review [COMMON_ISSUES.md](./COMMON_ISSUES.md) for issue examples
- Read the full documentation in README.md
