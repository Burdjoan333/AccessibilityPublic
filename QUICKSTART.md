# Getting Started Checklist

Use this checklist to get the Web Accessibility Checker up and running.

## ✅ Prerequisites Check

- [ ] Python 3.8 or higher installed
  ```bash
  python3 --version
  ```

- [ ] pip is available
  ```bash
  pip --version
  # OR
  pip3 --version
  ```

- [ ] Internet access (for installing dependencies)

## ✅ Installation Steps

- [ ] Clone or navigate to the repository
  ```bash
  cd AccessibilityPublic
  ```

- [ ] Run the validation script
  ```bash
  ./start.sh
  ```

- [ ] If dependencies are missing, install them:

  **Option A: Virtual Environment (Recommended)**
  ```bash
  python3 -m venv venv
  source venv/bin/activate  # On Linux/Mac
  # OR
  venv\Scripts\activate     # On Windows
  pip install -r requirements.txt
  ```

  **Option B: System Packages**
  ```bash
  # Ubuntu/Debian
  sudo apt-get install python3-flask python3-requests python3-bs4
  
  # Fedora/RHEL/CentOS
  sudo dnf install python3-flask python3-requests python3-beautifulsoup4
  ```

- [ ] Start the application
  ```bash
  python3 app.py
  # OR if using virtual environment
  ./start.sh
  ```

- [ ] Open your browser to http://localhost:5000

## ✅ First Test

- [ ] Enter a test URL (e.g., https://example.com)
- [ ] Click "Test Accessibility"
- [ ] Review the results
- [ ] Try exporting the report as JSON

## ✅ Verify Features

Test each feature to ensure everything works:

- [ ] **Missing Alt Text Check**: Test a page with images
- [ ] **Color Contrast Check**: Test a page with colored text
- [ ] **ARIA Labels Check**: Test a page with forms and buttons
- [ ] **Keyboard Navigation Check**: Test a page with interactive elements
- [ ] **Heading Structure Check**: Test a page with headings
- [ ] **Export Functionality**: Download a JSON report

## ✅ Common URLs to Test

Try these to see the tool in action:

- [ ] https://example.com (simple, well-formed)
- [ ] Your own website
- [ ] https://www.w3.org/WAI/ (accessibility-focused)
- [ ] Sample file: `test_samples/sample_page_with_issues.html`

## ✅ Troubleshooting

If you encounter issues:

- [ ] Check README.md for usage instructions
- [ ] Check DEPLOYMENT.md for installation help
- [ ] Verify Python version (must be 3.8+)
- [ ] Ensure all dependencies are installed
- [ ] Check application logs for errors
- [ ] Verify URL includes protocol (http:// or https://)

## ✅ For Production Deployment

Additional steps for production use:

- [ ] Read DEPLOYMENT.md fully
- [ ] Set up virtual environment or Docker
- [ ] Configure environment variables (.env file)
- [ ] Use production WSGI server (Gunicorn)
- [ ] Set up reverse proxy (Nginx)
- [ ] Enable HTTPS
- [ ] Configure logging
- [ ] Set up monitoring
- [ ] Implement rate limiting

## 📚 Documentation Reference

- **README.md**: User guide and usage examples
- **DEPLOYMENT.md**: Production deployment instructions
- **PROJECT_OVERVIEW.md**: Technical details and architecture
- **.env.example**: Configuration template

## 🎯 Success Criteria

You'll know everything is working when:

✅ Application starts without errors
✅ Browser loads the interface at http://localhost:5000
✅ You can enter a URL and click "Test Accessibility"
✅ Results are displayed with issues categorized by severity
✅ You can export reports as JSON files

## 🆘 Getting Help

If you're stuck:

1. **Check the documentation**
   - README.md for basic usage
   - DEPLOYMENT.md for installation
   - PROJECT_OVERVIEW.md for technical details

2. **Verify your setup**
   ```bash
   ./start.sh  # Runs validation checks
   ```

3. **Check Python syntax**
   ```bash
   python3 -m py_compile app.py
   ```

4. **Review error messages**
   - Application errors appear in the terminal
   - Browser errors appear in the console (F12)

5. **Common solutions**
   - Restart the application
   - Clear browser cache
   - Check firewall settings
   - Verify port 5000 is available

## 🎉 You're Ready!

Once all items are checked, you're ready to start testing websites for accessibility issues!

---

**Quick Start Command**:
```bash
cd AccessibilityPublic && ./start.sh
```

Then open http://localhost:5000 in your browser.
