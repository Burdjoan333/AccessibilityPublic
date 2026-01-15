# Accessibility Tester

A comprehensive Python-based accessibility testing tool for web content. This application helps identify common accessibility issues in HTML documents and web pages, ensuring compliance with WCAG (Web Content Accessibility Guidelines) standards.

## Features

### 🎨 Color Contrast Checker
- Validates color contrast ratios according to WCAG 2.1 guidelines
- Checks both AA and AAA compliance levels
- Supports normal text (4.5:1) and large text (3:1) requirements
- Calculates relative luminance and contrast ratios

### 🏗️ HTML Structure Checker
- Validates proper heading hierarchy (h1 → h2 → h3)
- Checks for form labels and proper input associations
- Identifies missing semantic HTML elements (header, nav, main, footer)
- Validates ARIA attributes usage
- Detects non-interactive elements with click handlers

### 🖼️ Alt Text Checker
- Identifies images missing alt attributes
- Flags problematic or redundant alt text patterns
- Checks SVG accessibility (title, aria-label)
- Validates background images with text alternatives

### 📊 Report Generation
- Console output with color-coded severity levels
- JSON export for programmatic processing
- HTML reports for easy sharing and viewing
- Detailed issue descriptions with severity ratings

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Setup

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

   Required packages:
   - `beautifulsoup4` - HTML parsing
   - `requests` - HTTP requests for URL testing
   - `colorama` - Colored terminal output
   - `lxml` - Fast HTML/XML parser

## Usage

### Basic Usage

#### Test a URL
```bash
python src/accessibility_tester.py --url https://example.com
```

#### Test a local HTML file
```bash
python src/accessibility_tester.py --file test_page.html
```

### Advanced Usage

#### Save results to JSON
```bash
python src/accessibility_tester.py --url https://example.com --output report.json --format json
```

#### Generate HTML report
```bash
python src/accessibility_tester.py --file index.html --output report.html --format html
```

#### Save text report
```bash
python src/accessibility_tester.py --url https://example.com --output report.txt --format txt
```

### Command-Line Options

```
usage: accessibility_tester.py [-h] (--url URL | --file FILE) [--output OUTPUT] [--format {txt,json,html}]

Test web content for accessibility issues

optional arguments:
  -h, --help            show this help message and exit
  --url URL             URL to test
  --file FILE           HTML file to test
  --output OUTPUT, -o OUTPUT
                        Output file for the report
  --format {txt,json,html}, -f {txt,json,html}
                        Report format (default: txt)
```

## Testing the Application

### Run Unit Tests

Execute the test suite to verify all functionality:

```bash
python tests/run_tests.py
```

Individual test modules can also be run separately:

```bash
# Test contrast checker
python tests/test_contrast_checker.py

# Test HTML checker
python tests/test_html_checker.py

# Test alt text checker
python tests/test_alt_text_checker.py
```

### Test with Sample HTML

A sample HTML file is included for testing:

```bash
python src/accessibility_tester.py --file test_page.html
```

This will demonstrate the tool's capabilities by identifying intentional accessibility issues in the sample page.

## Project Structure

```
AccessibilityPublic/
├── src/
│   ├── accessibility_tester.py    # Main application entry point
│   ├── checkers/
│   │   ├── __init__.py
│   │   ├── contrast_checker.py    # Color contrast validation
│   │   ├── html_checker.py        # HTML structure validation
│   │   └── alt_text_checker.py    # Image alt text validation
│   └── utils/
│       ├── __init__.py
│       └── report_generator.py    # Report generation
├── tests/
│   ├── run_tests.py               # Test runner
│   ├── test_contrast_checker.py   # Contrast checker tests
│   ├── test_html_checker.py       # HTML checker tests
│   └── test_alt_text_checker.py   # Alt text checker tests
├── test_page.html                 # Sample HTML for testing
├── requirements.txt               # Python dependencies
├── .gitignore                     # Git ignore patterns
└── README.md                      # This file
```

## Understanding the Results

### Severity Levels

- **HIGH** (Red): Critical accessibility issues that significantly impact users
  - Missing alt attributes on images
  - Form inputs without labels
  - Empty aria-label attributes
  - Focusable elements with aria-hidden

- **MEDIUM** (Yellow): Important issues that should be addressed
  - Skipped heading levels
  - Missing semantic landmarks
  - Alt text that's too long
  - Redundant alt text patterns

- **LOW** (Blue): Minor issues or informational notices
  - Empty alt attributes (valid for decorative images)
  - Recommendations for improvement

### Sample Output

```
======================================================================
ACCESSIBILITY TEST REPORT
======================================================================
Generated: 2024-01-15 13:37:00
URL: test_page.html

⚠ Total Issues Found: 8

CONTRAST
----------------------------------------------------------------------
Issues found: 1

MEDIUM SEVERITY (1 issues):

  1. Text has insufficient contrast ratio
     ratio: 2.85
     required: 4.5

HTML STRUCTURE
----------------------------------------------------------------------
Issues found: 4

HIGH SEVERITY (2 issues):

  1. input element has no associated label
     element_type: text

  2. <div> with onclick should use <button> or have role="button"

MEDIUM SEVERITY (2 issues):

  1. Heading hierarchy skipped from h3 to h5
  2. No <main> element found

ALT TEXT
----------------------------------------------------------------------
Issues found: 3

HIGH SEVERITY (1 issues):

  1. Image missing alt attribute
     src: logo.png

LOW SEVERITY (1 issues):

  1. Image has empty alt attribute (okay if decorative)
     src: decoration.png

======================================================================
```

## WCAG Compliance Standards

This tool checks against the following WCAG 2.1 criteria:

- **Level AA (Standard)**
  - Contrast ratio ≥ 4.5:1 for normal text
  - Contrast ratio ≥ 3:1 for large text (18pt+ or 14pt+ bold)

- **Level AAA (Enhanced)**
  - Contrast ratio ≥ 7:1 for normal text
  - Contrast ratio ≥ 4.5:1 for large text

## Limitations

- **Automated Testing**: This tool performs automated checks but cannot catch all accessibility issues. Manual testing with real users and assistive technologies is still essential.

- **JavaScript**: Dynamic content generated by JavaScript may not be fully analyzed if testing from a static HTML file.

- **Complex ARIA**: Some complex ARIA patterns may require manual review.

- **Color Detection**: Only checks inline styles with hex color values. External stylesheets and other color formats are not currently analyzed.

## Contributing

Contributions are welcome! Areas for improvement:

- Support for external CSS analysis
- Additional WCAG criteria checks
- Keyboard navigation testing
- Screen reader simulation
- Integration with CI/CD pipelines
- Plugin system for custom checks

## Future Enhancements

- [ ] Support for external CSS file analysis
- [ ] Keyboard navigation testing
- [ ] Link text analysis (meaningful link text)
- [ ] Table accessibility checks
- [ ] Language attribute validation
- [ ] Page title analysis
- [ ] Focus order validation
- [ ] Integration with browser automation tools

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [W3C WAI-ARIA](https://www.w3.org/WAI/standards-guidelines/aria/)

## License

This is a public accessibility testing tool created for educational and testing purposes.

## Support

For issues, questions, or contributions, please refer to the repository documentation.

---

**Made with ♿ for a more accessible web**
