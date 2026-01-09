# Accessibility Testing Application

<div align="center">
  
  ![Accessibility Testing](https://img.shields.io/badge/WCAG-2.1-blue)
  ![License](https://img.shields.io/badge/license-ISC-green)
  ![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen)
  ![React](https://img.shields.io/badge/react-18.2.0-blue)
  
  A comprehensive web-based accessibility testing tool that helps identify WCAG 2.1 compliance issues in your web applications.
  
</div>

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## 🌟 Overview

The Accessibility Testing Application is a user-friendly tool designed to help developers, designers, and content creators ensure their web applications meet WCAG 2.1 accessibility standards. Built with React and Node.js, it provides automated accessibility testing using the industry-standard axe-core engine.

### Why Accessibility Matters

- **Inclusive Design**: Make your content accessible to everyone, including people with disabilities
- **Legal Compliance**: Meet ADA, Section 508, and other accessibility requirements
- **Better UX**: Accessible sites provide better experiences for all users
- **SEO Benefits**: Many accessibility improvements also enhance search engine optimization

## ✨ Features

### Core Functionality

- ✅ **URL Testing**: Test any publicly accessible website for accessibility issues
- ✅ **HTML Upload**: Upload and test HTML files directly
- ✅ **HTML Content Testing**: Paste HTML code for immediate analysis
- ✅ **WCAG 2.1 Compliance**: Test against WCAG 2.0/2.1 standards (Level A, AA, AAA)
- ✅ **Detailed Results**: View violations with severity levels (critical, serious, moderate, minor)
- ✅ **Remediation Guidance**: Get actionable steps to fix each accessibility issue
- ✅ **Export Reports**: Generate professional PDF and HTML reports
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices

### Test Results Include

- **Violations**: Accessibility issues that must be fixed
- **Needs Review**: Items requiring manual verification
- **Passed Tests**: Successful accessibility checks
- **Detailed Information**: 
  - Issue descriptions and impact levels
  - Affected HTML elements
  - WCAG criteria references
  - Step-by-step remediation guides
  - Links to detailed documentation

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Icons** - Icon components
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **axe-core** - Accessibility testing engine
- **Puppeteer** - Headless browser automation
- **Cheerio** - HTML parsing
- **Helmet** - Security middleware
- **Express Rate Limit** - API rate limiting

## 📦 Prerequisites

Before installation, ensure you have the following installed:

- **Node.js**: version 16.0.0 or higher
- **npm**: version 7.0.0 or higher (comes with Node.js)
- **Git**: for cloning the repository

You can verify your installations:

```bash
node --version
npm --version
git --version
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Burdjoan333/AccessibilityPublic.git
cd AccessibilityPublic
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cd ../server
cp .env.example .env
```

Edit `.env` with your settings:

```env
PORT=5000
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### 5. Start the Application

#### Option A: Run Both Services Separately

**Terminal 1 - Start the backend:**
```bash
cd server
npm start
```

**Terminal 2 - Start the frontend:**
```bash
cd client
npm start
```

#### Option B: Development Mode with Auto-Reload

**Terminal 1 - Backend with nodemon:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend with hot reload:**
```bash
cd client
npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📖 Usage

### Testing a Website URL

1. Select the **"Test URL"** option
2. Enter the complete website URL (e.g., `https://example.com`)
3. Choose your WCAG standard and level (default: WCAG 2.0/2.1 Level AA)
4. Click **"Run Accessibility Test"**
5. Wait for the test to complete (typically 10-30 seconds)
6. Review the results

### Testing HTML Content

#### Option 1: Upload HTML File

1. Select the **"Test HTML"** option
2. Click **"Upload HTML File"**
3. Choose an HTML file from your computer (max 5MB)
4. Select WCAG settings
5. Click **"Run Accessibility Test"**

#### Option 2: Paste HTML Code

1. Select the **"Test HTML"** option
2. Paste your HTML code in the text area
3. Select WCAG settings
4. Click **"Run Accessibility Test"**

### Understanding Test Results

#### Severity Levels

- **Critical** 🔴: Severe accessibility barriers that must be fixed immediately
- **Serious** 🟠: Significant issues that should be addressed soon
- **Moderate** 🟡: Issues that impact accessibility but may have workarounds
- **Minor** 🔵: Low-impact issues that should be fixed when possible

#### Result Sections

1. **Summary Cards**: Quick overview of total violations, reviews needed, and passed tests
2. **Violations by Severity**: Visual breakdown of issue severity
3. **Violations Tab**: Detailed list of all accessibility violations with:
   - Issue description and impact
   - WCAG criteria references
   - Step-by-step remediation instructions
   - Affected HTML elements
4. **Needs Review Tab**: Items requiring manual verification
5. **Passed Tab**: Successfully passed accessibility checks

### Exporting Reports

Click the export buttons to generate reports:

- **Export PDF**: Professional PDF report with all findings
- **Export HTML**: Interactive HTML report that can be shared with teams

Reports include:
- Test metadata (date, URL, WCAG level)
- Summary statistics
- Detailed violation information
- Remediation recommendations
- Passed tests

## 🔌 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Test URL

**POST** `/test/url`

Test accessibility of a website URL.

**Request Body:**
```json
{
  "url": "https://example.com",
  "wcagLevel": "AA",
  "standard": "WCAG2AA"
}
```

**Response:**
```json
{
  "summary": {
    "pageTitle": "Example Domain",
    "pageUrl": "https://example.com",
    "testType": "url",
    "timestamp": "2024-01-09T21:30:00.000Z",
    "wcagLevel": "AA",
    "standard": "WCAG2AA",
    "totalViolations": 5,
    "totalIncomplete": 2,
    "totalPasses": 48,
    "violationsBySeverity": {
      "critical": 1,
      "serious": 2,
      "moderate": 1,
      "minor": 1
    }
  },
  "violations": [...],
  "incomplete": [...],
  "passes": [...]
}
```

#### 2. Test HTML Content

**POST** `/test/html`

Test HTML content or file.

**Request Body (JSON):**
```json
{
  "htmlContent": "<html>...</html>",
  "wcagLevel": "AA",
  "standard": "WCAG2AA"
}
```

**Request Body (Form Data):**
```
htmlFile: [File]
wcagLevel: AA
standard: WCAG2AA
```

**Response:** Same as Test URL endpoint

#### 3. Get Standards

**GET** `/test/standards`

Get available WCAG standards and levels.

**Response:**
```json
{
  "standards": [
    { "value": "WCAG2A", "label": "WCAG 2.0/2.1 Level A" },
    { "value": "WCAG2AA", "label": "WCAG 2.0/2.1 Level AA" },
    { "value": "WCAG2AAA", "label": "WCAG 2.0/2.1 Level AAA" },
    { "value": "WCAG21AA", "label": "WCAG 2.1 Level AA" }
  ],
  "levels": [
    { "value": "A", "label": "Level A (Minimum)" },
    { "value": "AA", "label": "Level AA (Recommended)" },
    { "value": "AAA", "label": "Level AAA (Enhanced)" }
  ]
}
```

#### 4. Generate PDF Report

**POST** `/report/pdf`

Generate PDF report from test results.

**Request Body:**
```json
{
  "results": { /* test results object */ }
}
```

**Response:** Binary PDF file

#### 5. Generate HTML Report

**POST** `/report/html`

Generate HTML report from test results.

**Request Body:**
```json
{
  "results": { /* test results object */ }
}
```

**Response:** HTML file

#### 6. Health Check

**GET** `/health`

Check server health status.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-09T21:30:00.000Z"
}
```

### Error Responses

All endpoints return errors in the following format:

```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

### Rate Limiting

API endpoints are rate-limited to:
- **100 requests per 15 minutes** per IP address

When rate limit is exceeded:
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

## 📁 Project Structure

```
AccessibilityPublic/
├── client/                      # React frontend
│   ├── public/
│   │   └── index.html          # HTML template
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── Header.js       # App header
│   │   │   ├── Header.css
│   │   │   ├── Footer.js       # App footer
│   │   │   ├── Footer.css
│   │   │   ├── TestForm.js     # Test input form
│   │   │   ├── TestForm.css
│   │   │   ├── Results.js      # Results display
│   │   │   └── Results.css
│   │   ├── services/
│   │   │   └── api.js          # API service layer
│   │   ├── App.js              # Main app component
│   │   ├── App.css
│   │   ├── index.js            # Entry point
│   │   └── index.css
│   └── package.json
│
├── server/                      # Node.js backend
│   ├── routes/
│   │   ├── test.js             # Test endpoints
│   │   └── report.js           # Report generation endpoints
│   ├── services/
│   │   ├── testService.js      # Accessibility testing logic
│   │   └── reportService.js    # Report generation logic
│   ├── server.js               # Express server setup
│   ├── .env.example            # Environment variables template
│   └── package.json
│
├── .gitignore
└── README.md                    # This file
```

## 🧪 Testing

### Running Tests

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

### Manual Testing Checklist

- [ ] Test with a public website URL
- [ ] Test with HTML file upload
- [ ] Test with pasted HTML content
- [ ] Try different WCAG standards and levels
- [ ] Export PDF report
- [ ] Export HTML report
- [ ] Test on mobile device
- [ ] Test keyboard navigation
- [ ] Test with screen reader

### Example Test URLs

Try these URLs to see the tool in action:

```
https://www.w3.org/WAI/demos/bad/        # Intentionally inaccessible page
https://www.w3.org/                      # Well-accessible page
https://example.com                       # Simple page
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. Create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Node version)

### Suggesting Features

1. Open an issue with the `enhancement` label
2. Describe the feature and its benefits
3. Provide use cases and examples

### Submitting Pull Requests

1. **Fork the repository**

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation as needed

4. **Test your changes**
   ```bash
   npm test
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: brief description of changes"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Describe what changes you made
   - Reference any related issues
   - Wait for review

### Code Style Guidelines

- Use meaningful variable and function names
- Follow ESLint rules (if configured)
- Write clear comments for complex logic
- Keep functions small and focused
- Use async/await for asynchronous code
- Handle errors appropriately

### Development Workflow

1. Pick an issue to work on
2. Discuss your approach in the issue comments
3. Create a feature branch
4. Make incremental commits
5. Test thoroughly
6. Submit PR for review

## 🔧 Troubleshooting

### Common Issues

#### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Find and kill the process using the port
# On Mac/Linux:
lsof -ti:5000 | xargs kill -9

# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use a different port
# In server/.env:
PORT=5001
```

#### Puppeteer Installation Issues

**Problem:** Puppeteer fails to install or launch

**Solution:**
```bash
# Install system dependencies (Linux)
sudo apt-get update
sudo apt-get install -y \
  gconf-service libasound2 libatk1.0-0 libcups2 \
  libdbus-1-3 libgconf-2-4 libgtk-3-0 libnspr4 \
  libnss3 libx11-xcb1 libxcomposite1 libxcursor1 \
  libxdamage1 libxi6 libxrandr2 libxss1 libxtst6 \
  fonts-liberation libappindicator1 xdg-utils

# For Mac with M1/M2:
arch -x86_64 npm install puppeteer
```

#### CORS Errors

**Problem:** CORS policy blocking requests

**Solution:**
- Ensure `CLIENT_URL` in server `.env` matches your frontend URL
- Check that both servers are running
- Clear browser cache

#### Memory Issues

**Problem:** "JavaScript heap out of memory"

**Solution:**
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" npm start
```

#### Test Timeouts

**Problem:** Tests timing out on large websites

**Solution:**
- Large websites may take longer to test
- The default timeout is 60 seconds
- This is normal for complex pages
- Wait patiently or test specific pages instead of entire sites

### Getting Help

If you encounter issues not covered here:

1. Check the [GitHub Issues](https://github.com/Burdjoan333/AccessibilityPublic/issues)
2. Search for similar problems
3. Create a new issue with:
   - Detailed description
   - Error messages
   - Steps to reproduce
   - Environment information

## 📚 Additional Resources

### Accessibility Guidelines

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [axe-core Documentation](https://github.com/dequelabs/axe-core)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM Resources](https://webaim.org/resources/)

### Learning Resources

- [W3C WAI Tutorials](https://www.w3.org/WAI/tutorials/)
- [A11Y Project](https://www.a11yproject.com/)
- [Inclusive Components](https://inclusive-components.design/)

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- **axe-core** - The accessibility testing engine that powers this application
- **Deque Systems** - For their commitment to web accessibility
- **W3C WAI** - For establishing accessibility standards
- All contributors who help improve web accessibility

---

<div align="center">
  
  **Made with ❤️ for a more accessible web**
  
  [Report Bug](https://github.com/Burdjoan333/AccessibilityPublic/issues) · [Request Feature](https://github.com/Burdjoan333/AccessibilityPublic/issues)
  
</div>
