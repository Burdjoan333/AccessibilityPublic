# Accessibility Review Workflow and Best Practices

This document outlines the recommended workflow for integrating accessibility reviews into your development process and provides best practices for maintaining accessible web applications.

## Table of Contents

- [Development Workflow](#development-workflow)
- [Team Roles and Responsibilities](#team-roles-and-responsibilities)
- [Integration Points](#integration-points)
- [Review Process](#review-process)
- [Best Practices](#best-practices)
- [Continuous Improvement](#continuous-improvement)

---

## Development Workflow

### Phase 1: Planning and Design

**Accessibility Activities:**

1. **Requirements Gathering**
   - Include accessibility requirements in user stories
   - Define target WCAG level (typically 2.1 AA)
   - Identify users with disabilities in personas
   - Consider assistive technology users

2. **Design Review**
   - Review color contrast in mockups
   - Ensure sufficient touch target sizes (44x44px minimum)
   - Plan keyboard navigation flow
   - Design focus indicators
   - Plan for error states and feedback
   - Consider screen reader experience

**Deliverables:**
```
- [ ] Accessibility requirements documented
- [ ] WCAG level defined in project scope
- [ ] Design mockups meet color contrast requirements
- [ ] Keyboard navigation flow documented
- [ ] Focus states designed
- [ ] Error and success states designed
```

### Phase 2: Development

**Accessibility Activities:**

1. **Coding Standards**
   - Use semantic HTML
   - Implement proper ARIA attributes
   - Ensure keyboard accessibility
   - Add alt text to images
   - Associate labels with form fields

2. **Local Testing**
   - Run automated accessibility tests (axe, pa11y)
   - Test keyboard navigation
   - Quick screen reader test
   - Verify color contrast

**Developer Checklist:**
```
Before committing code:
- [ ] Ran automated accessibility tests
- [ ] Tested keyboard navigation
- [ ] Verified color contrast
- [ ] Added appropriate alt text
- [ ] Associated form labels
- [ ] Used semantic HTML
- [ ] Tested with screen reader (if available)
- [ ] No console errors from accessibility tools
```

### Phase 3: Code Review

**Accessibility Activities:**

1. **Peer Review**
   - Review semantic HTML usage
   - Check ARIA implementation
   - Verify keyboard interaction patterns
   - Review alt text quality
   - Check form label associations

2. **Automated Testing**
   - CI/CD pipeline runs accessibility tests
   - Review test results
   - Address violations before merge

**Code Review Checklist:**
```
- [ ] Semantic HTML used appropriately
- [ ] ARIA attributes used correctly (or not at all if not needed)
- [ ] Keyboard navigation implemented
- [ ] Focus management handled
- [ ] Alt text is descriptive and meaningful
- [ ] Form fields properly labeled
- [ ] Color contrast meets requirements
- [ ] No accessibility test failures
```

### Phase 4: Quality Assurance

**Accessibility Activities:**

1. **Functional Testing**
   - Comprehensive keyboard testing
   - Screen reader testing (NVDA, JAWS, VoiceOver)
   - Zoom and reflow testing
   - Mobile accessibility testing
   - Assistive technology compatibility

2. **Accessibility Audit**
   - Run full automated test suite
   - Conduct manual accessibility review
   - Test with real assistive technologies
   - Document findings

**QA Testing Checklist:**
```
- [ ] Automated tests pass
- [ ] Keyboard navigation fully functional
- [ ] Screen reader testing completed (Windows + Mac)
- [ ] Mobile screen reader testing completed
- [ ] Zoom testing (200% and 400%)
- [ ] Color contrast verified
- [ ] Focus indicators visible and consistent
- [ ] Forms fully accessible
- [ ] Interactive components accessible
- [ ] No accessibility blockers found
```

### Phase 5: Deployment

**Accessibility Activities:**

1. **Pre-deployment Check**
   - Run final automated tests
   - Review accessibility test results
   - Verify no critical issues
   - Update accessibility statement

2. **Post-deployment Monitoring**
   - Monitor for accessibility regressions
   - Set up periodic automated testing
   - Collect user feedback

**Deployment Checklist:**
```
- [ ] All accessibility tests passing
- [ ] No critical or serious violations
- [ ] Moderate issues documented and scheduled
- [ ] Accessibility statement updated
- [ ] Monitoring configured
- [ ] User feedback mechanism in place
```

### Phase 6: Maintenance

**Accessibility Activities:**

1. **Regular Testing**
   - Weekly automated testing
   - Monthly manual reviews
   - Quarterly comprehensive audits
   - Annual WCAG compliance review

2. **Issue Management**
   - Track accessibility issues
   - Prioritize based on severity
   - Fix and verify
   - Document solutions

**Maintenance Checklist:**
```
- [ ] Automated tests running regularly
- [ ] Accessibility issues tracked
- [ ] Regular manual reviews scheduled
- [ ] Team training updated
- [ ] Documentation current
- [ ] Accessibility improvements tracked
```

---

## Team Roles and Responsibilities

### Product Owner / Project Manager

**Responsibilities:**
- Include accessibility in project requirements
- Allocate time and resources for accessibility
- Prioritize accessibility issues
- Champion accessibility within organization
- Ensure accessibility is part of definition of done

**Activities:**
```
- Write accessibility requirements into user stories
- Accept/reject work based on accessibility criteria
- Advocate for accessibility with stakeholders
- Track accessibility metrics
- Celebrate accessibility wins
```

### UX/UI Designer

**Responsibilities:**
- Design accessible interfaces
- Ensure sufficient color contrast
- Design focus states and indicators
- Consider keyboard navigation in layouts
- Design for screen reader users
- Create accessible prototypes

**Activities:**
```
- Use accessibility-friendly color palettes
- Design touch targets at least 44x44px
- Include focus states in all designs
- Document keyboard navigation patterns
- Consider screen reader announcements
- Test designs with accessibility tools
```

### Frontend Developer

**Responsibilities:**
- Implement accessible HTML/CSS/JavaScript
- Use semantic HTML
- Implement ARIA correctly
- Ensure keyboard accessibility
- Test with accessibility tools
- Fix accessibility issues

**Activities:**
```
- Write semantic, valid HTML
- Use ARIA appropriately (and sparingly)
- Implement keyboard event handlers
- Manage focus programmatically
- Add meaningful alt text
- Associate form labels
- Run automated tests
- Test with keyboard and screen readers
```

### Backend Developer

**Responsibilities:**
- Provide accessible data structures
- Support accessible authentication
- Ensure API responses support accessibility
- Handle errors accessibly

**Activities:**
```
- Provide clear, descriptive error messages
- Include accessibility metadata in API responses
- Support accessible file uploads
- Ensure forms can be submitted accessibly
```

### QA Engineer

**Responsibilities:**
- Test accessibility comprehensively
- Use automated and manual testing
- Test with assistive technologies
- Document accessibility issues
- Verify fixes

**Activities:**
```
- Run automated accessibility tests
- Perform keyboard testing
- Test with screen readers
- Test zoom and reflow
- Test on mobile devices
- Document and track issues
- Verify fixes are effective
```

### DevOps Engineer

**Responsibilities:**
- Integrate accessibility testing into CI/CD
- Set up automated testing pipelines
- Monitor accessibility metrics
- Configure testing tools

**Activities:**
```
- Add accessibility tests to CI/CD pipeline
- Configure test thresholds and rules
- Set up reporting and dashboards
- Monitor test results
- Alert team to regressions
```

---

## Integration Points

### 1. Version Control (Git)

**Pre-commit Hooks:**

```bash
# .git/hooks/pre-commit
#!/bin/bash

echo "Running accessibility tests..."

# Run axe tests on changed files
npm run test:axe:staged

if [ $? -ne 0 ]; then
    echo "❌ Accessibility tests failed. Please fix issues before committing."
    exit 1
fi

echo "✅ Accessibility tests passed"
```

**Commit Message Template:**

```
[TYPE] Brief description

Detailed description of changes

Accessibility impact:
- [ ] No accessibility impact
- [ ] Accessibility improvements made
- [ ] Accessibility tests added/updated
- [ ] Known accessibility issues (documented in ticket)

Testing:
- [ ] Automated accessibility tests pass
- [ ] Keyboard navigation tested
- [ ] Screen reader tested (if applicable)

Refs: #ISSUE-123
```

### 2. Continuous Integration (CI/CD)

**GitHub Actions Example:**

```yaml
name: Accessibility CI

on: [push, pull_request]

jobs:
  accessibility:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '14'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run accessibility tests
        run: npm run test:accessibility
      
      - name: Upload results
        uses: actions/upload-artifact@v2
        if: always()
        with:
          name: accessibility-reports
          path: reports/
      
      - name: Check for critical issues
        run: |
          CRITICAL=$(jq '.violations | map(select(.impact == "critical")) | length' reports/axe-results.json)
          if [ "$CRITICAL" -gt 0 ]; then
            echo "❌ Found $CRITICAL critical accessibility issues"
            exit 1
          fi
```

**Quality Gates:**

```yaml
# Set thresholds for passing
quality-gates:
  accessibility:
    critical-violations: 0
    serious-violations: 0
    moderate-violations: 10  # Allow some, but track
    minor-violations: 20
    
    # Lighthouse scores
    lighthouse-accessibility-score: 90
```

### 3. Pull Request Process

**PR Template:**

```markdown
## Description
[Description of changes]

## Accessibility Checklist

- [ ] Automated accessibility tests pass
- [ ] Keyboard navigation works correctly
- [ ] Tested with screen reader (specify which: NVDA/VoiceOver/etc.)
- [ ] Color contrast verified
- [ ] Focus indicators visible
- [ ] Form labels associated
- [ ] Alt text added/updated
- [ ] ARIA used appropriately
- [ ] No new accessibility violations introduced

## Testing Notes
[Describe accessibility testing performed]

## Screenshots/Videos
[If applicable, especially for interactive features]

## Accessibility Impact
- [ ] No impact
- [ ] Improvement
- [ ] New accessible feature
- [ ] Fix for existing issue

## Related Issues
Closes #[issue number]
```

**PR Review Checklist for Reviewers:**

```
Code Review:
- [ ] Semantic HTML used
- [ ] ARIA used correctly (or not used if not needed)
- [ ] Keyboard handlers implemented
- [ ] Focus management correct
- [ ] Alt text meaningful

Testing:
- [ ] Automated tests reviewed
- [ ] Keyboard navigation tested
- [ ] Screen reader tested (if major change)
- [ ] No regressions introduced
```

### 4. Issue Tracking

**Accessibility Issue Template:**

```markdown
## Accessibility Issue

**WCAG Criterion**: [e.g., 1.4.3 Contrast (Minimum)]
**Level**: [A / AA / AAA]
**Severity**: [Critical / Serious / Moderate / Minor]

### Description
[Clear description of the accessibility issue]

### Location
- **URL**: [Page URL]
- **Component**: [Specific component or section]
- **Selector**: [CSS selector if applicable]

### Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Current Behavior
[What happens now]

### Expected Behavior
[What should happen]

### Impact
[Who is affected and how]

### Recommendation
[Suggested fix]

### Testing
[How to verify the fix]

### Screenshots/Evidence
[If applicable]

### Environment
- **Browser**: [e.g., Chrome 96]
- **Screen Reader**: [If applicable, e.g., NVDA 2021.2]
- **OS**: [e.g., Windows 10]
```

**Priority Labels:**

```
🔴 accessibility-critical: Blocks users from completing tasks
🟠 accessibility-serious: Significant barrier for users
🟡 accessibility-moderate: Some users may have difficulty
🟢 accessibility-minor: Minor inconvenience
```

---

## Review Process

### Weekly Accessibility Review

**Duration**: 30-60 minutes  
**Frequency**: Weekly  
**Participants**: Development team, QA, Designer

**Agenda:**

1. **Review Automated Test Results** (10 min)
   - Check CI/CD test results
   - Review any new violations
   - Discuss trends

2. **Review Open Issues** (15 min)
   - Prioritize new accessibility issues
   - Review progress on existing issues
   - Assign or re-assign issues

3. **Quick Manual Testing** (20 min)
   - Rotate testing responsibilities
   - Test recent changes
   - Keyboard and screen reader spot checks

4. **Learning and Discussion** (15 min)
   - Share accessibility learnings
   - Discuss challenging issues
   - Review new techniques or tools

**Action Items:**
```
- [ ] Review test results and trends
- [ ] Prioritize top 3 issues for next sprint
- [ ] Assign testing responsibilities
- [ ] Schedule any needed training
- [ ] Update documentation
```

### Sprint Accessibility Review

**Duration**: 1-2 hours  
**Frequency**: End of each sprint  
**Participants**: Full team including stakeholders

**Agenda:**

1. **Sprint Accessibility Summary** (15 min)
   - Accessibility work completed
   - Issues fixed
   - New features reviewed
   - Metrics and trends

2. **Comprehensive Testing** (45 min)
   - Manual accessibility review of sprint work
   - Screen reader testing
   - Keyboard navigation testing
   - Mobile accessibility testing

3. **Issue Review and Planning** (20 min)
   - Review outstanding issues
   - Plan accessibility work for next sprint
   - Identify training needs

4. **Retrospective** (10 min)
   - What went well
   - What could be improved
   - Action items for next sprint

### Quarterly Accessibility Audit

**Duration**: 1-2 days  
**Frequency**: Quarterly  
**Participants**: Accessibility specialist or external auditor

**Activities:**

1. **Comprehensive Automated Testing**
   - Full site scan with multiple tools
   - Compare results across tools
   - Trend analysis

2. **Manual Accessibility Review**
   - Sample of key pages
   - Complex interactive components
   - Critical user journeys

3. **Assistive Technology Testing**
   - Multiple screen readers
   - Voice control software
   - Switch access
   - Screen magnification

4. **Report and Recommendations**
   - Detailed findings report
   - Prioritized issues list
   - Remediation plan
   - Training recommendations

---

## Best Practices

### 1. Accessibility First

**Start with Accessibility:**
- Consider accessibility from the beginning
- Don't treat it as an afterthought
- Make it part of the definition of done

**Example User Story:**
```
As a user with a screen reader
I want to navigate the product catalog using keyboard only
So that I can browse and purchase products independently

Acceptance Criteria:
- All products are keyboard accessible
- Product images have descriptive alt text
- Add to cart button is clearly labeled
- Screen reader announces product details
- Keyboard focus is always visible
```

### 2. Use Semantic HTML

**Good:**
```html
<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>

<main>
  <h1>Page Title</h1>
  <article>
    <h2>Article Title</h2>
    <p>Article content...</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Company Name</p>
</footer>
```

**Bad:**
```html
<div class="header">
  <div class="nav">
    <div class="link">Home</div>
    <div class="link">About</div>
  </div>
</div>

<div class="content">
  <div class="title">Page Title</div>
  <div class="article">
    <div class="article-title">Article Title</div>
    <div>Article content...</div>
  </div>
</div>
```

### 3. ARIA: Use Sparingly and Correctly

**First Rule of ARIA:**
> If you can use a native HTML element or attribute, do that instead of ARIA.

**Good (Native HTML):**
```html
<button type="button">Click Me</button>
```

**Unnecessary ARIA:**
```html
<div role="button" tabindex="0" 
     onclick="handleClick()" 
     onkeypress="handleKeyPress()">Click Me</div>
```

**When ARIA is Appropriate:**
```html
<!-- For complex custom widgets -->
<div role="tablist">
  <button role="tab" aria-selected="true" aria-controls="panel1">
    Tab 1
  </button>
  <button role="tab" aria-selected="false" aria-controls="panel2">
    Tab 2
  </button>
</div>

<!-- For live regions -->
<div role="status" aria-live="polite" aria-atomic="true">
  Item added to cart
</div>

<!-- For labeling and describing -->
<button aria-label="Close dialog">
  <span aria-hidden="true">×</span>
</button>
```

### 4. Keyboard Navigation Patterns

**Follow Established Patterns:**

| Component | Keys | Behavior |
|-----------|------|----------|
| Tabs | Arrow keys | Navigate tabs |
|  | Tab | Move to tab panel |
|  | Enter/Space | Activate tab |
| Menu | Arrow keys | Navigate menu items |
|  | Enter | Activate menu item |
|  | Esc | Close menu |
| Dialog | Esc | Close dialog |
|  | Tab | Cycle through dialog controls |
| Combobox | Arrow keys | Navigate options |
|  | Enter | Select option |
|  | Esc | Close and cancel |

### 5. Test Early and Often

**Daily:**
- Run automated tests
- Quick keyboard navigation test

**Weekly:**
- Screen reader spot check
- Review test results

**Sprint:**
- Comprehensive manual testing
- Test new features thoroughly

**Quarterly:**
- Full accessibility audit
- Test with multiple assistive technologies

### 6. Progressive Enhancement

Build accessible by default:

```html
<!-- 1. Start with semantic HTML -->
<a href="/submit" class="button">Submit Form</a>

<!-- 2. Enhance with JavaScript -->
<button type="submit" class="button">Submit Form</button>

<!-- 3. Add ARIA only if needed -->
<button type="submit" 
        aria-describedby="submit-help"
        class="button">
  Submit Form
</button>
<span id="submit-help" class="sr-only">
  This will submit the form and cannot be undone
</span>
```

### 7. Write Descriptive Alt Text

**Good Alt Text:**
```html
<!-- Informational image -->
<img src="chart.png" alt="Sales increased 25% in Q4 2025">

<!-- Functional image (button/link) -->
<a href="/search">
  <img src="search-icon.png" alt="Search">
</a>

<!-- Decorative image -->
<img src="divider.png" alt="" role="presentation">

<!-- Complex image -->
<img src="org-chart.png" 
     alt="Organizational chart showing reporting structure"
     longdesc="org-chart-description.html">
```

**Bad Alt Text:**
```html
<!-- Too vague -->
<img src="chart.png" alt="chart">

<!-- Redundant -->
<img src="photo.jpg" alt="Image of a dog">

<!-- Filename -->
<img src="IMG_1234.jpg" alt="IMG_1234.jpg">
```

### 8. Form Accessibility

**Best Practices:**

```html
<form>
  <!-- Use labels -->
  <label for="username">Username</label>
  <input type="text" id="username" name="username" required>
  
  <!-- Provide instructions -->
  <label for="password">
    Password
    <span class="hint" id="password-hint">
      Must be at least 8 characters
    </span>
  </label>
  <input type="password" 
         id="password" 
         name="password"
         aria-describedby="password-hint"
         required>
  
  <!-- Group related fields -->
  <fieldset>
    <legend>Shipping Address</legend>
    <label for="street">Street</label>
    <input type="text" id="street" name="street">
    <!-- more address fields -->
  </fieldset>
  
  <!-- Clear error messages -->
  <div role="alert" class="error" id="form-errors">
    <h2>Please fix the following errors:</h2>
    <ul>
      <li><a href="#username">Username is required</a></li>
    </ul>
  </div>
  
  <button type="submit">Submit</button>
</form>
```

### 9. Focus Management

**Manage Focus for Dynamic Content:**

```javascript
// When opening a modal
function openModal() {
  const modal = document.getElementById('modal');
  const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  
  modal.classList.add('open');
  
  // Save current focus
  previousFocus = document.activeElement;
  
  // Move focus to modal
  firstFocusable.focus();
  
  // Trap focus in modal
  modal.addEventListener('keydown', trapFocus);
}

// When closing modal
function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('open');
  modal.removeEventListener('keydown', trapFocus);
  
  // Return focus to previous element
  if (previousFocus) {
    previousFocus.focus();
  }
}

// Focus trap function
function trapFocus(e) {
  if (e.key === 'Tab') {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  }
}
```

### 10. Document Accessibility Features

**In Code Comments:**
```javascript
/**
 * Custom dropdown component
 * 
 * Accessibility features:
 * - Keyboard navigation with Arrow keys
 * - Enter/Space to select
 * - Esc to close
 * - Announces selected option to screen readers
 * - Maintains focus on trigger after selection
 */
```

**In Component Documentation:**
```markdown
## Dropdown Component

### Accessibility

- **Keyboard**: Full keyboard support
  - Arrow keys: Navigate options
  - Enter/Space: Select option
  - Esc: Close dropdown
- **Screen Reader**: Proper ARIA labels and states
- **Focus Management**: Maintains focus appropriately
- **WCAG Level**: AA compliant
```

---

## Continuous Improvement

### Metrics to Track

1. **Automated Test Results**
   - Number of violations by severity
   - Violations over time (trending down)
   - Test coverage

2. **Manual Review Findings**
   - Issues found in manual testing
   - Time to remediation
   - Recurring issue patterns

3. **Lighthouse Scores**
   - Accessibility score over time
   - Performance impact of accessibility features

4. **User Feedback**
   - Accessibility-related support tickets
   - User feedback from people with disabilities
   - Assistive technology compatibility reports

5. **Process Metrics**
   - Accessibility issues in sprint
   - Time spent on accessibility
   - Training participation

### Regular Training

**Monthly Topics:**
- Month 1: Introduction to Web Accessibility
- Month 2: Semantic HTML and ARIA
- Month 3: Keyboard Accessibility
- Month 4: Screen Reader Testing
- Month 5: Forms and Error Handling
- Month 6: Color and Contrast
- Month 7: Mobile Accessibility
- Month 8: Accessible JavaScript
- Month 9: Testing Tools and Techniques
- Month 10: WCAG 2.1 Deep Dive
- Month 11: Advanced ARIA Patterns
- Month 12: Accessibility Review and Certification

### Stay Current

- Follow accessibility experts on social media
- Subscribe to accessibility newsletters
- Attend accessibility conferences
- Participate in accessibility communities
- Review WCAG updates and new guidelines
- Test with latest assistive technologies

---

## Resources

### Standards and Guidelines
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Section 508 Standards](https://www.section508.gov/)

### Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [pa11y](https://pa11y.org/)

### Learning Resources
- [WebAIM](https://webaim.org/)
- [A11ycasts](https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g)
- [Inclusive Components](https://inclusive-components.design/)
- [The A11Y Project](https://www.a11yproject.com/)

---

**Document Version**: 1.0.0  
**Last Updated**: 2026-01-09
