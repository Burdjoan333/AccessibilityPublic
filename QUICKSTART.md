# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

Required packages:
- `beautifulsoup4` - HTML parsing
- `requests` - HTTP requests
- `colorama` - Colored terminal output
- `lxml` - HTML/XML parser

### 2. Run the Demo

```bash
python3 demo.py
```

This demonstrates all features and validates the installation.

### 3. Test an HTML File

```bash
python3 src/accessibility_tester.py --file test_page.html
```

## Common Usage Examples

### Test a Local File
```bash
python3 src/accessibility_tester.py --file index.html
```

### Test a URL
```bash
python3 src/accessibility_tester.py --url https://example.com
```

### Generate Reports

**JSON Report:**
```bash
python3 src/accessibility_tester.py --file test_page.html --output report.json --format json
```

**HTML Report:**
```bash
python3 src/accessibility_tester.py --file test_page.html --output report.html --format html
```

**Text Report:**
```bash
python3 src/accessibility_tester.py --file test_page.html --output report.txt --format txt
```

## Running Tests

### Run All Tests
```bash
python3 tests/run_tests.py
```

### Run Individual Test Suites
```bash
# Contrast checker tests
python3 tests/test_contrast_checker.py

# HTML checker tests (requires beautifulsoup4)
python3 tests/test_html_checker.py

# Alt text checker tests (requires beautifulsoup4)
python3 tests/test_alt_text_checker.py
```

## What Gets Checked?

### ✓ Color Contrast (WCAG 2.1)
- Normal text: 4.5:1 ratio (AA) or 7:1 (AAA)
- Large text: 3:1 ratio (AA) or 4.5:1 (AAA)

### ✓ HTML Structure
- Heading hierarchy (h1 → h2 → h3)
- Semantic landmarks (header, nav, main, footer)
- Form labels
- ARIA attributes

### ✓ Images & Media
- Missing alt text
- Empty alt attributes
- SVG accessibility
- Redundant alt text patterns

## Understanding Severity Levels

- **HIGH** (Red): Critical issues blocking accessibility
- **MEDIUM** (Yellow): Important issues to address
- **LOW** (Blue): Minor improvements or informational

## Need Help?

See the full [README.md](README.md) for detailed documentation.
