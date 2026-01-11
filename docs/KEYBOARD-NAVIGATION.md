# Keyboard Navigation Testing Guide

## Overview

Keyboard navigation accessibility ensures that all functionality is available via keyboard alone, without requiring a mouse. This is critical for users with motor disabilities, blind users, and power users who prefer keyboard navigation.

## WCAG Success Criteria

This guide addresses the following WCAG 2.1 Level A and AA criteria:

- **2.1.1 Keyboard (Level A)**: All functionality available via mouse must also be available via keyboard
- **2.1.2 No Keyboard Trap (Level A)**: Keyboard focus must not get trapped in any component
- **2.1.4 Character Key Shortcuts (Level A)**: If shortcuts exist, they can be turned off or remapped
- **2.4.3 Focus Order (Level A)**: Keyboard focus order must be logical and intuitive
- **2.4.7 Focus Visible (Level AA)**: Keyboard focus indicator must be visible
- **3.2.1 On Focus (Level A)**: Focus alone should not trigger context changes

## What to Test

### 1. Tab Navigation

**Test**: Can you reach all interactive elements using only the Tab key?

**How to Test**:
1. Use only Tab (forward) and Shift+Tab (backward)
2. Navigate through entire page
3. Verify all interactive elements receive focus

**Expected Behavior**:
- All links, buttons, form inputs, and interactive widgets are reachable
- Tab order follows logical reading order (usually left-to-right, top-to-bottom)
- No interactive elements are skipped

**Common Issues**:
- Using `<div>` or `<span>` with click handlers instead of semantic elements
- Positive `tabindex` values disrupting natural tab order
- Interactive elements with `tabindex="-1"` (removes from tab order)
- Hidden elements still in tab order

**Code Example - Bad**:
```html
<!-- Don't do this -->
<div onclick="handleClick()">Click me</div>
```

**Code Example - Good**:
```html
<!-- Do this -->
<button onclick="handleClick()">Click me</button>
```

### 2. Focus Indicators

**Test**: Can you see which element has keyboard focus?

**How to Test**:
1. Tab through the page
2. Observe visual indication of focus
3. Ensure contrast meets WCAG standards

**Expected Behavior**:
- Clear visual indicator on focused element
- Indicator is visible against all backgrounds
- Meets 3:1 contrast ratio requirement (WCAG 2.4.11 - Level AA in WCAG 2.2)

**Common Issues**:
- `outline: none` or `outline: 0` in CSS
- Focus indicator too subtle or low contrast
- Custom focus styles that don't work on all elements

**Code Example - Bad**:
```css
/* Don't do this */
*:focus {
  outline: none;
}
```

**Code Example - Good**:
```css
/* Do this */
*:focus {
  outline: 3px solid #4A90E2;
  outline-offset: 2px;
}
```

### 3. Keyboard Traps

**Test**: Can you escape from all interactive components?

**How to Test**:
1. Tab into modals, dropdowns, custom widgets
2. Try to tab out or press Escape
3. Verify you're not stuck

**Expected Behavior**:
- Focus can always move away from any element
- Modals can be closed with Escape key
- Custom widgets allow escape via keyboard

**Common Issues**:
- Modals that trap focus without Escape key handler
- Custom widgets preventing Tab navigation
- `onkeydown="return false"` preventing all keyboard input

**Code Example - Bad**:
```javascript
// Don't do this
input.onkeydown = function(e) {
  return false; // Traps keyboard!
};
```

**Code Example - Good**:
```javascript
// Do this - implement proper focus trap for modals
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  });
}
```

### 4. Skip Links

**Test**: Is there a skip link to bypass repetitive navigation?

**How to Test**:
1. Tab to the very first interactive element
2. Look for "Skip to main content" or similar link
3. Activate it and verify focus moves to main content

**Expected Behavior**:
- Skip link is first focusable element
- Clearly labeled (e.g., "Skip to main content")
- When activated, moves focus to main content area
- Can be visible on focus or always visible

**Common Issues**:
- No skip link present
- Skip link that doesn't actually work
- Skip link hidden with `display: none` or `visibility: hidden`

**Code Example**:
```html
<a href="#main-content" class="skip-link">Skip to main content</a>

<nav>
  <!-- Navigation content -->
</nav>

<main id="main-content" tabindex="-1">
  <!-- Main content -->
</main>

<style>
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #000;
  color: #fff;
  padding: 8px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
</style>
```

### 5. Custom Widget Keyboard Support

**Test**: Do custom widgets support appropriate keyboard interactions?

**Common Widget Patterns**:

#### Modal Dialog
- **Open**: Button activation
- **Close**: Escape key
- **Navigate**: Tab/Shift+Tab (focus trapped within modal)

#### Dropdown Menu
- **Open**: Enter or Space on button
- **Navigate**: Arrow keys
- **Select**: Enter
- **Close**: Escape

#### Tab Panel
- **Navigate Tabs**: Arrow keys (Left/Right or Up/Down)
- **Move to Panel**: Tab key
- **Select Tab**: Arrow key navigation + automatic activation, or Space/Enter

#### Accordion
- **Expand/Collapse**: Enter or Space
- **Navigate**: Tab between headers
- **Optional**: Arrow keys for header navigation

**Resources**:
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)

### 6. Form Navigation

**Test**: Can you navigate and complete forms efficiently?

**How to Test**:
1. Tab through form fields
2. Try keyboard shortcuts (Enter to submit, Space for checkboxes)
3. Verify labels are properly associated

**Expected Behavior**:
- Logical tab order through fields
- Labels properly associated with inputs (clicking label focuses input)
- Radio buttons navigable with arrow keys
- Checkboxes toggle with Space
- Enter key submits form (when appropriate)
- Validation errors announced and focusable

**Common Issues**:
- Inputs without proper labels
- Custom controls that don't respond to Space/Enter
- Poor tab order in complex forms
- Submit happens before user is ready

## Testing with Screen Readers

While this guide focuses on keyboard navigation, remember that screen reader users rely heavily on keyboard access. Test with screen readers like:

- **NVDA** (Windows, free)
- **JAWS** (Windows, commercial)
- **VoiceOver** (macOS/iOS, built-in)
- **TalkBack** (Android, built-in)

## Testing with Accessibility Testing Tool

### Basic Test
```javascript
const { AccessibilityScanner } = require('accessibility-testing-tool');

async function testKeyboardNav() {
  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });

  const results = await scanner.scanFile('test-cases/keyboard-navigation/bad-example.html');
  
  // Check for keyboard-related violations
  const keyboardIssues = results.violations.filter(v => 
    v.tags.includes('keyboard') || 
    v.tags.includes('focus-order') ||
    v.id === 'focus-order-semantics'
  );
  
  console.log(`Found ${keyboardIssues.length} keyboard accessibility issues`);
  keyboardIssues.forEach(issue => {
    console.log(`- ${issue.description}`);
  });
}

testKeyboardNav();
```

## Manual Testing Checklist

- [ ] All interactive elements reachable via Tab
- [ ] Focus indicators visible on all elements
- [ ] Tab order is logical and intuitive
- [ ] No keyboard traps
- [ ] Skip links present and functional
- [ ] Modals can be closed with Escape
- [ ] Custom widgets have appropriate keyboard support
- [ ] Form navigation is intuitive
- [ ] No positive tabindex values used
- [ ] Focus is managed when content changes dynamically

## Common Automated Test Results

When running automated tests on keyboard navigation issues, you may see:

### Violations Detected

**`button-name`**: Button elements must have discernible text
- Affects keyboard users who navigate by button
- Fix: Add text content or `aria-label`

**`link-name`**: Links must have discernible text
- Affects keyboard users navigating by links
- Fix: Add text content or `aria-label`

**`tabindex`**: Elements should not have tabindex greater than zero
- Disrupts natural tab order
- Fix: Remove positive tabindex values, use DOM order

**`focus-order-semantics`**: Elements in the focus order need a role
- Interactive elements should be semantic HTML
- Fix: Use `<button>`, `<a>`, etc. instead of `<div>`

## Best Practices

1. **Use Semantic HTML**: `<button>`, `<a>`, `<input>` have built-in keyboard support
2. **Never Use Positive tabindex**: Let DOM order determine tab order
3. **Always Show Focus**: Never remove outline without replacement
4. **Test with Keyboard Only**: Disconnect your mouse and navigate
5. **Follow ARIA Patterns**: Use established patterns for custom widgets
6. **Manage Focus**: When content changes, move focus appropriately
7. **Provide Skip Links**: Help users bypass repetitive content
8. **Handle Escape Key**: Allow users to cancel/close with Escape

## Resources

- [WebAIM: Keyboard Accessibility](https://webaim.org/techniques/keyboard/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Focus Management](https://developers.google.com/web/fundamentals/accessibility/focus)

## Related Test Cases

- [test-cases/keyboard-navigation/good-example.html](../test-cases/keyboard-navigation/good-example.html) - Examples of accessible keyboard navigation
- [test-cases/keyboard-navigation/bad-example.html](../test-cases/keyboard-navigation/bad-example.html) - Common keyboard accessibility mistakes
