# Accessibility Testing Framework

A comprehensive framework for testing web accessibility compliance with JAWS (Job Access With Speech) and screen reader support.

## 🎯 Overview

This framework provides automated accessibility testing capabilities with a focus on:
- WCAG 2.0/2.1 compliance testing
- Screen reader compatibility checks
- JAWS-specific testing
- Comprehensive test reporting
- Easy-to-use CLI and programmatic API

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic

# Install dependencies
npm install
```

### Basic Usage

```javascript
const AccessibilityTestingFramework = require('./src/index');

// Initialize the framework
const framework = new AccessibilityTestingFramework({
  wcagLevel: 'AA',
  format: 'text'
});

// Test HTML content
const html = '<html>...</html>';
await framework.runAccessibilityTests('mypage.html');
framework.checkScreenReaderCompatibility(html);
framework.checkJAWSCompatibility(html);

// Generate report
const report = framework.generateReport();
console.log(report);
```

### CLI Usage

```bash
# Test a file
node bin/cli.js test path/to/file.html

# Test with JAWS-specific checks
node bin/cli.js test mypage.html --jaws --output report.html --format html

# Generate report from saved results
node bin/cli.js report results.json --output report.txt --format text
```

## 📋 Features

### Automated Accessibility Testing
- Image alt text validation
- Heading structure analysis
- Form label checking
- Link accessibility
- ARIA attribute validation
- Color contrast detection
- Keyboard accessibility
- Language attribute verification

### Screen Reader Compatibility
- Semantic HTML validation
- ARIA implementation checks
- Navigation landmark verification
- Table accessibility
- List structure validation
- Skip link recommendations
- Live region support
- Focus management

### JAWS-Specific Testing
- Virtual cursor compatibility
- Forms mode support
- Table navigation testing
- Heading hierarchy validation
- Keyboard shortcut conflict detection

### Test Reporting
- Multiple format support (Text, JSON, HTML, Markdown)
- Detailed violation reports
- Summary statistics
- Impact-based prioritization
- Actionable recommendations

## 📖 API Documentation

### AccessibilityTestingFramework

Main class for the testing framework.

#### Constructor

```javascript
new AccessibilityTestingFramework(config)
```

**Parameters:**
- `config` (Object): Configuration options
  - `wcagLevel` (String): WCAG level - 'A', 'AA', or 'AAA' (default: 'AA')
  - `standards` (Array): Standards to test against (default: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  - `screenReaders` (Array): Screen readers to test (default: ['JAWS', 'NVDA', 'VoiceOver'])
  - `checkLevel` (String): Check level - 'basic', 'standard', or 'comprehensive' (default: 'comprehensive')
  - `format` (String): Report format - 'text', 'json', 'html', or 'markdown' (default: 'text')

#### Methods

##### runAccessibilityTests(url, options)

Run automated accessibility tests.

```javascript
const results = await framework.runAccessibilityTests('page.html', {
  context: htmlContent
});
```

**Returns:** Promise<Object> - Test results with violations, passes, and incomplete checks

##### checkScreenReaderCompatibility(html, options)

Check general screen reader compatibility.

```javascript
const results = framework.checkScreenReaderCompatibility(htmlContent);
```

**Returns:** Object - Compatibility results with issues, warnings, and recommendations

##### checkJAWSCompatibility(html)

Check JAWS-specific compatibility.

```javascript
const results = framework.checkJAWSCompatibility(htmlContent);
```

**Returns:** Object - JAWS compatibility results

##### generateReport(options)

Generate test report.

```javascript
const report = framework.generateReport({
  format: 'html',
  includeDetails: true,
  includeSummary: true
});
```

**Returns:** String - Generated report in specified format

##### saveReport(filepath, options)

Save report to file.

```javascript
await framework.saveReport('./reports/report.html', {
  format: 'html'
});
```

##### getSummary()

Get summary statistics.

```javascript
const summary = framework.getSummary();
// Returns: { totalTests, byType, totalViolations, totalPasses, totalIncomplete }
```

##### clearResults()

Clear all test results.

```javascript
framework.clearResults();
```

## 🧪 Running Examples

### Basic Usage Example

```bash
node src/examples/basic-usage.js
```

Demonstrates:
- Running automated tests
- Screen reader compatibility checks
- Report generation in multiple formats
- Saving reports to files

### JAWS Testing Example

```bash
node src/examples/jaws-testing.js
```

Demonstrates:
- JAWS-specific compatibility testing
- Virtual cursor support
- Forms mode testing
- Table navigation checks
- Detailed JAWS reporting

### Demo Test

```bash
npm run test:demo
```

Runs a quick comparison between problematic and accessible HTML.

## 📊 Understanding Test Results

### Violation Impact Levels

- **Critical**: Severe accessibility barriers that prevent access
- **Serious**: Significant barriers that make access difficult
- **Moderate**: Notable barriers that inconvenience users
- **Minor**: Small issues that may cause confusion

### Result Types

- **Violations**: Accessibility issues that must be fixed
- **Warnings**: Potential issues that should be reviewed
- **Passes**: Elements that meet accessibility standards
- **Incomplete**: Checks that need manual verification
- **Recommendations**: Suggestions for improvement

## 🎨 Report Formats

### Text Format
Plain text report for console output or text files.

```bash
node bin/cli.js test page.html --format text
```

### JSON Format
Structured data for programmatic processing.

```bash
node bin/cli.js test page.html --format json --output results.json
```

### HTML Format
Rich, styled report for viewing in browsers.

```bash
node bin/cli.js test page.html --format html --output report.html
```

### Markdown Format
GitHub-friendly documentation format.

```bash
node bin/cli.js test page.html --format markdown --output report.md
```

## 🔍 Common Accessibility Issues Detected

### Images
- Missing alt attributes
- Empty alt text without role="presentation"
- Decorative images not properly marked

### Headings
- Missing H1 element
- Multiple H1 elements
- Incorrect heading hierarchy
- Skipped heading levels

### Forms
- Input fields without labels
- Missing field descriptions
- No form validation feedback
- Inaccessible error messages

### Links
- Links without href attributes
- Links with no text content
- Ambiguous link text ("click here")
- Links not keyboard accessible

### ARIA
- Invalid ARIA roles
- Incorrect ARIA attributes
- Focusable elements in aria-hidden containers
- Missing required ARIA properties

### Tables
- Data tables without header cells
- Missing table captions
- No scope attributes on headers
- Poor table structure for screen readers

### Keyboard Access
- Non-interactive elements with click handlers
- Missing keyboard event handlers
- No visible focus indicators
- Tab order issues

## 🎯 JAWS Testing Guide

### JAWS Navigation Modes

1. **Virtual Cursor Mode** (default)
   - Navigate all content
   - Use arrow keys to read
   - Jump to elements with quick keys

2. **Forms Mode** (automatic)
   - Activates in form fields
   - Type directly in inputs
   - Use Tab to navigate fields

3. **Table Mode**
   - Ctrl+Alt+Arrow keys
   - Navigate cells
   - Read headers

### JAWS Quick Keys

- `H` - Next heading
- `1-6` - Headings by level
- `L` - Next link
- `F` - Next form field
- `T` - Next table
- `R` - Next region/landmark
- `B` - Next button
- `G` - Next graphic

### Testing Best Practices

1. Test with JAWS virtual cursor
2. Verify forms mode activation
3. Check table navigation
4. Test heading navigation
5. Verify landmark navigation
6. Test keyboard shortcuts
7. Check live region announcements

## 🛠️ Configuration Examples

### Basic Configuration

```javascript
const framework = new AccessibilityTestingFramework({
  wcagLevel: 'AA',
  format: 'text'
});
```

### Comprehensive Configuration

```javascript
const framework = new AccessibilityTestingFramework({
  wcagLevel: 'AAA',
  standards: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
  screenReaders: ['JAWS', 'NVDA', 'VoiceOver', 'TalkBack'],
  checkLevel: 'comprehensive',
  format: 'html',
  includeDetails: true,
  includeSummary: true,
  rules: {
    'color-contrast': { enabled: true },
    'image-alt': { enabled: true }
  }
});
```

### Custom Rules Configuration

```javascript
const framework = new AccessibilityTestingFramework({
  rules: {
    'color-contrast': { enabled: true, threshold: 7 },
    'image-alt': { enabled: true },
    'label': { enabled: true },
    'link-name': { enabled: true }
  }
});
```

## 📈 Interpreting Results

### Compatibility Score

The framework calculates a compatibility score (0-100) based on:
- Number of issues found
- Severity of issues
- Number of passed checks
- Warnings and recommendations

**Score Interpretation:**
- 90-100: Excellent accessibility
- 75-89: Good, minor improvements needed
- 60-74: Fair, some issues to address
- Below 60: Poor, significant work required

### Report Sections

1. **Summary**: High-level statistics
2. **Violations**: Critical issues to fix
3. **Warnings**: Items to review
4. **Recommendations**: Suggestions for improvement
5. **Passes**: Successful checks
6. **JAWS-Specific**: JAWS compatibility details

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

```bash
# Clone the repository
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic

# Install dependencies
npm install

# Run tests
npm test

# Run demo
npm run test:demo
```

### Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns
- Write tests for new features

### Reporting Issues

Please include:
- Description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Sample HTML (if applicable)
- Framework version

## 📝 License

MIT License - See LICENSE file for details

## 🔗 Resources

### Accessibility Guidelines
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Resources](https://webaim.org/resources/)

### Screen Reader Resources
- [JAWS Documentation](https://www.freedomscientific.com/products/software/jaws/)
- [NVDA User Guide](https://www.nvaccess.org/files/nvda/documentation/userGuide.html)
- [VoiceOver Guide](https://www.apple.com/accessibility/voiceover/)

### Testing Tools
- [axe-core](https://github.com/dequelabs/axe-core)
- [WAVE](https://wave.webaim.org/)
- [Pa11y](https://pa11y.org/)

## 💬 Support

- **Issues**: [GitHub Issues](https://github.com/Burdjoan333/AccessibilityPublic/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Burdjoan333/AccessibilityPublic/discussions)
- **Email**: support@example.com

## 🎉 Acknowledgments

Built with:
- axe-core principles for accessibility testing
- WCAG 2.1 guidelines
- Input from accessibility experts
- Feedback from screen reader users

## 📅 Version History

### v1.0.0 (Current)
- Initial release
- Automated accessibility testing
- Screen reader compatibility checks
- JAWS-specific testing
- Multiple report formats
- CLI interface
- Comprehensive examples

---

**Made with ❤️ for a more accessible web**
