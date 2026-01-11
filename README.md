# Accessibility Test Cases and Examples

This repository contains comprehensive accessibility test cases and examples that demonstrate how to test web applications for WCAG (Web Content Accessibility Guidelines) compliance. These examples are designed to work with the [Accessibility Testing Tool](https://github.com/Burdjoan333/Accessibilitytesting).

## 📋 Overview

This repository provides:

- **Sample HTML test pages** demonstrating both accessible and inaccessible patterns
- **Test case documentation** explaining what each test validates
- **Practical examples** showing how to test specific accessibility features
- **Integration guides** for incorporating accessibility testing into your workflow

## 🎯 Purpose

The test cases in this repository serve multiple purposes:

1. **Education**: Learn about common accessibility issues and how to fix them
2. **Testing**: Use these examples to validate your accessibility testing setup
3. **Reference**: See practical implementations of accessible web patterns
4. **Integration**: Examples of integrating accessibility tests into your development workflow

## 🗂️ Repository Structure

```
AccessibilityPublic/
├── test-cases/              # HTML test pages for different accessibility scenarios
│   ├── keyboard-navigation/ # Keyboard accessibility test pages
│   ├── screen-reader/       # Screen reader compatibility test pages
│   ├── color-contrast/      # Color contrast test pages
│   ├── images-alt-text/     # Image accessibility test pages
│   ├── forms-labels/        # Form accessibility test pages
│   ├── headings-structure/  # Document structure test pages
│   └── aria-roles/          # ARIA attributes test pages
├── examples/                # Code examples for testing
│   ├── basic-testing.js     # Basic accessibility testing examples
│   ├── keyboard-test.js     # Keyboard navigation testing
│   ├── contrast-test.js     # Color contrast testing
│   └── automated-suite.js   # Complete test suite example
├── docs/                    # Detailed documentation
│   ├── KEYBOARD-NAVIGATION.md
│   ├── SCREEN-READER.md
│   ├── COLOR-CONTRAST.md
│   ├── ALT-TEXT.md
│   ├── FORMS-LABELS.md
│   ├── HEADINGS-STRUCTURE.md
│   ├── ARIA-ROLES.md
│   └── TESTING-GUIDE.md
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites

To use these test cases with the Accessibility Testing Tool, you need:

- Node.js (version 14 or higher)
- The [Accessibility Testing Tool](https://github.com/Burdjoan333/Accessibilitytesting) installed

### Installation

1. Clone this repository:
```bash
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic
```

2. Ensure you have the Accessibility Testing Tool set up (see its documentation)

### Running Tests

#### Test a Specific Test Case

```bash
# From the Accessibilitytesting directory
node bin/cli.js scan /path/to/AccessibilityPublic/test-cases/keyboard-navigation/good-example.html
```

#### Run All Test Cases

```bash
# Use the automated test suite
cd examples
node automated-suite.js
```

## 📚 Test Case Categories

### 1. Keyboard Navigation

**Location**: `test-cases/keyboard-navigation/`

Tests keyboard accessibility including:
- Tab navigation order
- Focus indicators
- Keyboard traps
- Skip links
- Interactive element accessibility

**WCAG Criteria**: 2.1.1 (Keyboard), 2.1.2 (No Keyboard Trap), 2.4.7 (Focus Visible)

[📖 Full Documentation](docs/KEYBOARD-NAVIGATION.md)

### 2. Screen Reader Compatibility

**Location**: `test-cases/screen-reader/`

Tests screen reader support including:
- Semantic HTML
- ARIA labels and descriptions
- Live regions
- Hidden content
- Alternative text

**WCAG Criteria**: 1.3.1 (Info and Relationships), 4.1.2 (Name, Role, Value)

[📖 Full Documentation](docs/SCREEN-READER.md)

### 3. Color Contrast

**Location**: `test-cases/color-contrast/`

Tests color contrast ratios including:
- Text color contrast (AA and AAA levels)
- Large text contrast
- UI component contrast
- Focus indicator contrast
- Non-text contrast

**WCAG Criteria**: 1.4.3 (Contrast Minimum), 1.4.6 (Contrast Enhanced), 1.4.11 (Non-text Contrast)

[📖 Full Documentation](docs/COLOR-CONTRAST.md)

### 4. Alt Text for Images

**Location**: `test-cases/images-alt-text/`

Tests image accessibility including:
- Descriptive alt text
- Decorative images
- Complex images
- Image maps
- SVG accessibility

**WCAG Criteria**: 1.1.1 (Non-text Content)

[📖 Full Documentation](docs/ALT-TEXT.md)

### 5. Forms and Labels

**Location**: `test-cases/forms-labels/`

Tests form accessibility including:
- Input labels
- Error messages
- Required fields
- Fieldsets and legends
- Input purpose identification

**WCAG Criteria**: 1.3.5 (Identify Input Purpose), 3.3.1 (Error Identification), 3.3.2 (Labels or Instructions)

[📖 Full Documentation](docs/FORMS-LABELS.md)

### 6. Headings and Structure

**Location**: `test-cases/headings-structure/`

Tests document structure including:
- Heading hierarchy
- Landmark regions
- Page titles
- Content organization
- Bypass blocks

**WCAG Criteria**: 1.3.1 (Info and Relationships), 2.4.1 (Bypass Blocks), 2.4.6 (Headings and Labels)

[📖 Full Documentation](docs/HEADINGS-STRUCTURE.md)

### 7. ARIA Roles and Attributes

**Location**: `test-cases/aria-roles/`

Tests ARIA implementation including:
- Role usage
- ARIA states
- ARIA properties
- Dynamic content updates
- Custom widgets

**WCAG Criteria**: 4.1.2 (Name, Role, Value)

[📖 Full Documentation](docs/ARIA-ROLES.md)

## 💡 Example Usage

### Basic Test

```javascript
const { AccessibilityScanner } = require('accessibility-testing-tool');

async function testKeyboardNavigation() {
  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });

  // Test the good example
  const goodResults = await scanner.scanFile(
    'test-cases/keyboard-navigation/good-example.html'
  );
  
  // Test the bad example
  const badResults = await scanner.scanFile(
    'test-cases/keyboard-navigation/bad-example.html'
  );
  
  console.log('Good example violations:', goodResults.summary.violations);
  console.log('Bad example violations:', badResults.summary.violations);
}

testKeyboardNavigation();
```

### Automated Test Suite

```javascript
// Run all test cases and generate reports
const runner = require('./examples/automated-suite.js');

runner.runAllTests().then(results => {
  console.log('Test Results:', results);
});
```

## 🔍 Understanding Test Results

Each test case includes:

1. **HTML Test Page**: Demonstrates the accessibility pattern
2. **Expected Violations**: What issues the testing tool should find
3. **Explanation**: Why certain patterns fail or pass
4. **Fix Examples**: How to remediate identified issues

### Good vs. Bad Examples

Each test case category includes:
- **good-example.html**: Demonstrates accessible implementation (should have few/no violations)
- **bad-example.html**: Demonstrates common accessibility issues (should have violations)
- **mixed-example.html**: Combination of good and bad patterns (for real-world scenarios)

## 🎓 Learning Path

We recommend exploring test cases in this order:

1. **Start with Alt Text** - Easiest to understand and fix
2. **Move to Color Contrast** - Visual and straightforward
3. **Learn Headings and Structure** - Foundation of document accessibility
4. **Study Forms and Labels** - Critical for user interaction
5. **Master Keyboard Navigation** - Requires more testing knowledge
6. **Understand Screen Reader Support** - More complex considerations
7. **Advanced ARIA Roles** - For complex interactive widgets

## 📊 WCAG Conformance Levels

These test cases cover all three WCAG conformance levels:

- **Level A**: Minimum level (must fix)
- **Level AA**: Recommended level (should fix) ⭐ Most common target
- **Level AAA**: Enhanced level (nice to have)

## 🛠️ Integration with CI/CD

See [TESTING-GUIDE.md](docs/TESTING-GUIDE.md) for examples of:

- GitHub Actions integration
- Pre-commit hooks
- Automated regression testing
- Report generation

## 📖 Additional Resources

### WCAG Guidelines
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/)

### Testing Tools
- [axe DevTools Browser Extension](https://www.deque.com/axe/devtools/)
- [WAVE Browser Extension](https://wave.webaim.org/extension/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

### Learning Resources
- [WebAIM](https://webaim.org/)
- [The A11Y Project](https://www.a11yproject.com/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## 🤝 Relationship to Testing Tool

These test cases are specifically designed to work with the [Accessibility Testing Tool](https://github.com/Burdjoan333/Accessibilitytesting), which:

- Uses **axe-core** for automated testing
- Supports **WCAG 2.0, 2.1, and 2.2** standards
- Generates detailed reports in multiple formats
- Can be used via CLI or programmatically

The test cases in this repository provide:
- Real-world examples to validate the tool's functionality
- Educational content for understanding accessibility issues
- Reference implementations for accessible web patterns

## 🐛 Reporting Issues

If you find issues with test cases or have suggestions:

1. Ensure the issue is with the test case, not the testing tool
2. Check existing issues to avoid duplicates
3. Provide clear description and expected vs. actual behavior
4. Include relevant WCAG criteria references

## 🙏 Contributing

Contributions are welcome! Please consider:

- Adding new test case categories
- Improving existing examples
- Enhancing documentation
- Reporting bugs or unclear explanations

## 📄 License

MIT

---

**Made with ♿ for a more accessible web**
