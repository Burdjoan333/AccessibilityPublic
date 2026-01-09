# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
pip3 install -r requirements.txt
```

If you don't have pip, see [INSTALL.md](INSTALL.md) for setup instructions.

### Step 2: Run the Application

```bash
python3 run.py
```

The server will start on http://localhost:5000

### Step 3: Test Your First Scan

#### Option A: Scan a URL
1. Open http://localhost:5000
2. Enter a website URL (e.g., https://example.com)
3. Click "Scan Website"
4. Review the results!

#### Option B: Upload an HTML File
1. Open http://localhost:5000
2. Switch to "Upload HTML File" tab
3. Choose a file (try `examples/sample_page_with_issues.html`)
4. Click "Scan File"
5. Review the results!

---

## 📚 Learn More

- [README.md](README.md) - Full documentation
- [INSTALL.md](INSTALL.md) - Installation troubleshooting
- [VERIFICATION.md](VERIFICATION.md) - Project verification details

---

## 🧪 Run Tests

```bash
python3 -m unittest discover tests -v
```

---

## 🎯 What Gets Checked?

The scanner checks for:
- ✅ Missing alt text on images
- ✅ Form inputs without labels
- ✅ Improper heading hierarchy
- ✅ Non-descriptive link text
- ✅ Missing page language
- ✅ Missing or empty page titles
- ✅ Buttons without accessible names
- ✅ Tables without proper structure
- ✅ Color contrast issues

All based on **WCAG 2.1 Level A & AA** standards!

---

## 💡 Pro Tips

1. **Start with Critical Issues**: Focus on fixing critical issues first
2. **Use Examples**: Test with the provided example files
3. **Download Reports**: Export results as JSON for documentation
4. **Manual Testing**: Automated tools catch ~30-40% of issues - always do manual testing too
5. **Learn WCAG**: Check the links in scan results to understand each issue

---

## 🆘 Need Help?

- Visit the **Help** page in the application
- Check [README.md](README.md) for detailed documentation
- Review [INSTALL.md](INSTALL.md) for installation issues

---

**Happy Testing! Making the web accessible for everyone! 🌐♿**
