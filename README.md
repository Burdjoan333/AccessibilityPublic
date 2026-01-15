# Web Accessibility Checker

A comprehensive web-based accessibility testing application that helps identify common accessibility issues in web pages. This tool checks websites for WCAG 2.1 compliance and provides detailed reports with actionable recommendations.

## 🌟 Features

The accessibility checker tests for:

- **Missing Alt Text**: Identifies images without alternative text for screen readers
- **Color Contrast Violations**: Detects potential contrast issues that may affect readability
- **Missing ARIA Labels**: Finds interactive elements without accessible names
- **Keyboard Navigation Issues**: Identifies elements that cannot be accessed via keyboard
- **Heading Structure Problems**: Checks for improper heading hierarchy and organization

## 🎯 Purpose

This tool helps developers, designers, and content creators ensure their websites are accessible to all users, including those with disabilities. By identifying accessibility issues early, you can create more inclusive web experiences that comply with WCAG 2.1 guidelines.

## 🚀 Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Setup Steps

1. **Clone or download the repository**:
   ```bash
   cd AccessibilityPublic
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv
   ```

3. **Activate the virtual environment**:
   - On Linux/Mac:
     ```bash
     source venv/bin/activate
     ```
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

## 📖 Usage Guide

### Starting the Application

1. **Run the Flask application**:
   ```bash
   python app.py
   ```

2. **Open your web browser** and navigate to:
   ```
   http://localhost:5000
   ```

3. The application will be running and ready to test websites!

### Testing a Website

1. **Enter a URL** in the input field (must include protocol):
   - Example: `https://example.com`
   - Example: `http://yourwebsite.com/page`

2. **Click "Test Accessibility"** button

3. **Wait for analysis** - The tool will:
   - Fetch the webpage
   - Parse the HTML content
   - Run all accessibility checks
   - Display results

4. **Review the results**:
   - View summary statistics (total issues, severity breakdown)
   - See issues grouped by category
   - Read detailed descriptions and recommendations for each issue
   - Check WCAG 2.1 references for each finding

5. **Export the report**:
   - Click "Export Report as JSON" to download results
   - Use the JSON file for documentation or further analysis

## 💡 Examples

### Example 1: Testing a Public Website

```bash
# Start the application
python app.py

# In your browser, enter:
URL: https://example.com

# Expected output:
- Summary showing total issues found
- Breakdown by severity (High, Medium, Low)
- Detailed list of each accessibility issue
- Recommendations for fixing each issue
```

### Example 2: Testing with Different URLs

```python
# Test a homepage
URL: https://mywebsite.com

# Test a specific page
URL: https://mywebsite.com/products/item-123

# Test a local development site (if accessible)
URL: http://localhost:3000
```

### Example 3: Understanding Results

When you test a website, you'll see results like:

**High Severity Issues:**
- Missing alt text on images → Add descriptive alt attributes
- Input fields without labels → Associate labels with form inputs
- Buttons without accessible names → Add aria-label or text content

**Medium Severity Issues:**
- Potential color contrast problems → Verify contrast ratios
- Positive tabindex values → Use natural tab order
- Missing skip navigation links → Add skip-to-content links

**Low Severity Issues:**
- Multiple h1 headings → Use single h1 per page
- Long alt text → Keep descriptions concise

## 🛠️ Technology Stack

- **Backend**: Python 3.8+ with Flask 3.0.0
- **HTML Parsing**: BeautifulSoup4 4.12.2
- **HTTP Requests**: Requests 2.31.0
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Web Server**: Flask development server (Werkzeug 3.0.1)

## 📋 API Endpoints

### POST /api/test

Test a URL for accessibility issues.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "url": "https://example.com",
  "timestamp": "2026-01-15T13:24:00",
  "summary": {
    "total_issues": 15,
    "high": 5,
    "medium": 7,
    "low": 3
  },
  "categories": {
    "Missing Alt Text": 3,
    "Color Contrast": 2,
    "Missing ARIA Labels": 4,
    "Keyboard Navigation": 4,
    "Heading Structure": 2
  },
  "issues": [...]
}
```

### POST /api/export

Export results as a JSON file.

**Request:** Send the results object from `/api/test`

**Response:** JSON file download

## 🔒 Security & Best Practices

- **Input Validation**: All URLs are validated before processing
- **Request Timeouts**: 10-second timeout prevents hanging requests
- **Size Limits**: 16MB maximum request size
- **Error Handling**: Comprehensive error handling for network issues
- **No Secrets**: No hardcoded credentials or sensitive data

## ⚠️ Limitations

- **Automated Testing Only**: This tool performs automated checks but cannot catch all accessibility issues. Manual testing with screen readers and keyboard navigation is still recommended.
- **Color Contrast**: The tool identifies styled elements but cannot calculate exact contrast ratios. Use browser DevTools or dedicated contrast checkers for precise measurements.
- **Dynamic Content**: JavaScript-generated content may not be fully analyzed as the tool only examines the initial HTML response.
- **Authentication**: Cannot test pages that require login or authentication.

## 🤝 Contributing

Contributions are welcome! Some ideas for improvement:
- Add support for testing local HTML files
- Implement actual contrast ratio calculations
- Add support for PDF accessibility checking
- Include more WCAG 2.1 Level AA and AAA criteria
- Add browser extension version

## 📚 Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Web Accessibility Initiative (WAI)](https://www.w3.org/WAI/)
- [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11Y Project](https://www.a11yproject.com/)

## 📄 License

This project is provided as-is for educational and development purposes.

## 🐛 Troubleshooting

### Issue: "Connection error" when testing a URL
- **Solution**: Ensure the website is accessible and not blocking automated requests. Some sites may block requests from automated tools.

### Issue: Application won't start
- **Solution**: Make sure all dependencies are installed (`pip install -r requirements.txt`) and you're using Python 3.8+.

### Issue: "Invalid URL format" error
- **Solution**: Make sure to include the protocol (http:// or https://) in the URL.

### Issue: No issues found but the site has problems
- **Solution**: This tool performs automated checks only. Manual testing is always recommended for comprehensive accessibility audits.

## 📞 Support

For issues, questions, or suggestions, please create an issue in the repository or refer to the WCAG 2.1 documentation for accessibility guidelines.

---

Built with ❤️ to make the web more accessible for everyone.
