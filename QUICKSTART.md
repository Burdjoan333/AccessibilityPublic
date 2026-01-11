# Quick Start Guide

Get started with the Accessibility Test Cases in 5 minutes!

## Prerequisites

Make sure you have the **Accessibilitytesting** repository set up:

```bash
# If not already done, clone the testing tool
cd /projects/sandbox
git clone https://github.com/Burdjoan333/Accessibilitytesting.git
cd Accessibilitytesting
npm install
```

## Step 1: Explore the Test Cases

```bash
cd /projects/sandbox/AccessibilityPublic

# View the repository structure
ls -la test-cases/

# Open a test case in your browser
# (or use a local web server)
```

### Available Test Cases:

1. **Keyboard Navigation** - `test-cases/keyboard-navigation/`
   - `good-example.html` - Shows proper keyboard accessibility
   - `bad-example.html` - Shows common keyboard issues

2. **Color Contrast** - `test-cases/color-contrast/`
   - `good-example.html` - Proper contrast ratios
   - `bad-example.html` - Poor contrast examples

3. **Images & Alt Text** - `test-cases/images-alt-text/`
   - `good-example.html` - Proper alt text usage
   - `bad-example.html` - Alt text mistakes

4. **Forms & Labels** - `test-cases/forms-labels/`
   - `good-example.html` - Accessible forms
   - `bad-example.html` - Form accessibility issues

## Step 2: Run Your First Test

Test a single file to see violations:

```bash
# Test the bad keyboard navigation example
node ../Accessibilitytesting/bin/cli.js scan test-cases/keyboard-navigation/bad-example.html

# You should see multiple violations reported!
```

## Step 3: Compare Good vs. Bad

See the difference between accessible and inaccessible code:

```bash
# Run the basic testing examples
node examples/basic-testing.js
```

This will:
- Test good examples (expect 0-2 violations)
- Test bad examples (expect many violations)
- Show you the comparison

## Step 4: Run the Full Test Suite

Run all tests at once:

```bash
# This will test ALL test cases and generate a report
node examples/automated-suite.js
```

Expected output:
```
🚀 Starting Automated Accessibility Test Suite

🔍 Finding test cases...
   Found 8 test files

📂 Categories found:
   - keyboard-navigation: 2 files
   - color-contrast: 2 files
   - images-alt-text: 2 files
   - forms-labels: 2 files

🧪 Testing category: KEYBOARD-NAVIGATION
...

📊 COMPREHENSIVE ACCESSIBILITY TEST REPORT
...
```

## Step 5: Read the Documentation

Learn about each accessibility feature:

```bash
# View documentation
cat docs/KEYBOARD-NAVIGATION.md
cat docs/COLOR-CONTRAST.md
cat docs/ALT-TEXT.md
cat docs/SCREEN-READER.md
cat docs/TESTING-GUIDE.md
```

Or open in your editor/browser:
- `docs/KEYBOARD-NAVIGATION.md` - Keyboard testing guide
- `docs/COLOR-CONTRAST.md` - Color contrast guide
- `docs/ALT-TEXT.md` - Alt text guide
- `docs/SCREEN-READER.md` - Screen reader guide
- `docs/TESTING-GUIDE.md` - Complete testing workflow

## Common Commands

### Test Specific Categories

```bash
# Keyboard navigation
node ../Accessibilitytesting/bin/cli.js scan test-cases/keyboard-navigation/bad-example.html

# Color contrast
node ../Accessibilitytesting/bin/cli.js scan test-cases/color-contrast/bad-example.html

# Alt text
node ../Accessibilitytesting/bin/cli.js scan test-cases/images-alt-text/bad-example.html

# Forms
node ../Accessibilitytesting/bin/cli.js scan test-cases/forms-labels/bad-example.html
```

### Generate Reports

```bash
# HTML report
node ../Accessibilitytesting/bin/cli.js scan test-cases/keyboard-navigation/bad-example.html \
  --format html --output report.html

# JSON report
node ../Accessibilitytesting/bin/cli.js scan test-cases/keyboard-navigation/bad-example.html \
  --format json --output report.json
```

### Test with Different WCAG Levels

```bash
# WCAG Level AA (default)
node ../Accessibilitytesting/bin/cli.js scan test-cases/color-contrast/good-example.html \
  --level AA --version 2.1

# WCAG Level AAA (stricter)
node ../Accessibilitytesting/bin/cli.js scan test-cases/color-contrast/good-example.html \
  --level AAA --version 2.1
```

## What to Expect

### Good Examples Should:
- ✅ Have 0-2 violations (mostly passes)
- ✅ Demonstrate best practices
- ✅ Include comments explaining why code is accessible

### Bad Examples Should:
- ❌ Have 10-30+ violations
- ❌ Show common mistakes
- ❌ Include comments explaining what's wrong

## Learning Path

Recommended order for beginners:

1. **Start Here**: Alt Text (`images-alt-text/`)
   - Easiest to understand
   - Clear good/bad examples
   - Read: `docs/ALT-TEXT.md`

2. **Then**: Color Contrast (`color-contrast/`)
   - Visual and objective
   - Easy to verify
   - Read: `docs/COLOR-CONTRAST.md`

3. **Next**: Forms (`forms-labels/`)
   - Very common
   - Important for usability
   - Read: `docs/FORMS-LABELS.md`

4. **Advanced**: Keyboard Navigation (`keyboard-navigation/`)
   - Requires manual testing
   - Interactive examples
   - Read: `docs/KEYBOARD-NAVIGATION.md`

## Manual Testing

Automated tests catch 30-40% of issues. Also test manually:

### Keyboard Testing
```
1. Disconnect your mouse
2. Press Tab to navigate
3. Check focus indicators are visible
4. Verify all functionality works
5. Make sure you don't get trapped
```

### Screen Reader Testing
```
1. Turn on NVDA (Windows) or VoiceOver (Mac)
2. Navigate the page with screen reader
3. Listen to what's announced
4. Verify alt text is meaningful
5. Check forms are understandable
```

## Need Help?

- **Overview**: `README.md`
- **Test Case Index**: `TEST-CASES-INDEX.md`
- **Full Testing Guide**: `docs/TESTING-GUIDE.md`
- **Project Summary**: `PROJECT-SUMMARY.md`

## Next Steps

1. ✅ Run the basic examples
2. ✅ Read the documentation for one category
3. ✅ Try manual keyboard testing
4. ✅ Compare good vs. bad examples
5. ✅ Apply learnings to your own projects

## Tips

💡 **Tip 1**: Open good and bad examples side-by-side to see differences

💡 **Tip 2**: Use browser DevTools to inspect focus styles and ARIA attributes

💡 **Tip 3**: Read inline comments in HTML files for explanations

💡 **Tip 4**: Start with automated testing, then do manual verification

💡 **Tip 5**: Test often during development, not just at the end

## Resources

- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM](https://webaim.org/)
- [The A11Y Project](https://www.a11yproject.com/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

---

**Ready to start?** Run: `node examples/basic-testing.js`
