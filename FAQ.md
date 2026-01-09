# Frequently Asked Questions (FAQ)

## General Questions

### What is web accessibility?

Web accessibility ensures that websites and applications are usable by everyone, including people with disabilities who use assistive technologies like screen readers, keyboard-only navigation, or voice control.

### Why is accessibility important?

- **Legal compliance**: Many countries require WCAG compliance (ADA, Section 508, European Accessibility Act)
- **Inclusive design**: Reaches 15% of global population with disabilities
- **Better UX**: Improves usability for all users
- **SEO benefits**: Semantic HTML and good structure help search engines
- **Business value**: Expands market reach

### What is WCAG?

WCAG (Web Content Accessibility Guidelines) are international standards for web accessibility. WCAG 2.1 Level AA is the most commonly required compliance level.

## Testing Questions

### How much can automated tools detect?

Automated tools can detect approximately 30-57% of accessibility issues. Manual testing is essential for comprehensive coverage.

### Which tool should I use?

Use a combination:
- **axe-core**: Fast, accurate, developer-friendly
- **pa11y**: Great for automation and CI/CD
- **Lighthouse**: Comprehensive audits with performance metrics
- **Manual testing**: Required for complete coverage

### How often should I test?

- **During development**: Run automated tests with each change
- **Before commit**: Quick keyboard and automated test
- **Sprint review**: Comprehensive manual review
- **Before release**: Full accessibility audit
- **Ongoing**: Regular monitoring for regressions

### Do I need to test with real screen readers?

Yes! Automated tools can't fully evaluate the screen reader experience. Test with:
- NVDA (Windows, free)
- JAWS (Windows, commercial)
- VoiceOver (Mac/iOS, built-in)
- TalkBack (Android, built-in)

## Technical Questions

### What's the difference between axe-core and pa11y?

- **axe-core**: JavaScript library, runs in browser, highly accurate, best for component testing
- **pa11y**: CLI tool, runs headless browser, great for full page testing and CI/CD

### Can I test pages behind authentication?

Yes! Both tools support authentication:
```bash
# pa11y with headers
pa11y --header "Cookie: session=abc123" https://example.com

# axe with Puppeteer login
// See examples in tests/axe-tests.js
```

### How do I test dynamic content?

Use actions with pa11y:
```javascript
pa11y('https://example.com', {
  actions: [
    'click element #button',
    'wait for element #result to be visible'
  ]
});
```

### Can I ignore certain rules?

Yes, but document why:
```javascript
// axe configuration
{
  rules: {
    'color-contrast': { enabled: false } // Disabled because: reason
  }
}
```

## WCAG Questions

### What's the difference between Level A, AA, and AAA?

- **Level A**: Minimum accessibility (critical issues)
- **Level AA**: Recommended standard (most legal requirements)
- **Level AAA**: Enhanced accessibility (not always achievable for all content)

### What contrast ratio do I need?

- Normal text (< 18pt): **4.5:1** minimum
- Large text (≥ 18pt or ≥ 14pt bold): **3:1** minimum
- UI components: **3:1** minimum

### Do all images need alt text?

- **Informational images**: Yes, describe the content
- **Functional images** (buttons/links): Yes, describe the function
- **Decorative images**: Use empty alt="" to hide from screen readers

### Do I need to support IE11?

WCAG doesn't require specific browser support, but accessibility features must work in browsers your users actually use. Focus on modern browsers with good assistive technology support.

## Implementation Questions

### How do I make a div accessible?

Don't use divs for interactive elements! Use semantic HTML:
- Buttons: `<button>`
- Links: `<a href="">`
- Form inputs: `<input>`, `<select>`, etc.

If you must use a div, add full keyboard support and ARIA (but native HTML is always better).

### When should I use ARIA?

**First Rule of ARIA**: Don't use ARIA if native HTML works!

Use ARIA for:
- Custom widgets (tabs, accordions, etc.)
- Live regions
- Additional context
- Complex relationships

### How do I test keyboard navigation?

1. Unplug your mouse
2. Use Tab to move forward, Shift+Tab to move backward
3. Use Enter/Space to activate
4. Use Arrow keys for menus, tabs, etc.
5. Use Esc to close dialogs

### What if I have a accessibility violation I can't fix?

1. **Confirm it's real**: Not all automated findings are violations
2. **Prioritize by impact**: Fix critical issues first
3. **Document**: Explain why if truly unavoidable
4. **Provide alternatives**: Offer alternative ways to access content
5. **Plan remediation**: Schedule fix if complex

## CI/CD Questions

### How do I integrate into GitHub Actions?

See WORKFLOW.md for examples. Basic setup:
```yaml
- run: npm install
- run: npm run test:accessibility
- uses: actions/upload-artifact@v2
  with:
    path: reports/
```

### Should tests fail the build?

Recommended approach:
- **Critical violations**: Fail build
- **Serious violations**: Fail build or require approval
- **Moderate/Minor**: Warn but allow (track in reports)

### How long do tests take?

- **axe-core**: 1-5 seconds per page
- **pa11y**: 5-15 seconds per page
- **Lighthouse**: 30-60 seconds per page
- **Manual review**: 30-60 minutes per page

## Support Questions

### Where can I learn more?

- [WebAIM](https://webaim.org/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11ycasts YouTube](https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g)
- [The A11Y Project](https://www.a11yproject.com/)

### How do I report issues?

Use the issue template in `templates/issue-report-template.md`

### Can I contribute?

Yes! Follow standard contribution practices:
1. Review existing issues/PRs
2. Create issue before large changes
3. Follow code standards
4. Include tests
5. Update documentation

### Who can I contact for help?

- Review documentation in this repository
- Check community resources (WebAIM, A11Y Project)
- Consult accessibility specialists
- Join accessibility communities (Twitter, Discord, Slack)

## Quick Answers

**Q: Do I need to make everything keyboard accessible?**  
A: Yes! All functionality must be available via keyboard.

**Q: Can I use placeholder as a label?**  
A: No! Placeholders disappear and aren't reliably announced. Use proper labels.

**Q: Is PDF accessible?**  
A: PDFs can be accessible but require special tagging. HTML is usually better.

**Q: Do modals need to trap focus?**  
A: Yes! Users should only be able to tab within an open modal.

**Q: Should I use role="button" or <button>?**  
A: Use `<button>`! Native HTML is always preferred.

**Q: How do I test on mobile?**  
A: Use TalkBack (Android) or VoiceOver (iOS) with gestures.

**Q: Can automated tests replace manual testing?**  
A: No! Use both for comprehensive coverage.

**Q: Is accessibility expensive?**  
A: It's cheaper when built in from the start. Retrofitting is costly.

**Q: Does accessibility slow development?**  
A: Initially yes, but speeds up with practice and prevents costly fixes later.

**Q: Is accessibility just for blind users?**  
A: No! It benefits users with visual, motor, auditory, cognitive, and temporary disabilities.
