# Project Structure

```
AccessibilityPublic/
├── README.md                          # Main documentation
├── QUICK_START.md                     # Quick start guide
├── CONTRIBUTING.md                    # Contribution guidelines
├── package.json                       # Node.js project configuration
├── .gitignore                        # Git ignore rules
│
├── bin/
│   └── cli.js                        # Command-line interface (executable)
│
├── src/
│   ├── index.js                      # Main entry point / Framework class
│   │
│   ├── core/                         # Core testing modules
│   │   ├── tester.js                # Automated accessibility tester
│   │   └── screen-reader-checker.js  # Screen reader compatibility checker
│   │
│   ├── reporting/                    # Report generation
│   │   └── report-generator.js      # Multi-format report generator
│   │
│   ├── validators/                   # Configuration validators
│   │   └── config-validator.js      # Config validation logic
│   │
│   └── examples/                     # Example scripts
│       ├── basic-usage.js           # Basic framework usage
│       ├── jaws-testing.js          # JAWS-specific testing
│       └── demo-test.js             # Quick demo
│
├── docs/
│   └── USER_GUIDE.md                # Comprehensive user guide
│
└── examples/                         # Sample HTML files
    ├── sample-accessible-page.html   # Good accessibility example
    └── sample-problematic-page.html  # Problematic page for testing
```

## File Descriptions

### Root Files

- **README.md**: Complete documentation including features, API reference, usage examples, and resources
- **QUICK_START.md**: 5-minute getting started guide
- **CONTRIBUTING.md**: Guidelines for contributing to the project
- **package.json**: Node.js dependencies and scripts configuration
- **.gitignore**: Files and directories to exclude from git

### bin/

- **cli.js**: Command-line interface for running tests from terminal
  - Commands: `test`, `report`
  - Options: format, output, WCAG level, JAWS testing, screen reader testing

### src/

- **index.js**: Main AccessibilityTestingFramework class
  - Orchestrates testing components
  - Provides public API
  - Manages test results
  - Generates reports

### src/core/

- **tester.js**: AccessibilityTester class
  - Automated accessibility checks
  - WCAG compliance validation
  - Checks: images, headings, forms, links, ARIA, color contrast, keyboard access, language

- **screen-reader-checker.js**: ScreenReaderChecker class
  - Screen reader compatibility validation
  - JAWS-specific testing
  - Features: virtual cursor, forms mode, table navigation
  - Checks: semantic HTML, ARIA, landmarks, tables, lists

### src/reporting/

- **report-generator.js**: ReportGenerator class
  - Multi-format report generation (text, JSON, HTML, Markdown)
  - Summary statistics
  - Detailed violation reporting
  - File saving functionality

### src/validators/

- **config-validator.js**: Configuration validation
  - Validates WCAG levels
  - Validates check levels
  - Validates report formats
  - Provides default configurations

### src/examples/

- **basic-usage.js**: Demonstrates basic framework usage
  - Running tests
  - Checking screen reader compatibility
  - Generating reports
  - Saving reports in multiple formats

- **jaws-testing.js**: JAWS-specific testing example
  - JAWS compatibility checks
  - Virtual cursor support
  - Forms mode testing
  - Table navigation

- **demo-test.js**: Quick comparison demo
  - Tests problematic vs accessible HTML
  - Shows improvement metrics
  - Quick validation

### docs/

- **USER_GUIDE.md**: Comprehensive user documentation
  - Installation instructions
  - Usage tutorials
  - API reference
  - Best practices
  - Troubleshooting guide

### examples/

- **sample-accessible-page.html**: Well-structured accessible page
  - Proper semantic HTML
  - ARIA attributes
  - Keyboard navigation
  - Screen reader support

- **sample-problematic-page.html**: Page with accessibility issues
  - Common violations
  - Missing attributes
  - Poor structure
  - Used for testing the framework

## Key Features by Module

### AccessibilityTester (tester.js)
- ✅ Image alt text validation
- ✅ Heading hierarchy checks
- ✅ Form label validation
- ✅ Link accessibility
- ✅ ARIA attribute validation
- ✅ Color contrast detection
- ✅ Keyboard accessibility
- ✅ Language attribute verification

### ScreenReaderChecker (screen-reader-checker.js)
- ✅ Semantic HTML validation
- ✅ ARIA implementation
- ✅ Navigation landmarks
- ✅ Table accessibility
- ✅ List structure
- ✅ Skip links
- ✅ Live regions
- ✅ Focus management
- ✅ JAWS virtual cursor
- ✅ JAWS forms mode
- ✅ JAWS table navigation

### ReportGenerator (report-generator.js)
- ✅ Text format (console-friendly)
- ✅ JSON format (machine-readable)
- ✅ HTML format (browser-viewable)
- ✅ Markdown format (documentation)
- ✅ Summary statistics
- ✅ Violation details
- ✅ Impact-based sorting
- ✅ File export

## Usage Patterns

### CLI Usage
```bash
node bin/cli.js test <file> [options]
```

### Programmatic Usage
```javascript
const framework = new AccessibilityTestingFramework(config);
await framework.runAccessibilityTests(url);
const report = framework.generateReport();
```

### NPM Scripts
```json
{
  "scripts": {
    "test": "node src/examples/run-tests.js",
    "test:demo": "node src/examples/demo-test.js"
  }
}
```

## Dependencies

### Production
- **axe-core**: ^4.8.0 - Accessibility testing engine
- **chalk**: ^4.1.2 - Terminal string styling
- **commander**: ^11.1.0 - CLI framework

### Requirements
- Node.js >= 14.0.0

## Testing Workflow

1. **Initialize Framework**: Create instance with configuration
2. **Run Tests**: Execute automated accessibility tests
3. **Check Compatibility**: Validate screen reader support
4. **Check JAWS**: Test JAWS-specific features
5. **Generate Report**: Create formatted report
6. **Save/Display**: Output results

## Report Types

### Text Report
- Console-friendly format
- Plain text output
- Quick scanning
- CI/CD friendly

### JSON Report
- Structured data
- Programmatic processing
- API integration
- Database storage

### HTML Report
- Rich formatting
- Browser viewing
- Team sharing
- Visual presentation

### Markdown Report
- Documentation format
- GitHub-friendly
- README integration
- Version control friendly

## Configuration Options

```javascript
{
  wcagLevel: 'A' | 'AA' | 'AAA',
  standards: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
  screenReaders: ['JAWS', 'NVDA', 'VoiceOver'],
  checkLevel: 'basic' | 'standard' | 'comprehensive',
  format: 'text' | 'json' | 'html' | 'markdown',
  includeDetails: boolean,
  includeSummary: boolean,
  rules: object
}
```

## Integration Points

### CI/CD
- GitHub Actions
- GitLab CI
- Jenkins
- Travis CI
- CircleCI

### Testing Frameworks
- Jest
- Mocha
- Jasmine
- Cypress
- Playwright

### Build Tools
- Webpack
- Vite
- Rollup
- Parcel

## Future Enhancements

Potential additions (not currently implemented):
- Browser automation support
- Real-time monitoring
- API endpoints
- Database integration
- Custom rule creation
- Plugin system
- VS Code extension
- Browser extension

## Maintenance

### Adding New Checks
1. Create check method in appropriate module
2. Call in `performChecks()` or equivalent
3. Add tests
4. Update documentation

### Adding New Report Formats
1. Add format to `report-generator.js`
2. Implement generation method
3. Update format validation
4. Add examples

### Updating Documentation
- Keep README.md current
- Update USER_GUIDE.md for new features
- Add examples for new functionality
- Update CONTRIBUTING.md for new patterns

## Resources

- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [JAWS Documentation](https://www.freedomscientific.com/products/software/jaws/)
- [axe-core](https://github.com/dequelabs/axe-core)
- [WebAIM](https://webaim.org/)

---

**Version**: 1.0.0  
**License**: MIT  
**Author**: Burdjoan333
