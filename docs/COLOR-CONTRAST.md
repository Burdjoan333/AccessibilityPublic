# Color Contrast Testing Guide

## Overview

Color contrast ensures that text and interactive elements are readable by users with low vision, color blindness, or when viewing content in challenging conditions (bright sunlight, poor display quality, etc.).

## WCAG Success Criteria

This guide addresses the following WCAG criteria:

- **1.4.3 Contrast (Minimum) - Level AA**: Text must have a contrast ratio of at least 4.5:1 (3:1 for large text)
- **1.4.6 Contrast (Enhanced) - Level AAA**: Text must have a contrast ratio of at least 7:1 (4.5:1 for large text)
- **1.4.11 Non-text Contrast - Level AA**: UI components and graphics must have 3:1 contrast ratio

## Understanding Contrast Ratios

### What is a Contrast Ratio?

A contrast ratio compares the relative luminance of two colors. It ranges from 1:1 (no contrast, same color) to 21:1 (maximum contrast, black and white).

**Formula**: (L1 + 0.05) / (L2 + 0.05)
- L1 = relative luminance of the lighter color
- L2 = relative luminance of the darker color

### Contrast Requirements

| Text Size | WCAG Level | Minimum Ratio |
|-----------|------------|---------------|
| Normal text (< 18pt or < 14pt bold) | AA | 4.5:1 |
| Large text (≥ 18pt or ≥ 14pt bold) | AA | 3:1 |
| Normal text | AAA | 7:1 |
| Large text | AAA | 4.5:1 |
| UI Components & Graphics | AA | 3:1 |
| Focus indicators | AA (WCAG 2.2) | 3:1 |

## What to Test

### 1. Body Text

**Test**: Does all body text meet 4.5:1 contrast ratio?

**How to Test**:
1. Identify text and background colors
2. Use a contrast checker tool
3. Verify ratio is at least 4.5:1

**Tools**:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Chrome DevTools (Inspect element → Contrast ratio in color picker)
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/)

**Common Issues**:
- Grey text on white background (#999 on #FFF = 2.8:1 ❌)
- Light blue on white (#87CEEB on #FFF = 1.8:1 ❌)
- White text on yellow (#FFF on #FFFF00 = 1.1:1 ❌)

**Examples**:

✅ **PASS**: 
- #333333 on #FFFFFF = 12.6:1
- #000000 on #FFFFFF = 21:1
- #FFFFFF on #0066CC = 7.7:1

❌ **FAIL**:
- #CCCCCC on #FFFFFF = 1.6:1
- #999999 on #DDDDDD = 2.3:1
- #EF9A9A on #FFEBEE = 2.1:1

### 2. Large Text

**Test**: Does large text (18pt+ or 14pt+ bold) meet 3:1 ratio?

**What Qualifies as Large Text**:
- 18 point (24px) or larger
- 14 point (18.66px) or larger AND bold (700+ font-weight)

**Why Different Standard**: Large text is easier to read, so lower contrast is acceptable.

**Examples**:

✅ **PASS**: 
- #FFFFFF on #4A90E2 = 4.5:1 (exceeds 3:1 requirement)
- #FFFFFF on #2E7D32 = 7.4:1

❌ **FAIL**:
- #FFFFFF on #87CEEB = 1.8:1 (even for large text)

### 3. Links

**Test**: Are links distinguishable from surrounding text?

**Requirements**:
- Links must have 3:1 contrast with surrounding text, OR
- Have another visual indicator (underline, bold, icon) that doesn't rely on color alone

**How to Test**:
1. Check contrast between link color and surrounding text color
2. Verify links have underlines or other indicators
3. Test with link hover/focus states

**Common Issues**:
- Removing underlines without sufficient color contrast
- Link color too similar to text color
- Hover states with insufficient contrast

**Examples**:

✅ **PASS**:
```css
/* Blue links with underline */
a {
  color: #0066CC; /* 7.7:1 contrast with white background */
  text-decoration: underline;
}

/* Or without underline but sufficient contrast */
a {
  color: #0000EE; /* 8.6:1 contrast with black text */
}
```

❌ **FAIL**:
```css
/* Insufficient contrast, no underline */
a {
  color: #FFA500; /* 2.0:1 - fails */
  text-decoration: none;
}
```

### 4. Buttons and Interactive Elements

**Test**: Do buttons meet 3:1 contrast ratio for UI components?

**What to Check**:
- Button text vs. button background (4.5:1 for text)
- Button vs. page background (3:1 for the button itself)
- Focus indicator vs. background (3:1)
- Button borders vs. background (3:1 if border defines the button)

**Common Issues**:
- Light-colored buttons on white backgrounds
- Disabled buttons with insufficient contrast (should still meet standards)
- Subtle borders that don't meet 3:1

**Examples**:

✅ **PASS**:
```css
.button {
  background: #2E7D32; /* 7.4:1 vs white page background */
  color: #FFFFFF; /* 7.4:1 vs button background */
  border: none;
}
```

❌ **FAIL**:
```css
.button {
  background: #87CEEB; /* 1.8:1 vs white - fails */
  color: #FFFFFF; /* 1.8:1 vs button - fails */
  border: none;
}
```

### 5. Form Inputs

**Test**: Are form inputs and their components visible?

**What to Check**:
- Input text vs. input background (4.5:1)
- Input border vs. page background (3:1)
- Placeholder text (should meet 4.5:1, though only AA in WCAG 2.2)
- Label text vs. background (4.5:1)
- Focus indicator (3:1)
- Error messages (4.5:1)

**Common Issues**:
- Light grey borders barely visible
- Placeholder text too light
- Disabled inputs with no contrast

**Examples**:

✅ **PASS**:
```css
input {
  border: 2px solid #757575; /* 4.6:1 vs white */
  color: #212121; /* 15.8:1 vs white input background */
}

input:focus {
  border-color: #1976D2; /* 7.0:1 vs white */
  outline: 3px solid #4A90E2; /* 4.5:1 vs white */
}
```

❌ **FAIL**:
```css
input {
  border: 1px solid #E0E0E0; /* 1.3:1 - fails */
  color: #AAAAAA; /* 2.3:1 - fails */
}

input::placeholder {
  color: #DDDDDD; /* 1.4:1 - fails */
}
```

### 6. Icons and Graphics

**Test**: Do meaningful graphics meet 3:1 contrast?

**What to Check** (WCAG 1.4.11):
- Icons that convey information
- Chart elements
- Input focus indicators
- Selection indicators (checkboxes, radio buttons)

**Note**: Decorative graphics don't need to meet contrast requirements.

**Examples**:

✅ **PASS**:
- Checkmark icon: #2E7D32 on white = 7.4:1
- Info icon: #1976D2 on white = 7.0:1

❌ **FAIL**:
- Grey icon: #E0E0E0 on white = 1.3:1

### 7. Focus Indicators

**Test**: Are focus indicators visible and high contrast?

**Requirements** (WCAG 2.4.11 - Level AA in WCAG 2.2):
- Minimum 3:1 contrast against adjacent colors
- Minimum 2px thick (or 1px with sufficient area)

**How to Test**:
1. Tab through interactive elements
2. Measure contrast of focus indicator against both:
   - The element background
   - The page background
3. Use the lower of the two ratios

**Common Issues**:
- Default browser focus (thin blue outline) may not meet requirements
- Focus indicators removed entirely
- Custom focus styles too subtle

**Examples**:

✅ **PASS**:
```css
*:focus {
  outline: 3px solid #4A90E2; /* 4.5:1 vs white */
  outline-offset: 2px;
}
```

❌ **FAIL**:
```css
*:focus {
  outline: 1px solid #E0E0E0; /* 1.3:1 - fails */
}
```

### 8. Status Messages and Alerts

**Test**: Are error messages, success messages, and warnings readable?

**Requirements**:
- Text must meet 4.5:1 standard
- Can't rely on color alone to convey meaning
- Should include icons or text labels

**Common Issues**:
- Light red text for errors
- Light green text for success
- Relying only on color to convey status

**Examples**:

✅ **PASS**:
```css
.error {
  background: #FFEBEE;
  color: #B71C1C; /* 10.7:1 - good contrast */
  border-left: 4px solid #D32F2F;
}
.error::before {
  content: "⚠ Error: "; /* Icon + text, not just color */
}
```

❌ **FAIL**:
```css
.error {
  background: #FFEBEE;
  color: #EF9A9A; /* 2.1:1 - fails */
  /* Relies on red color alone */
}
```

## Testing with Tools

### Browser DevTools

**Chrome/Edge**:
1. Inspect element
2. Click color square in Styles panel
3. Expand Color Picker
4. See contrast ratio with AA/AAA indicators

### WebAIM Contrast Checker

Visit: https://webaim.org/resources/contrastchecker/

1. Enter foreground color (hex)
2. Enter background color (hex)
3. See results for normal and large text, AA and AAA

### Automated Testing

```javascript
const { AccessibilityScanner } = require('accessibility-testing-tool');

async function testContrast() {
  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });

  const results = await scanner.scanFile('test-cases/color-contrast/bad-example.html');
  
  // Filter for contrast violations
  const contrastIssues = results.violations.filter(v => 
    v.id === 'color-contrast' ||
    v.id === 'color-contrast-enhanced'
  );
  
  console.log(`Found ${contrastIssues.length} color contrast issues`);
  contrastIssues.forEach(issue => {
    console.log(`\n${issue.description}`);
    issue.nodes.forEach(node => {
      console.log(`  Element: ${node.html}`);
      console.log(`  Selector: ${node.target.join(', ')}`);
    });
  });
}

testContrast();
```

## Special Considerations

### 1. Gradients

Test contrast at all points in the gradient. The entire gradient must meet requirements if text appears over it.

### 2. Images as Backgrounds

Text over images must maintain 4.5:1 contrast. Solutions:
- Use semi-transparent overlays
- Choose images carefully
- Add text shadows
- Use solid color backgrounds

### 3. Transparent Elements

When testing transparent elements, calculate the resulting color after transparency is applied.

### 4. Disabled States

Disabled form elements may have lower contrast, but this is controversial:
- WCAG allows lower contrast for disabled elements
- Best practice: maintain contrast even for disabled states
- Consider hiding rather than showing as disabled

### 5. Logos and Trademarks

Logos and brand identities are exempt from contrast requirements, but:
- Use them sparingly
- Provide text alternatives
- Don't use logos for critical information

## Common Color Combinations

### Good Combinations (Meet AA 4.5:1)

| Foreground | Background | Ratio | Result |
|------------|-----------|-------|--------|
| #000000 | #FFFFFF | 21:1 | ✅ AAA |
| #333333 | #FFFFFF | 12.6:1 | ✅ AAA |
| #FFFFFF | #0066CC | 7.7:1 | ✅ AAA |
| #FFFFFF | #2E7D32 | 7.4:1 | ✅ AAA |
| #212121 | #FFFFFF | 15.8:1 | ✅ AAA |
| #FFFFFF | #1976D2 | 7.0:1 | ✅ AAA |

### Bad Combinations (Fail AA)

| Foreground | Background | Ratio | Result |
|------------|-----------|-------|--------|
| #CCCCCC | #FFFFFF | 1.6:1 | ❌ Fail |
| #999999 | #DDDDDD | 2.3:1 | ❌ Fail |
| #FFFFFF | #FFFF00 | 1.1:1 | ❌ Fail |
| #FFFFFF | #87CEEB | 1.8:1 | ❌ Fail |
| #616161 | #424242 | 1.8:1 | ❌ Fail |
| #FFA500 | #FFFFFF | 2.0:1 | ❌ Fail |

## Best Practices

1. **Test Early**: Check contrast during design phase
2. **Use Tools**: Automate contrast checking in CI/CD
3. **Aim High**: Target AAA when possible (7:1)
4. **Test All States**: Check hover, focus, active, disabled states
5. **Consider Context**: Test in different lighting conditions
6. **Don't Rely on Color Alone**: Use text, icons, patterns
7. **Document Choices**: Keep a palette of approved color combinations
8. **Test with Users**: Get feedback from people with low vision

## Resources

- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Contrast Ratio Tool](https://contrast-ratio.com/)
- [Who Can Use](https://www.whocanuse.com/) - See how colors work for different vision types
- [Color Oracle](https://colororacle.org/) - Color blindness simulator
- [WCAG 2.1 Understanding 1.4.3](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum)

## Related Test Cases

- [test-cases/color-contrast/good-example.html](../test-cases/color-contrast/good-example.html) - Examples of accessible color contrast
- [test-cases/color-contrast/bad-example.html](../test-cases/color-contrast/bad-example.html) - Common color contrast mistakes
