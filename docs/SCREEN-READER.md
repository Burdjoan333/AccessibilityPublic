# Screen Reader Compatibility Testing Guide

## Overview

Screen readers are assistive technologies that convert digital text into synthesized speech or braille output. They're primarily used by blind users but also by people with other disabilities. Ensuring screen reader compatibility is fundamental to web accessibility.

## WCAG Success Criteria

This guide addresses multiple WCAG criteria related to screen reader compatibility:

- **1.3.1 Info and Relationships (Level A)**: Information, structure, and relationships must be programmatically determinable
- **2.4.2 Page Titled (Level A)**: Web pages have descriptive titles
- **2.4.6 Headings and Labels (Level AA)**: Headings and labels describe topic or purpose
- **3.3.2 Labels or Instructions (Level A)**: Labels or instructions provided for user input
- **4.1.2 Name, Role, Value (Level A)**: UI components have accessible names, roles, and values
- **4.1.3 Status Messages (Level AA)**: Status messages can be programmatically determined

## Popular Screen Readers

- **NVDA** (Windows) - Free, open source
- **JAWS** (Windows) - Commercial, most popular
- **VoiceOver** (macOS/iOS) - Built-in, free
- **TalkBack** (Android) - Built-in, free
- **Narrator** (Windows) - Built-in, free

## What to Test

### 1. Semantic HTML

**Why it Matters**: Screen readers rely on HTML semantics to understand and navigate content.

**What to Check**:
- Use proper heading hierarchy (h1-h6)
- Use semantic elements (`<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`)
- Use lists for list content (`<ul>`, `<ol>`, `<li>`)
- Use tables for tabular data with proper headers
- Use buttons for actions, links for navigation

**Examples**:

❌ **Bad**:
```html
<div class="heading">Page Title</div>
<div onclick="doSomething()">Click me</div>
<div class="navigation">
  <div>Home</div>
  <div>About</div>
</div>
```

✅ **Good**:
```html
<h1>Page Title</h1>
<button onclick="doSomething()">Click me</button>
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>
```

### 2. Page Structure

**Why it Matters**: Screen readers use landmarks and headings to help users navigate quickly.

**What to Check**:
- Unique, descriptive page title
- Proper heading hierarchy (no skipped levels)
- Landmark regions (main, nav, aside, footer)
- Only one `<main>` element
- Only one `<h1>` (best practice)

**Examples**:

✅ **Good Structure**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Contact Us - Acme Corp</title>
</head>
<body>
  <header>
    <h1>Acme Corporation</h1>
    <nav aria-label="Main navigation">
      <!-- navigation -->
    </nav>
  </header>
  
  <main>
    <h2>Contact Us</h2>
    <section>
      <h3>Our Office</h3>
      <!-- content -->
    </section>
  </main>
  
  <aside aria-label="Related information">
    <h2>Business Hours</h2>
    <!-- sidebar content -->
  </aside>
  
  <footer>
    <h2>Footer</h2>
    <!-- footer content -->
  </footer>
</body>
</html>
```

### 3. Alternative Text

**Why it Matters**: Screen readers announce alt text to describe images.

**What to Check**:
- All `<img>` elements have alt attribute
- Alt text is descriptive and contextual
- Decorative images use empty alt (`alt=""`)
- Functional images describe the action
- Complex images have longer descriptions

**See**: [Alt Text Guide](ALT-TEXT.md) for comprehensive coverage

### 4. Form Labels

**Why it Matters**: Screen readers announce labels to identify form fields.

**What to Check**:
- Every input has an associated `<label>`
- Label's `for` attribute matches input's `id`
- Fieldsets group related inputs
- Error messages are programmatically associated
- Required fields are indicated both visually and programmatically

**Examples**:

❌ **Bad**:
```html
<input type="text" placeholder="Email">
```

✅ **Good**:
```html
<label for="email">Email Address</label>
<input type="email" id="email" name="email" required aria-required="true">
```

### 5. Link Text

**Why it Matters**: Screen reader users often navigate by links and need to understand where each link goes.

**What to Check**:
- Links have descriptive text
- Avoid "click here" or "read more"
- Link purpose is clear from text alone
- Repeated links have same text (consistency)
- External links are indicated

**Examples**:

❌ **Bad**:
```html
<a href="/report.pdf">Click here</a> to download the report.
Learn more about our services <a href="/services">here</a>.
```

✅ **Good**:
```html
<a href="/report.pdf">Download annual report (PDF)</a>
<a href="/services">Learn more about our services</a>
```

### 6. ARIA Attributes

**Why it Matters**: ARIA provides additional semantics when HTML alone isn't sufficient.

**Key ARIA Attributes**:

**Roles**:
- `role="navigation"`, `role="main"`, `role="banner"`, `role="contentinfo"`
- `role="button"`, `role="dialog"`, `role="alert"`
- `role="tab"`, `role="tabpanel"`, `role="tablist"`

**States**:
- `aria-expanded="true|false"` - For collapsible content
- `aria-checked="true|false"` - For custom checkboxes
- `aria-selected="true|false"` - For tabs and selectable items
- `aria-hidden="true|false"` - To hide decorative content
- `aria-disabled="true|false"` - For disabled controls

**Properties**:
- `aria-label="description"` - Provides accessible name
- `aria-labelledby="id"` - References another element for label
- `aria-describedby="id"` - Additional description
- `aria-live="polite|assertive"` - For dynamic content updates
- `aria-required="true"` - Indicates required fields

**Examples**:

✅ **Good ARIA Usage**:
```html
<!-- Custom button -->
<div role="button" tabindex="0" aria-label="Close dialog">
  ×
</div>

<!-- Expandable section -->
<button aria-expanded="false" aria-controls="details">
  Show details
</button>
<div id="details" hidden>
  <!-- details content -->
</div>

<!-- Live region for updates -->
<div role="status" aria-live="polite">
  Items added to cart: 3
</div>

<!-- Tab panel -->
<div role="tablist">
  <button role="tab" aria-selected="true" aria-controls="panel1">Tab 1</button>
  <button role="tab" aria-selected="false" aria-controls="panel2">Tab 2</button>
</div>
<div role="tabpanel" id="panel1">Panel 1 content</div>
<div role="tabpanel" id="panel2" hidden>Panel 2 content</div>
```

### 7. Dynamic Content Updates

**Why it Matters**: Screen readers need to be notified of content changes.

**Techniques**:
- Use `aria-live` regions
- Manage focus for major changes
- Provide status messages
- Announce loading states

**Live Region Examples**:

```html
<!-- Polite announcements (wait for pause in speech) -->
<div role="status" aria-live="polite" aria-atomic="true">
  5 items found
</div>

<!-- Assertive announcements (interrupt immediately) -->
<div role="alert" aria-live="assertive">
  Error: Payment failed. Please try again.
</div>

<!-- Loading state -->
<div role="status" aria-live="polite" aria-busy="true">
  Loading...
</div>
```

### 8. Skip Links

**Why it Matters**: Allows screen reader users to bypass repetitive navigation.

**Implementation**:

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

### 9. Data Tables

**Why it Matters**: Tables need proper structure for screen readers to understand relationships.

**What to Check**:
- Use `<th>` for headers
- Use `scope` attribute
- Use `<caption>` for table title
- Complex tables use `id` and `headers` attributes

**Examples**:

✅ **Good Table**:
```html
<table>
  <caption>2024 Sales by Quarter</caption>
  <thead>
    <tr>
      <th scope="col">Quarter</th>
      <th scope="col">Revenue</th>
      <th scope="col">Growth</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Q1</th>
      <td>$50,000</td>
      <td>5%</td>
    </tr>
    <tr>
      <th scope="row">Q2</th>
      <td>$75,000</td>
      <td>50%</td>
    </tr>
  </tbody>
</table>
```

### 10. Hidden Content

**Why it Matters**: Content visibility must be consistent for sighted and screen reader users.

**Hiding Techniques**:

```html
<!-- Hidden from everyone -->
<div hidden>Not visible to anyone</div>
<div style="display: none;">Not visible to anyone</div>

<!-- Hidden visually but available to screen readers -->
<span class="sr-only">Screen reader only text</span>
<style>
.sr-only {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>

<!-- Hidden from screen readers but visible -->
<div aria-hidden="true">Decorative content</div>
```

## Testing with Screen Readers

### Basic Screen Reader Commands

**NVDA (Windows)**:
- Start NVDA: Ctrl + Alt + N
- Stop reading: Ctrl
- Next heading: H
- Next link: K
- Next form field: F
- Next landmark: D
- List all elements: Insert + F7

**VoiceOver (Mac)**:
- Start VoiceOver: Cmd + F5
- Stop reading: Control
- Next heading: VO + Cmd + H
- Next link: VO + Cmd + L
- Next form control: VO + Cmd + J
- Open rotor: VO + U

**JAWS (Windows)**:
- Similar to NVDA commands
- Virtual PC cursor for navigation

### Testing Checklist

- [ ] Turn on screen reader
- [ ] Navigate page using only screen reader
- [ ] All content is announced
- [ ] Navigation is logical
- [ ] Images have appropriate alt text
- [ ] Forms are understandable
- [ ] Dynamic updates are announced
- [ ] No unexpected behavior
- [ ] All actions can be completed
- [ ] Error messages are clear

## Common Issues

### 1. Missing or Empty Labels
Screen reader announces: "Edit, blank"

**Fix**: Add proper label
```html
<label for="search">Search</label>
<input type="text" id="search">
```

### 2. Unlabeled Icons
Screen reader announces: "Button" (no description)

**Fix**: Add aria-label
```html
<button aria-label="Close">×</button>
```

### 3. Non-semantic Markup
Screen reader can't identify element purpose

**Fix**: Use semantic HTML or ARIA
```html
<!-- Instead of -->
<div onclick="...">Action</div>

<!-- Use -->
<button onclick="...">Action</button>
```

### 4. Skipped Heading Levels
Confuses document structure

**Fix**: Use sequential heading levels
```html
<h1>Page Title</h1>
<h2>Section</h2>
<h3>Subsection</h3>
<!-- Don't skip from h2 to h4 -->
```

### 5. Images of Text
Alt text can't convey formatting

**Fix**: Use real text instead
```html
<!-- Instead of -->
<img src="heading.png" alt="Welcome">

<!-- Use -->
<h1>Welcome</h1>
```

### 6. Poor Link Text
Context unclear when navigating by links

**Fix**: Make links descriptive
```html
<!-- Instead of -->
<a href="...">click here</a>

<!-- Use -->
<a href="...">View pricing details</a>
```

### 7. No Live Regions
Dynamic updates not announced

**Fix**: Add aria-live
```html
<div role="status" aria-live="polite">
  3 new messages
</div>
```

## Best Practices

1. **Use Semantic HTML First**: HTML5 elements have built-in semantics
2. **Test with Real Screen Readers**: Automated tools can't catch everything
3. **Provide Skip Links**: Help users bypass repetitive content
4. **Use Proper Heading Hierarchy**: Essential for navigation
5. **Label Everything**: Every interactive element needs a label
6. **Manage Focus**: Guide users through complex interactions
7. **Announce Updates**: Use live regions for dynamic content
8. **Be Consistent**: Use patterns consistently across site
9. **Provide Context**: Ensure context is clear without visual cues
10. **Get User Feedback**: Test with actual screen reader users

## Resources

- [WebAIM Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
- [NVDA User Guide](https://www.nvaccess.org/files/nvda/documentation/userGuide.html)
- [VoiceOver User Guide](https://support.apple.com/guide/voiceover/welcome/mac)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Screen Reader Compatibility](https://www.powermapper.com/tests/screen-readers/)

## Related Test Cases

- [test-cases/screen-reader/good-example.html](../test-cases/screen-reader/good-example.html) - Screen reader friendly patterns
- [test-cases/screen-reader/bad-example.html](../test-cases/screen-reader/bad-example.html) - Common screen reader issues
