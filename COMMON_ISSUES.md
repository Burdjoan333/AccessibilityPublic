# Common Accessibility Issues and Fixes

Quick reference guide for the most common accessibility issues and their solutions.

## Images Without Alt Text

**Issue:** Images missing alt attributes
**WCAG:** 1.1.1 (Level A)

**Bad:**
```html
<img src="logo.png">
```

**Good:**
```html
<img src="logo.png" alt="Company Name">
<img src="decorative.png" alt="" role="presentation">
```

## Missing Form Labels

**Issue:** Form inputs without associated labels
**WCAG:** 1.3.1, 3.3.2 (Level A)

**Bad:**
```html
<input type="text" placeholder="Name">
```

**Good:**
```html
<label for="name">Name</label>
<input type="text" id="name" name="name">
```

## Poor Color Contrast

**Issue:** Text with insufficient contrast
**WCAG:** 1.4.3 (Level AA)

**Bad:** Light gray on white (#CCCCCC on #FFFFFF = 2.8:1)

**Good:** Dark gray on white (#666666 on #FFFFFF = 5.7:1)

**Fix:** Use contrast checker tools, aim for 4.5:1 minimum

## Non-Descriptive Link Text

**Issue:** Links that say "click here" or "read more"
**WCAG:** 2.4.4 (Level A)

**Bad:**
```html
<a href="/article">Click here</a> to read our privacy policy
```

**Good:**
```html
<a href="/article">Read our privacy policy</a>
```

## Missing Skip Link

**Issue:** No way to skip repetitive navigation
**WCAG:** 2.4.1 (Level A)

**Fix:**
```html
<a href="#main-content" class="skip-link">Skip to main content</a>
<nav><!-- navigation --></nav>
<main id="main-content"><!-- content --></main>
```

## Keyboard Trap

**Issue:** Focus gets stuck in a component
**WCAG:** 2.1.2 (Level A)

**Fix:** Ensure Tab and Shift+Tab always move focus, or provide clear escape method

## Missing Focus Indicators

**Issue:** No visible focus outline
**WCAG:** 2.4.7 (Level AA)

**Bad:**
```css
*:focus { outline: none; }
```

**Good:**
```css
*:focus { outline: 2px solid #0066CC; }
```

## Empty Buttons or Links

**Issue:** Button or link with no text
**WCAG:** 2.4.4, 4.1.2 (Level A)

**Bad:**
```html
<button><i class="icon-close"></i></button>
```

**Good:**
```html
<button aria-label="Close">
  <i class="icon-close" aria-hidden="true"></i>
</button>
```

## More issues documented in full guide...

See MANUAL_REVIEW_GUIDE.md for complete testing procedures.
