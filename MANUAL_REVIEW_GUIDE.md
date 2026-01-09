# Manual Accessibility Review Guide

While automated tools can catch many accessibility issues, manual testing is essential for a comprehensive accessibility review. This guide provides step-by-step procedures for manual accessibility testing.

## Table of Contents

- [Overview](#overview)
- [Testing Setup](#testing-setup)
- [Keyboard Navigation Testing](#keyboard-navigation-testing)
- [Screen Reader Testing](#screen-reader-testing)
- [Color and Contrast Testing](#color-and-contrast-testing)
- [Focus Management](#focus-management)
- [Form Accessibility](#form-accessibility)
- [Content Review](#content-review)
- [Responsive and Zoom Testing](#responsive-and-zoom-testing)
- [Testing Checklist](#testing-checklist)

---

## Overview

### Why Manual Testing?

Automated tools can only detect approximately 30-57% of accessibility issues. Manual testing is crucial for:

- Evaluating logical keyboard navigation order
- Verifying screen reader experience
- Testing real-world user interactions
- Assessing content quality and clarity
- Checking context-dependent issues

### Time Estimates

- **Quick Review**: 30-60 minutes per page
- **Comprehensive Review**: 2-4 hours per page
- **Full Site Audit**: 1-2 days for small sites, 1-2 weeks for large sites

---

## Testing Setup

### Required Tools

#### Screen Readers

**Windows:**
- **NVDA** (free, recommended): [Download NVDA](https://www.nvaccess.org/)
- **JAWS** (commercial): [Download JAWS](https://www.freedomscientific.com/products/software/jaws/)

**Mac:**
- **VoiceOver** (built-in): Press `Cmd + F5` to activate

**Mobile:**
- **iOS VoiceOver**: Settings > Accessibility > VoiceOver
- **Android TalkBack**: Settings > Accessibility > TalkBack

#### Browser Extensions

- **axe DevTools**: [Chrome](https://chrome.google.com/webstore) / [Firefox](https://addons.mozilla.org/)
- **WAVE**: [Chrome](https://chrome.google.com/webstore) / [Firefox](https://addons.mozilla.org/)
- **Colour Contrast Analyser**: [Download](https://www.tpgi.com/color-contrast-checker/)
- **HeadingsMap**: [Chrome](https://chrome.google.com/webstore) / [Firefox](https://addons.mozilla.org/)

#### Color and Contrast Tools

- **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Colour Contrast Analyser** (desktop app)
- **Color Oracle** (color blindness simulator)

#### Browser Tools

- **Chrome DevTools**: Built-in accessibility audit
- **Firefox Accessibility Inspector**: Built-in
- **Safari Web Inspector**: Built-in

---

## Keyboard Navigation Testing

### Step 1: Unplug Your Mouse

Literally disconnect your mouse or trackpad to force keyboard-only navigation.

### Step 2: Basic Navigation

Test these keyboard interactions:

| Key | Expected Behavior |
|-----|-------------------|
| `Tab` | Move forward through interactive elements |
| `Shift + Tab` | Move backward through interactive elements |
| `Enter` | Activate buttons and links |
| `Space` | Activate buttons, toggle checkboxes |
| `Arrow keys` | Navigate within components (menus, tabs, radio groups) |
| `Esc` | Close dialogs, menus, and overlays |
| `Home` | Jump to beginning of content/list |
| `End` | Jump to end of content/list |

### Step 3: Test Focus Order

```
✅ Check:
- [ ] Focus order follows visual reading order
- [ ] Focus doesn't jump unexpectedly
- [ ] All interactive elements can receive focus
- [ ] Hidden elements don't receive focus
- [ ] Focus is visible on all elements
- [ ] Skip links appear at the start
```

### Step 4: Test Interactive Components

#### Dropdowns/Select Menus
```
- [ ] Tab to dropdown
- [ ] Press Space or Enter to open
- [ ] Use Arrow keys to navigate options
- [ ] Press Enter to select
- [ ] Press Esc to close without selecting
```

#### Modal Dialogs
```
- [ ] Focus moves to modal when opened
- [ ] Focus is trapped within modal
- [ ] Can navigate all controls in modal
- [ ] Pressing Esc closes modal
- [ ] Focus returns to trigger element after closing
```

#### Tabs
```
- [ ] Tab to tab list
- [ ] Arrow keys move between tabs
- [ ] Enter/Space activates tab
- [ ] Tab moves to tab panel content
- [ ] Focus visible on active tab
```

#### Accordions
```
- [ ] Tab to accordion header
- [ ] Enter/Space expands/collapses
- [ ] Focus remains on header after activation
- [ ] Content is accessible with screen reader
```

#### Carousels/Sliders
```
- [ ] Tab to carousel controls
- [ ] Arrow keys or Tab navigate slides
- [ ] Pause/Play button is accessible
- [ ] Auto-play can be stopped
```

### Step 5: Test Forms

```
- [ ] Tab through all form fields in logical order
- [ ] Enter data using keyboard only
- [ ] Error messages appear and are accessible
- [ ] Required fields are indicated
- [ ] Submit form with Enter key
- [ ] Reset or cancel with keyboard
```

### Step 6: Document Findings

Record any issues:
```markdown
## Issue: Focus Skips Important Element

**Location**: Homepage, main navigation
**Severity**: Critical
**Description**: Tab key skips "Products" menu item
**Steps to Reproduce**: 
1. Navigate to homepage
2. Press Tab repeatedly
3. Focus jumps from "Home" to "About", skipping "Products"

**Expected**: Focus should move to "Products" link
**Actual**: Focus skips "Products" entirely
```

---

## Screen Reader Testing

### Getting Started with NVDA (Windows)

#### Basic NVDA Commands

| Command | Action |
|---------|--------|
| `Ctrl` | Stop reading |
| `Insert + Down Arrow` | Read all (from current position) |
| `Down Arrow` | Read next line |
| `Up Arrow` | Read previous line |
| `Insert + F7` | List all links |
| `Insert + F5` | Refresh |
| `H` | Next heading |
| `Shift + H` | Previous heading |
| `K` | Next link |
| `F` | Next form field |
| `B` | Next button |
| `T` | Next table |

### Getting Started with VoiceOver (Mac)

#### Basic VoiceOver Commands

| Command | Action |
|---------|--------|
| `Cmd + F5` | Turn VoiceOver on/off |
| `VO + A` | Read all (VO = Ctrl + Option) |
| `VO + Right Arrow` | Next item |
| `VO + Left Arrow` | Previous item |
| `VO + U` | Open rotor (navigate by headings, links, etc.) |
| `VO + Space` | Activate element |
| `VO + H` | Next heading |
| `VO + Shift + H` | Previous heading |

### Screen Reader Testing Checklist

#### 1. Page Structure
```
- [ ] Page title is announced
- [ ] Main landmark is identified
- [ ] Headings are announced with level (H1, H2, etc.)
- [ ] Heading hierarchy is logical
- [ ] Navigation landmarks are identified
- [ ] Main content area is identifiable
- [ ] Footer is marked as contentinfo
```

#### 2. Navigation
```
- [ ] Skip links are announced and functional
- [ ] Navigation menu is identifiable as navigation
- [ ] Current page is indicated
- [ ] Breadcrumbs are clear and ordered
- [ ] Site search is easy to find
```

#### 3. Links and Buttons
```
- [ ] Links announce as "link"
- [ ] Buttons announce as "button"
- [ ] Link/button purpose is clear from text
- [ ] Links that open new windows are announced
- [ ] Download links indicate file type and size
```

#### 4. Images
```
- [ ] Images have alt text that conveys meaning
- [ ] Decorative images are ignored (empty alt)
- [ ] Complex images have detailed descriptions
- [ ] Image links describe destination, not image
- [ ] Icons are properly labeled
```

#### 5. Forms
```
- [ ] Form fields announce their labels
- [ ] Required fields are announced as required
- [ ] Field instructions are announced
- [ ] Error messages are announced
- [ ] Success messages are announced
- [ ] Fieldsets and legends group related fields
```

#### 6. Tables
```
- [ ] Table is announced as table
- [ ] Number of rows and columns announced
- [ ] Header cells are announced
- [ ] Cell relationships are clear
- [ ] Complex tables are understandable
```

#### 7. Dynamic Content
```
- [ ] Loading states are announced
- [ ] Error messages are announced
- [ ] Success messages are announced
- [ ] Content updates are announced
- [ ] Progress indicators are announced
```

#### 8. Interactive Components
```
- [ ] Menus announce expanded/collapsed state
- [ ] Tabs announce selected state
- [ ] Accordions announce expanded/collapsed
- [ ] Modals announce and trap focus
- [ ] Carousels announce slide position (e.g., "Slide 2 of 5")
```

### Testing Workflow

1. **Initial Browse**: Use screen reader to browse entire page
2. **Heading Navigation**: Navigate by headings only (H key)
3. **Link Navigation**: Navigate by links only (K key)
4. **Form Navigation**: Navigate by form fields (F key)
5. **Interactive Components**: Test each interactive element
6. **Document Issues**: Record problems with screen reader experience

### Example Test Scenario

```markdown
## Test: E-commerce Product Page

### Test Steps:
1. Navigate to product page
2. Listen to page title and main heading
3. Navigate headings structure
4. Find and review product image alt text
5. Locate and interact with quantity selector
6. Find and activate "Add to Cart" button
7. Verify cart update is announced

### Expected Results:
- Page title: "Product Name - Store Name"
- H1: "Product Name"
- Heading structure: H1 > H2s for sections > H3s for subsections
- Image: Descriptive alt text
- Quantity selector: Properly labeled with +/- buttons
- Add to Cart: Clearly labeled button
- Success message: "Product added to cart" announced

### Actual Results:
[Document findings here]
```

---

## Color and Contrast Testing

### Step 1: Color Contrast

Use contrast checking tools to verify:

#### Text Contrast Requirements

| Content Type | Minimum Ratio | WCAG Level |
|--------------|---------------|------------|
| Normal text (< 18pt) | 4.5:1 | AA |
| Large text (≥ 18pt) | 3:1 | AA |
| UI components | 3:1 | AA |
| Graphics | 3:1 | AA |

#### Testing Process

1. **Install Colour Contrast Analyser**

2. **Test Text Elements**:
   ```
   - [ ] Body text
   - [ ] Headings
   - [ ] Link text (normal state)
   - [ ] Link text (hover state)
   - [ ] Link text (focus state)
   - [ ] Button text
   - [ ] Form labels
   - [ ] Placeholder text
   - [ ] Error messages
   ```

3. **Test UI Components**:
   ```
   - [ ] Button borders
   - [ ] Input field borders
   - [ ] Focus indicators
   - [ ] Icons
   - [ ] Graphs and charts
   - [ ] Progress bars
   ```

4. **Document Findings**:
   ```markdown
   ## Issue: Insufficient Color Contrast
   
   **Element**: Submit button text
   **Location**: Contact form
   **Foreground**: #CCCCCC
   **Background**: #FFFFFF
   **Contrast Ratio**: 3.2:1
   **Required**: 4.5:1 (AA normal text)
   **Status**: ❌ Fail
   ```

### Step 2: Color Alone Testing

Verify information isn't conveyed by color alone:

```
- [ ] Form errors use icons + color + text
- [ ] Required fields use asterisk + color + text label
- [ ] Links are distinguishable without color (underline, bold, etc.)
- [ ] Charts use patterns + color + labels
- [ ] Status indicators use icons + color + text
- [ ] Graphs are understandable in grayscale
```

#### Test Method

1. Take a screenshot of the page
2. Convert to grayscale
3. Verify all information is still clear

Or use Color Oracle to simulate color blindness:
- Deuteranopia (red-green color blindness)
- Protanopia (red-green color blindness)
- Tritanopia (blue-yellow color blindness)

### Step 3: Visual Presentation

```
- [ ] Text can be resized to 200% without loss of content
- [ ] Line height is at least 1.5x font size
- [ ] Paragraph spacing is at least 2x font size
- [ ] Text is not justified (left-aligned preferred)
- [ ] Line length is 80 characters or less
```

---

## Focus Management

### Visible Focus Indicators

#### What to Test

```
- [ ] All interactive elements have visible focus
- [ ] Focus indicator has 3:1 contrast ratio
- [ ] Focus indicator is not removed by CSS
- [ ] Focus indicator is clear and obvious
- [ ] Focus style is consistent across site
```

#### Testing Process

1. **Tab through page**: Note every focused element
2. **Check visibility**: Is focus indicator clearly visible?
3. **Check contrast**: Does indicator meet 3:1 ratio?
4. **Check consistency**: Do all elements use similar focus styles?

### Focus Traps

Test for keyboard traps:

```
- [ ] Can tab forward through all elements
- [ ] Can tab backward (Shift+Tab) through all elements
- [ ] No element traps focus
- [ ] Modals properly trap focus
- [ ] Can exit modals with keyboard
```

### Focus Order

```
- [ ] Focus order matches visual order
- [ ] Focus order is logical and predictable
- [ ] Focus doesn't skip important elements
- [ ] Hidden elements don't receive focus
- [ ] Dynamic content updates maintain focus
```

---

## Form Accessibility

### Form Label Testing

```
- [ ] Every input has a visible label
- [ ] Labels are programmatically associated (for/id or aria-labelledby)
- [ ] Labels clearly describe the field
- [ ] Required fields are indicated
- [ ] Optional fields are indicated (if most are required)
```

### Form Instructions

```
- [ ] Format requirements are stated clearly
- [ ] Examples are provided where helpful
- [ ] Character limits are indicated
- [ ] Password requirements are stated
- [ ] Date format is shown (MM/DD/YYYY)
```

### Error Handling

Test error validation:

1. **Submit empty form**: Check for clear error messages
2. **Submit invalid data**: Check format error messages
3. **Submit partial data**: Check missing field errors

```
- [ ] Errors are clearly identified
- [ ] Error messages are specific and helpful
- [ ] Errors are announced to screen readers
- [ ] Errors are associated with fields
- [ ] Error summary is provided at top of form
- [ ] Focus moves to first error or error summary
```

### Success Feedback

```
- [ ] Success messages are clear
- [ ] Success is announced to screen readers
- [ ] User is informed of next steps
- [ ] Confirmation is provided for important actions
```

---

## Content Review

### Text Alternatives

```
- [ ] All images have appropriate alt text
- [ ] Alt text describes function for linked images
- [ ] Complex images have long descriptions
- [ ] Decorative images have empty alt=""
- [ ] Icons have text alternatives
```

### Heading Structure

```
- [ ] Page has one H1 (main heading)
- [ ] Headings don't skip levels (H1 → H2 → H3)
- [ ] Headings describe content that follows
- [ ] Heading hierarchy is logical
- [ ] Visual headings use heading tags
```

### Link Text

```
- [ ] Link purpose is clear from link text alone
- [ ] "Click here" and "Read more" are avoided
- [ ] Links with same text go to same destination
- [ ] External links are indicated
- [ ] Links that open new windows are indicated
```

### Page Titles

```
- [ ] Every page has a unique title
- [ ] Title describes page content
- [ ] Title follows pattern: "Page Name - Site Name"
- [ ] Title is accurate and concise
```

### Language

```
- [ ] Page language is set in HTML (lang="en")
- [ ] Language changes are marked (lang attribute)
- [ ] Content is clear and concise
- [ ] Jargon is avoided or explained
- [ ] Instructions are simple and clear
```

---

## Responsive and Zoom Testing

### Zoom Testing

#### 200% Zoom Test (WCAG 2.1 Level AA)

```
1. Set browser zoom to 200%
2. Test page functionality:
   - [ ] All content is visible
   - [ ] No horizontal scrolling on desktop (320px width)
   - [ ] All functionality works
   - [ ] Layout adapts appropriately
   - [ ] Text remains readable
```

#### 400% Zoom Test (WCAG 2.1 Level AA)

```
1. Set browser zoom to 400%
2. Test reflow:
   - [ ] Content reflows without horizontal scroll
   - [ ] No loss of information
   - [ ] No loss of functionality
   - [ ] Layout remains usable
```

### Text Spacing Test

Test with modified text spacing (bookmarklet or browser extension):

```
Line height: 1.5x
Paragraph spacing: 2x
Letter spacing: 0.12x
Word spacing: 0.16x
```

Check:
```
- [ ] Content is still readable
- [ ] No text is cut off
- [ ] No overlapping text
- [ ] Buttons remain functional
- [ ] Layout doesn't break
```

### Responsive Testing

Test at different viewport sizes:

```
- [ ] Mobile: 320px - 428px
- [ ] Tablet: 768px - 1024px
- [ ] Desktop: 1280px+
- [ ] Large screens: 1920px+
```

For each size:
```
- [ ] Content is readable
- [ ] Navigation is accessible
- [ ] Touch targets are 44x44px minimum
- [ ] Forms are usable
- [ ] No content is hidden or cut off
```

---

## Testing Checklist

Use this checklist for each page reviewed:

### Quick Review Checklist

```
- [ ] Page has unique, descriptive title
- [ ] Headings are in logical order
- [ ] All images have alt text
- [ ] Form fields have labels
- [ ] Links have descriptive text
- [ ] Color contrast passes
- [ ] Keyboard navigation works
- [ ] Focus is always visible
- [ ] Screen reader can access all content
- [ ] Page works at 200% zoom
```

### Comprehensive Review Checklist

```
Page Structure:
- [ ] Valid HTML
- [ ] Proper heading hierarchy (H1-H6)
- [ ] Landmarks used correctly (header, nav, main, footer)
- [ ] Skip links provided
- [ ] Language attribute set

Keyboard:
- [ ] All functionality available via keyboard
- [ ] No keyboard traps
- [ ] Focus order is logical
- [ ] Focus indicators visible
- [ ] Interactive elements accessible

Screen Reader:
- [ ] Page structure is clear
- [ ] Images have alt text
- [ ] Links are descriptive
- [ ] Forms are properly labeled
- [ ] Dynamic content is announced
- [ ] ARIA used correctly

Visual:
- [ ] Text contrast meets 4.5:1 (normal) or 3:1 (large)
- [ ] UI component contrast meets 3:1
- [ ] Information not conveyed by color alone
- [ ] Focus indicators have 3:1 contrast
- [ ] Content works at 200% zoom
- [ ] Content works with modified text spacing

Forms:
- [ ] Labels associated with inputs
- [ ] Required fields indicated
- [ ] Instructions provided
- [ ] Errors identified and described
- [ ] Error prevention for important submissions

Interactive:
- [ ] Modals are accessible
- [ ] Dropdowns are accessible
- [ ] Tabs are accessible
- [ ] Accordions are accessible
- [ ] Carousels are accessible and pausable

Content:
- [ ] Headings describe content
- [ ] Link text is meaningful
- [ ] Instructions are clear
- [ ] Error messages are helpful
- [ ] Success feedback is provided
```

---

## Documentation Template

Use this template to document your findings:

```markdown
# Accessibility Review: [Page Name]

**Reviewer**: [Your Name]
**Date**: [Date]
**URL**: [Page URL]
**Tools Used**: NVDA, Chrome DevTools, Colour Contrast Analyser

## Summary

Total Issues: [Number]
- Critical: [Number]
- Serious: [Number]
- Moderate: [Number]
- Minor: [Number]

## Issues Found

### Issue 1: [Title]

**Severity**: Critical/Serious/Moderate/Minor
**WCAG Criterion**: [e.g., 1.4.3 Contrast (Minimum)]
**Location**: [Specific location on page]

**Description**: 
[Detailed description of the issue]

**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Behavior**:
[What should happen]

**Actual Behavior**:
[What actually happens]

**Recommendation**:
[How to fix the issue]

**Screenshot**:
[If applicable]

---

[Repeat for each issue]

## Positive Findings

[Note good accessibility practices observed]

## Recommendations

[General recommendations for improvement]
```

---

## Additional Resources

- [WebAIM Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
- [Keyboard Accessibility](https://webaim.org/techniques/keyboard/)
- [WCAG 2.1 Understanding Docs](https://www.w3.org/WAI/WCAG21/Understanding/)

---

**Document Version**: 1.0.0  
**Last Updated**: 2026-01-09
