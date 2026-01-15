# Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                         │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              Web Interface (index.html)               │ │
│  │                                                       │ │
│  │  • URL Input Form                                    │ │
│  │  • Test Button                                       │ │
│  │  • Results Display                                   │ │
│  │  • Export Functionality                              │ │
│  └───────────────────────────────────────────────────────┘ │
│                           │                                 │
│                           │ HTTP/AJAX                       │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    FLASK WEB SERVER                         │
│                        (app.py)                             │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                   Route Handlers                      │ │
│  │                                                       │ │
│  │  GET  /          → Render index.html                │ │
│  │  POST /api/test  → Test URL                         │ │
│  │  POST /api/export → Export results                   │ │
│  └───────────────────────────────────────────────────────┘ │
│                           │                                 │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              AccessibilityChecker Class               │ │
│  │                                                       │ │
│  │  • check_alt_text()                                  │ │
│  │  • check_color_contrast()                            │ │
│  │  • check_aria_labels()                               │ │
│  │  • check_keyboard_navigation()                       │ │
│  │  • check_heading_structure()                         │ │
│  │  • get_results()                                     │ │
│  └───────────────────────────────────────────────────────┘ │
│                           │                                 │
│  ┌───────────────────────────────────────────────────────┐ │
│  │                  Helper Functions                     │ │
│  │                                                       │ │
│  │  • validate_url()                                    │ │
│  │  • fetch_url()                                       │ │
│  │  • error handlers                                    │ │
│  └───────────────────────────────────────────────────────┘ │
└───────────────────────────┼─────────────────────────────────┘
                            │
                            │ HTTP Request
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    TARGET WEBSITE                           │
│                   (URL to be tested)                        │
│                                                             │
│  Returns HTML content for analysis                          │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Test Request Flow

```
User enters URL → Frontend validation → AJAX POST to /api/test
                                              │
                                              ▼
                              Backend receives URL → validate_url()
                                              │
                                              ▼
                              fetch_url() → HTTP GET to target
                                              │
                                              ▼
                              HTML content → BeautifulSoup parsing
                                              │
                                              ▼
                              AccessibilityChecker initialized
                                              │
                                              ▼
                    ┌────────────────────────┴────────────────────────┐
                    │                                                 │
                    ▼                                                 ▼
          Run all accessibility checks               Collect issues with:
                    │                                   • Category
                    │                                   • Severity
                    │                                   • Description
                    │                                   • Recommendations
                    │                                   • WCAG reference
                    ▼
          Generate summary statistics
                    │
                    ▼
          Format results as JSON
                    │
                    ▼
          Return to frontend ← ─ ─ ─ ─ ─ ─ ┐
                    │
                    ▼
          Display results in UI
```

### 2. Export Flow

```
User clicks export → Frontend sends results to /api/export
                                       │
                                       ▼
                     Backend receives results object
                                       │
                                       ▼
                     Format as JSON with indentation
                                       │
                                       ▼
                     Create in-memory file (BytesIO)
                                       │
                                       ▼
                     Generate filename with timestamp
                                       │
                                       ▼
                     Send file to browser as download
```

## Component Details

### Frontend (templates/index.html)

**HTML Structure**
```
<!DOCTYPE html>
├── <head>
│   ├── Meta tags (charset, viewport)
│   ├── <title>
│   └── <style> (embedded CSS)
└── <body>
    ├── Header
    │   ├── Title
    │   └── Description
    ├── Content
    │   ├── Info Section (what's checked)
    │   ├── Test Section
    │   │   ├── URL Input
    │   │   └── Test Button
    │   ├── Error Message (hidden)
    │   ├── Loading Indicator (hidden)
    │   └── Results Section (hidden)
    │       ├── Summary Cards
    │       ├── Category Grid
    │       ├── Detailed Issues List
    │       └── Export Button
    ├── Footer
    └── <script> (embedded JavaScript)
```

**JavaScript Functions**
- `testWebsite()`: Main test function
- `showError()`: Display error messages
- `showLoading()`: Toggle loading state
- `showResults()`: Toggle results visibility
- `displayResults()`: Render test results
- `exportResults()`: Export to JSON
- `escapeHtml()`: Security function

**CSS Features**
- Responsive grid layout
- Gradient backgrounds
- Card-based design
- Color-coded severity badges
- Smooth transitions
- Mobile-friendly breakpoints

### Backend (app.py)

**Flask Routes**
```python
@app.route('/')              # GET  → Serve HTML interface
@app.route('/api/test')      # POST → Test URL for issues
@app.route('/api/export')    # POST → Export results as JSON
@app.errorhandler(413)       # Handle large requests
@app.errorhandler(500)       # Handle server errors
```

**AccessibilityChecker Class**
```python
class AccessibilityChecker:
    def __init__(url, html_content)
    
    # Check methods
    def check_alt_text()
    def check_color_contrast()
    def check_aria_labels()
    def check_keyboard_navigation()
    def check_heading_structure()
    
    # Orchestration
    def check_all()
    def get_results()
```

**Issue Object Structure**
```python
{
    'category': str,          # e.g., 'Missing Alt Text'
    'severity': str,          # 'High', 'Medium', or 'Low'
    'element': str,           # HTML element type
    'location': str,          # ID, class, or description
    'description': str,       # What's wrong
    'recommendation': str,    # How to fix it
    'wcag': str              # WCAG reference
}
```

**Results Object Structure**
```python
{
    'url': str,                      # Tested URL
    'timestamp': str,                # ISO format
    'summary': {
        'total_issues': int,
        'high': int,
        'medium': int,
        'low': int
    },
    'categories': {                  # Issue count by category
        'Missing Alt Text': int,
        'Color Contrast': int,
        ...
    },
    'issues': [                      # List of issue objects
        {...},
        {...}
    ]
}
```

## Technology Stack

### Backend Dependencies
```
Flask==3.0.0           → Web framework
requests==2.31.0       → HTTP client
beautifulsoup4==4.12.2 → HTML parser
Werkzeug==3.0.1        → WSGI utilities
```

### Frontend Stack
```
HTML5    → Semantic markup
CSS3     → Modern styling (Grid, Flexbox, Gradients)
ES6+ JS  → Fetch API, arrow functions, async/await
```

## Security Measures

```
Input Validation
    │
    ├─► URL format check (urlparse)
    ├─► Protocol verification (http/https)
    └─► Length limits
            │
            ▼
Request Safety
    │
    ├─► 10-second timeout
    ├─► 16MB size limit
    ├─► User-Agent header
    └─► Error handling
            │
            ▼
Output Security
    │
    ├─► HTML escaping in frontend
    ├─► JSON response format
    └─► No eval() or innerHTML
            │
            ▼
Server Security
    │
    ├─► No hardcoded secrets
    ├─► Environment-based config
    └─► Error message sanitization
```

## Performance Considerations

```
Frontend Optimization
    │
    ├─► Single page application (no reloads)
    ├─► Lazy loading (hide/show sections)
    ├─► Minimal dependencies (no jQuery, etc.)
    └─► Embedded CSS/JS (no external files)

Backend Optimization
    │
    ├─► Efficient parsing (BeautifulSoup)
    ├─► Single-pass checks where possible
    ├─► Memory-efficient exports (BytesIO)
    └─► Early termination on errors

Network Optimization
    │
    ├─► Request timeout (10s)
    ├─► Connection reuse (requests session)
    └─► Async frontend (AJAX)
```

## Error Handling

```
User Error
    │
    ├─► Empty URL → "Please enter a URL"
    ├─► Invalid format → "Invalid URL format"
    ├─► Network error → "Connection error"
    └─► HTTP error → "HTTP error: 404"
            │
            ▼
        Display in UI
            │
            └─► Auto-hide after 5 seconds

Server Error
    │
    ├─► Timeout → "Request timed out"
    ├─► Parse error → "Error analyzing page"
    ├─► 413 → "Request too large"
    └─► 500 → "Internal server error"
            │
            ▼
        Return JSON error
            │
            └─► Frontend displays message
```

## Deployment Architectures

### Development (Simple)
```
Developer Machine
    │
    └─► Flask Dev Server (port 5000)
            │
            └─► http://localhost:5000
```

### Production (Recommended)
```
Internet
    │
    ▼
Nginx (Reverse Proxy + HTTPS)
    │
    ├─► Static files (optional)
    │
    ▼
Gunicorn (WSGI Server)
    │
    ├─► Worker 1
    ├─► Worker 2
    ├─► Worker 3
    └─► Worker 4
            │
            ▼
        Flask App
```

### Docker (Containerized)
```
Docker Host
    │
    └─► Container: accessibility-checker
            │
            ├─► Python 3.11
            ├─► Dependencies (pip)
            └─► Flask App
                    │
                    └─► Port 5000 exposed
```

## File Organization

```
AccessibilityPublic/
│
├── Core Application
│   ├── app.py                 (Main Flask application)
│   └── requirements.txt       (Python dependencies)
│
├── Frontend
│   └── templates/
│       └── index.html         (Web interface)
│
├── Documentation
│   ├── README.md              (User guide)
│   ├── DEPLOYMENT.md          (Deployment guide)
│   ├── PROJECT_OVERVIEW.md    (Technical overview)
│   ├── QUICKSTART.md          (Getting started)
│   └── ARCHITECTURE.md        (This file)
│
├── Configuration
│   ├── .env.example           (Config template)
│   └── .gitignore            (Git ignore rules)
│
├── Testing
│   ├── test_checker.py        (Validation script)
│   └── test_samples/
│       └── sample_page_with_issues.html
│
└── Utilities
    └── start.sh               (Quick start script)
```

## API Specification

### Endpoint: POST /api/test

**Request**
```http
POST /api/test HTTP/1.1
Content-Type: application/json

{
  "url": "https://example.com"
}
```

**Response (Success)**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "url": "https://example.com",
  "timestamp": "2026-01-15T13:24:00.000000",
  "summary": {...},
  "categories": {...},
  "issues": [...]
}
```

**Response (Error)**
```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": "Invalid URL format. Please include protocol (http:// or https://)"
}
```

### Endpoint: POST /api/export

**Request**
```http
POST /api/export HTTP/1.1
Content-Type: application/json

{
  "url": "https://example.com",
  "timestamp": "...",
  "summary": {...},
  "issues": [...]
}
```

**Response**
```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Disposition: attachment; filename="accessibility_report_20260115_132400.json"

{...full results...}
```

---

**Last Updated**: 2026-01-15
**Version**: 1.0.0
