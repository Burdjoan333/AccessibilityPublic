# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-09

### Added
- Initial release of Accessibility Testing Application
- URL testing functionality for publicly accessible websites
- HTML file upload and testing capability
- HTML content paste and testing feature
- WCAG 2.0/2.1 compliance testing with axe-core
- Support for WCAG levels A, AA, and AAA
- Detailed test results with severity levels (critical, serious, moderate, minor)
- Comprehensive remediation guidance for each accessibility issue
- PDF report generation with Puppeteer
- HTML report generation for easy sharing
- Responsive React-based user interface
- RESTful API with Express backend
- Rate limiting for API endpoints
- Security headers with Helmet
- CORS support for cross-origin requests
- File upload with size validation (5MB limit)
- Error handling and validation
- Comprehensive documentation in README.md
- Contributing guidelines in CONTRIBUTING.md
- Quick setup scripts for Linux/Mac and Windows
- Sample HTML file for testing purposes

### Features
- **Frontend (React)**
  - Clean, accessible user interface
  - Test type selection (URL or HTML)
  - WCAG standard and level configuration
  - Real-time loading states
  - Tabbed results display (Violations, Needs Review, Passed)
  - Expandable issue details
  - Export functionality (PDF and HTML)
  - Responsive design for mobile and desktop
  - Skip link for keyboard navigation
  - Focus visible styles for accessibility

- **Backend (Node.js/Express)**
  - `/api/test/url` - Test website URLs
  - `/api/test/html` - Test HTML content or files
  - `/api/test/standards` - Get available WCAG standards
  - `/api/report/pdf` - Generate PDF reports
  - `/api/report/html` - Generate HTML reports
  - `/health` - Health check endpoint
  - Request validation and sanitization
  - Error handling middleware
  - Morgan logging for requests
  - Express rate limiting (100 requests per 15 minutes)

- **Testing Engine**
  - Powered by axe-core for accurate accessibility testing
  - Puppeteer for headless browser automation
  - Cheerio for HTML parsing
  - Support for WCAG 2.0, 2.1, and 2.2 guidelines
  - Violation categorization by impact
  - Element-level issue reporting
  - WCAG criteria mapping
  - Custom remediation suggestions for common issues

- **Reports**
  - Professional PDF reports with styling
  - Interactive HTML reports
  - Summary statistics
  - Severity breakdown visualization
  - Detailed violation descriptions
  - Code snippets of affected elements
  - Remediation recommendations
  - WCAG criteria references
  - Passed tests listing

### Documentation
- Comprehensive README with installation and usage instructions
- API documentation with request/response examples
- Contributing guidelines for developers
- Troubleshooting section for common issues
- Code style guidelines
- Project structure overview
- Learning resources for accessibility

### Developer Experience
- Setup scripts for quick installation
- Environment variable examples
- Clear project structure
- Modular code organization
- Service layer architecture
- Reusable React components
- CSS with BEM-like naming
- JSDoc-style code comments

### Security
- Helmet for security headers
- CORS configuration
- Rate limiting to prevent abuse
- Input validation and sanitization
- HTML escaping in reports
- File upload size limits
- No hardcoded secrets

## [Unreleased]

### Planned Features
- Batch testing of multiple URLs
- CSV export for test results
- Test history and saved reports
- User authentication and saved preferences
- Scheduled testing capabilities
- CI/CD integration guides
- Browser extension version
- Command-line interface (CLI) tool
- Integration with popular CMS platforms
- Webhook notifications for test completion
- Comparison between test runs
- Custom rule configuration
- Team collaboration features
- API key authentication for programmatic access

### Known Issues
- Large websites may take longer to test (30+ seconds)
- PDF generation requires sufficient system memory
- Some dynamically loaded content may not be fully tested
- Limited to publicly accessible URLs (no authentication support yet)

---

## Version History

- **v1.0.0** (2024-01-09) - Initial release

## Links

- [Homepage](https://github.com/Burdjoan333/AccessibilityPublic)
- [Issue Tracker](https://github.com/Burdjoan333/AccessibilityPublic/issues)
- [Pull Requests](https://github.com/Burdjoan333/AccessibilityPublic/pulls)
