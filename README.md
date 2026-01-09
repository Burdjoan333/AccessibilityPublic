# Web Accessibility Scanner

A comprehensive web application for testing web accessibility compliance against WCAG 2.1 standards. This tool helps developers, designers, and content creators ensure their websites are accessible to all users, including people with disabilities.

![Accessibility](https://img.shields.io/badge/WCAG-2.1-blue)
![Python](https://img.shields.io/badge/Python-3.9+-green)
![Flask](https://img.shields.io/badge/Flask-3.0-lightgrey)

## 🎯 Purpose

The Web Accessibility Scanner automates the detection of common accessibility issues in web content, helping you:
- Identify WCAG 2.1 Level A and AA compliance violations
- Generate detailed reports with actionable recommendations
- Improve website usability for people with disabilities
- Meet legal accessibility requirements (ADA, Section 508)

## ✨ Features

### Core Functionality
- **URL Scanning**: Test any publicly accessible website
- **File Upload**: Upload HTML files for testing before deployment
- **WCAG 2.1 Compliance**: Comprehensive checks against Level A and AA standards
- **Detailed Reports**: Get specific issues with clear descriptions and fixes
- **Compliance Scoring**: Receive an overall accessibility score
- **JSON Export**: Download reports for documentation and tracking

### Accessibility Checks
The scanner performs the following WCAG checks:

#### 1. Perceivable
- **1.1.1** - Non-text Content (alt text for images)
- **1.3.1** - Info and Relationships (proper HTML structure)
- **1.4.3** - Contrast (Minimum) (color contrast validation)

#### 2. Operable
- **2.4.2** - Page Titled (descriptive page titles)
- **2.4.4** - Link Purpose (descriptive link text)
- **2.4.6** - Headings and Labels (proper heading hierarchy)

#### 3. Understandable
- **3.1.1** - Language of Page (lang attribute)
- **3.3.2** - Labels or Instructions (form labels)

#### 4. Robust
- **4.1.2** - Name, Role, Value (semantic HTML)

## 🛠 Technology Stack

- **Backend Framework**: Python 3.9+ with Flask 3.0
- **HTML Parsing**: BeautifulSoup4, lxml
- **HTTP Requests**: requests library
- **Frontend**: HTML5, CSS3, Bootstrap 5.3
- **JavaScript**: Vanilla ES6+
- **Standards**: WCAG 2.1 Guidelines

## 📋 Prerequisites

- Python 3.9 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic
```

### 2. Create Virtual Environment (Recommended)

```bash
# On macOS/Linux
python3 -m venv venv
source venv/bin/activate

# On Windows
python -m venv venv
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

## 🎮 Usage

### Running the Application

#### Development Mode

```bash
python run.py
```

The application will start on `http://localhost:5000`

#### Production Mode

```bash
export FLASK_ENV=production
python run.py
```

Or with custom port:

```bash
export PORT=8080
python run.py
```

### Using the Scanner

#### Option 1: Scan a URL

1. Navigate to the home page
2. Select the "Scan URL" tab
3. Enter the complete URL (including `http://` or `https://`)
4. Click "Scan Website"
5. Review the detailed results

#### Option 2: Upload HTML File

1. Navigate to the home page
2. Select the "Upload HTML File" tab
3. Choose an HTML file from your computer (max 16MB)
4. Click "Scan File"
5. Review the detailed results

### Understanding Results

#### Compliance Score
- **95-100 (Excellent)**: No critical issues, minimal problems
- **80-94 (Good)**: No critical issues, some moderate issues
- **60-79 (Fair)**: Issues requiring attention
- **Below 60 (Poor)**: Significant issues needing immediate fixes

#### Issue Severity Levels
- **Critical**: Must be fixed - blocks accessibility
- **Moderate**: Should be fixed - impacts usability
- **Minor**: Nice to fix - improves overall accessibility

#### WCAG Levels
- **Level A**: Minimum conformance (must satisfy)
- **Level AA**: Recommended level (addresses major barriers)
- **Level AAA**: Highest level (additional enhancements)

## 📁 Project Structure

```
AccessibilityPublic/
├── app/
│   ├── __init__.py           # Application factory
│   ├── main.py               # Flask routes and views
│   ├── scanner.py            # Accessibility scanner logic
│   ├── wcag_rules.py         # WCAG validation rules
│   ├── report_generator.py  # Report generation
│   ├── templates/            # HTML templates
│   │   ├── base.html
│   │   ├── index.html
│   │   ├── about.html
│   │   └── help.html
│   └── static/               # Static assets
│       ├── css/
│       │   └── style.css
│       └── js/
│           └── main.js
├── tests/                    # Unit tests
│   ├── __init__.py
│   ├── test_scanner.py
│   └── test_wcag_rules.py
├── uploads/                  # Temporary upload directory
├── config.py                 # Configuration settings
├── requirements.txt          # Python dependencies
├── run.py                    # Application entry point
└── README.md                 # This file
```

## 🧪 Running Tests

Execute the test suite:

```bash
# Run all tests
python -m unittest discover tests

# Run specific test file
python -m unittest tests.test_wcag_rules

# Run with verbose output
python -m unittest discover tests -v
```

## 🔧 Configuration

Edit `config.py` to customize application settings:

```python
class Config:
    SECRET_KEY = 'your-secret-key'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    UPLOAD_FOLDER = 'uploads'
```

Environment variables:
- `FLASK_ENV`: Set to `development`, `production`, or `testing`
- `PORT`: Application port (default: 5000)
- `SECRET_KEY`: Flask secret key for sessions

## 📊 API Endpoints

### Scan URL
```
POST /scan/url
Content-Type: application/json

{
  "url": "https://example.com"
}
```

### Scan File
```
POST /scan/file
Content-Type: multipart/form-data

file: <HTML file>
```

### Response Format
```json
{
  "success": true,
  "url": "https://example.com",
  "statistics": {
    "total_issues": 10,
    "critical": 2,
    "moderate": 5,
    "minor": 3
  },
  "compliance": {
    "score": 75,
    "level": "Fair",
    "color": "warning"
  },
  "issues": [...],
  "recommendations": [...]
}
```

## 🎨 Customization

### Adding New WCAG Rules

Edit `app/wcag_rules.py` and add new check methods:

```python
@staticmethod
def check_new_rule(soup):
    """Description of the rule"""
    issues = []
    # Your validation logic
    return issues
```

Then add to `run_all_checks()` method.

### Styling

Modify `app/static/css/style.css` to customize the appearance.

## 🐛 Troubleshooting

### Common Issues

**Scan fails or times out**
- Ensure the URL is publicly accessible
- Check if the website blocks automated scanners
- Try uploading the HTML file instead

**File upload doesn't work**
- Verify file is valid HTML (.html or .htm)
- Check file size is under 16MB
- Ensure HTML is well-formed

**Too many issues reported**
- Start with critical issues first
- Group similar issues and fix together
- Some issues may be false positives - use judgment

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📚 Additional Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [W3C Web Accessibility Tutorials](https://www.w3.org/WAI/tutorials/)
- [WebAIM Resources](https://webaim.org/)
- [The A11Y Project](https://www.a11yproject.com/)
- [MDN Accessibility Guide](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## ⚠️ Limitations

- Automated testing catches ~30-40% of accessibility issues
- Manual testing with assistive technologies is still necessary
- Some checks (like detailed color contrast) require manual verification
- Dynamic content loaded via JavaScript may not be fully tested
- User testing with people who have disabilities is invaluable

## 📄 License

This project is open source and available for educational and commercial use.

## 👥 Authors

**Burdjoan333**

## 🙏 Acknowledgments

- W3C Web Accessibility Initiative for WCAG guidelines
- The accessibility community for best practices
- Open source contributors and testers

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Review the Help page in the application
- Check existing documentation

---

**Making the web accessible for everyone!** 🌐♿
