# Test Cases Index

This document provides a quick reference to all test cases in this repository, what they test, and expected results.

## Test Case Categories

### 1. Keyboard Navigation

**Location**: `test-cases/keyboard-navigation/`

**Files**:
- `good-example.html` - ✅ Expected: 0-2 violations
- `bad-example.html` - ❌ Expected: 10+ violations

**What It Tests**:
- Tab order and navigation
- Focus indicators
- Keyboard traps
- Skip links
- Modal focus management
- Custom widget keyboard support (tabs, etc.)

**Common Violations in Bad Example**:
- `focus-order-semantics`: Using divs instead of buttons
- `tabindex`: Positive tabindex values
- Missing keyboard event handlers
- No visible focus indicators

**WCAG Criteria**: 2.1.1, 2.1.2, 2.4.3, 2.4.7

**Documentation**: [docs/KEYBOARD-NAVIGATION.md](docs/KEYBOARD-NAVIGATION.md)

---

### 2. Color Contrast

**Location**: `test-cases/color-contrast/`

**Files**:
- `good-example.html` - ✅ Expected: 0 violations
- `bad-example.html` - ❌ Expected: 30+ violations

**What It Tests**:
- Text color contrast (normal and large text)
- Button and UI component contrast
- Link contrast
- Focus indicator contrast
- Status message contrast

**Common Violations in Bad Example**:
- `color-contrast`: Text doesn't meet 4.5:1 ratio
- Light grey on white
- Pastel colors on white
- Poor button contrast

**WCAG Criteria**: 1.4.3, 1.4.6, 1.4.11

**Documentation**: [docs/COLOR-CONTRAST.md](docs/COLOR-CONTRAST.md)

---

### 3. Images and Alt Text

**Location**: `test-cases/images-alt-text/`

**Files**:
- `good-example.html` - ✅ Expected: 0 violations
- `bad-example.html` - ❌ Expected: 15+ violations

**What It Tests**:
- Missing alt attributes
- Empty alt for decorative images
- Descriptive alt text
- Functional image alt text
- Complex image descriptions
- SVG accessibility

**Common Violations in Bad Example**:
- `image-alt`: Missing alt attribute
- `image-redundant-alt`: "image of", "picture of"
- Using file names as alt text
- Alt text doesn't match context
- Logo without proper alt

**WCAG Criteria**: 1.1.1

**Documentation**: [docs/ALT-TEXT.md](docs/ALT-TEXT.md)

---

### 4. Forms and Labels

**Location**: `test-cases/forms-labels/`

**Files**:
- `good-example.html` - ✅ Expected: 0-1 violations
- `bad-example.html` - ❌ Expected: 20+ violations

**What It Tests**:
- Input labels using for/id
- Fieldsets for grouped inputs
- Error message association
- Required field indicators
- Help text association
- Autocomplete attributes

**Common Violations in Bad Example**:
- `label`: Missing form labels
- Using placeholder as label
- Label not associated with input
- No fieldset for radio buttons
- Missing error messages

**WCAG Criteria**: 1.3.5, 3.3.1, 3.3.2, 4.1.2

**Documentation**: [docs/FORMS-LABELS.md](docs/FORMS-LABELS.md)

---

### 5. Headings and Structure

**Location**: `test-cases/headings-structure/`

**Status**: Create these files for comprehensive coverage

**What It Tests**:
- Heading hierarchy (h1-h6)
- Landmark regions
- Page title
- Skip links
- Semantic HTML structure

**Expected Violations**:
- `heading-order`: Skipped heading levels
- `page-has-heading-one`: Missing h1
- `landmark-one-main`: Multiple or missing main elements
- `region`: Content not in landmarks

**WCAG Criteria**: 1.3.1, 2.4.1, 2.4.6

---

### 6. ARIA Roles and Attributes

**Location**: `test-cases/aria-roles/`

**Status**: Create these files for comprehensive coverage

**What It Tests**:
- Proper ARIA role usage
- ARIA state and property attributes
- aria-label and aria-labelledby
- aria-live regions
- Custom widget ARIA patterns

**Expected Violations**:
- `aria-required-attr`: Missing required ARIA attributes
- `aria-valid-attr`: Invalid ARIA attribute
- `aria-allowed-role`: Inappropriate role
- `button-name`: Button without accessible name

**WCAG Criteria**: 4.1.2, 4.1.3

---

### 7. Screen Reader Compatibility

**Location**: `test-cases/screen-reader/`

**Status**: Create these files for comprehensive coverage

**What It Tests**:
- Semantic HTML usage
- Proper labeling
- Announcement of dynamic content
- Navigation structure
- Alt text quality

**Note**: Many screen reader issues require manual testing

**WCAG Criteria**: 1.3.1, 2.4.2, 2.4.6, 4.1.2

**Documentation**: [docs/SCREEN-READER.md](docs/SCREEN-READER.md)

---

## Quick Test Commands

### Test All Categories
```bash
node examples/automated-suite.js
```

### Test Specific Category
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

### Compare Good vs Bad
```bash
node examples/basic-testing.js
```

## Expected Results Summary

| Category | Good Example | Bad Example | Key Violations |
|----------|--------------|-------------|----------------|
| Keyboard Navigation | 0-2 | 10+ | focus-order, tabindex |
| Color Contrast | 0 | 30+ | color-contrast |
| Alt Text | 0 | 15+ | image-alt, redundant-alt |
| Forms & Labels | 0-1 | 20+ | label, label-title-only |
| Headings | 0-1 | 8+ | heading-order, landmark |
| ARIA Roles | 0-2 | 12+ | aria-required-attr, button-name |
| Screen Reader | 0-3 | 15+ | Various semantic issues |

## Validation Status

✅ **Complete**:
- Keyboard Navigation (good & bad examples)
- Color Contrast (good & bad examples)
- Images & Alt Text (good & bad examples)
- Forms & Labels (good & bad examples)

⏳ **Recommended Additions**:
- Headings & Structure examples
- ARIA Roles examples
- Screen Reader examples
- Mixed examples (some good, some bad patterns)

## Learning Path

For beginners, we recommend exploring test cases in this order:

1. **Alt Text** → Easiest to understand
2. **Color Contrast** → Visual and objective
3. **Forms & Labels** → Common and important
4. **Headings & Structure** → Document foundation
5. **Keyboard Navigation** → Requires more testing
6. **ARIA Roles** → More complex patterns
7. **Screen Reader** → Requires special tools

## Testing Tips

### For Developers
1. Start with automated tests
2. Compare good vs bad examples
3. Read the documentation for each category
4. Try manual testing techniques
5. Fix violations in your own code

### For QA Teams
1. Run automated suite regularly
2. Perform manual keyboard testing
3. Test with screen readers
4. Verify fixes don't create new issues
5. Document patterns and anti-patterns

### For Accessibility Specialists
1. Use as training materials
2. Extend with additional examples
3. Create custom test suites
4. Demonstrate impact to stakeholders
5. Contribute improvements

## Contributing

To add new test cases:

1. Create good-example.html (accessible pattern)
2. Create bad-example.html (common mistakes)
3. Update this index
4. Add documentation to docs/
5. Test with the accessibility testing tool
6. Verify expected violation counts

## Resources

- **Full Documentation**: See [docs/](docs/) directory
- **Testing Tool**: [Accessibilitytesting repository](https://github.com/Burdjoan333/Accessibilitytesting)
- **WCAG Guidelines**: [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- **Testing Guide**: [docs/TESTING-GUIDE.md](docs/TESTING-GUIDE.md)
