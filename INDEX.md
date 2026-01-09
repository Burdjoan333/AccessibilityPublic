# Documentation Index

Quick reference to all documentation and resources in this framework.

## 🎯 Getting Started

| Document | Description | Time to Read |
|----------|-------------|--------------|
| [QUICKSTART.md](./QUICKSTART.md) | Get up and running in 5 minutes | 5 min |
| [README.md](./README.md) | Complete framework overview | 15 min |
| [FAQ.md](./FAQ.md) | Answers to common questions | 10 min |

## 📋 Testing Guides

| Document | Description | Use Case |
|----------|-------------|----------|
| [ACCESSIBILITY_TESTING_GUIDE.md](./ACCESSIBILITY_TESTING_GUIDE.md) | How to run automated tests with axe, pa11y, Lighthouse | Automated testing |
| [MANUAL_REVIEW_GUIDE.md](./MANUAL_REVIEW_GUIDE.md) | Step-by-step manual testing procedures | Manual testing |
| [WCAG-2.1-CHECKLIST.md](./WCAG-2.1-CHECKLIST.md) | Complete WCAG 2.1 AA compliance checklist | Compliance audits |

## 🔄 Workflow & Process

| Document | Description | Audience |
|----------|-------------|----------|
| [WORKFLOW.md](./WORKFLOW.md) | Development workflow and best practices | All team members |
| [COMMON_ISSUES.md](./COMMON_ISSUES.md) | Quick reference for common problems and fixes | Developers |

## 🛠️ Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Node.js dependencies and npm scripts |
| `.pa11yrc` | pa11y test configuration |
| `.gitignore` | Git ignore rules |
| `config/axe.config.js` | axe-core configuration and rules |
| `config/lighthouse.config.js` | Lighthouse audit configuration |

## 🧪 Test Files

| File | Purpose |
|------|---------|
| `tests/axe-tests.js` | axe-core test runner |
| `tests/pa11y-tests.js` | pa11y test runner |
| `tests/verify-install.js` | Verify tool installation |
| `run-tests.sh` | Simple bash script to run all tests |

## 📝 Templates

| Template | Purpose |
|----------|---------|
| `templates/axe-test-template.js` | Starting point for axe tests |
| `templates/pa11y-test-template.js` | Starting point for pa11y tests |
| `templates/manual-test-template.md` | Manual testing report template |
| `templates/issue-report-template.md` | Accessibility issue report template |

## 📄 Examples

| File | Purpose |
|------|---------|
| `examples/sample-page.html` | Sample accessible HTML page for testing |

## 📚 External Resources

### WCAG Standards
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [Understanding WCAG 2.1](https://www.w3.org/WAI/WCAG21/Understanding/)
- [WCAG Techniques](https://www.w3.org/WAI/WCAG21/Techniques/)

### Testing Tools
- [axe-core GitHub](https://github.com/dequelabs/axe-core)
- [axe DevTools Browser Extension](https://www.deque.com/axe/devtools/)
- [pa11y Documentation](https://pa11y.org/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)

### Screen Readers
- [NVDA (Windows, Free)](https://www.nvaccess.org/)
- [JAWS (Windows, Commercial)](https://www.freedomscientific.com/products/software/jaws/)
- VoiceOver (Mac/iOS, Built-in) - Press Cmd+F5
- TalkBack (Android, Built-in) - Settings > Accessibility

### Learning Resources
- [WebAIM](https://webaim.org/) - Web accessibility articles and resources
- [The A11Y Project](https://www.a11yproject.com/) - Community-driven accessibility resources
- [Inclusive Components](https://inclusive-components.design/) - Accessible component patterns
- [A11ycasts YouTube Series](https://www.youtube.com/playlist?list=PLNYkxOF6rcICWx0C9LVWWVqvHlYJyqw7g)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

### Browser Extensions
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/extension/)
- [HeadingsMap](https://github.com/dzc34/headingsMap)
- [Accessibility Insights](https://accessibilityinsights.io/)

### Color & Contrast Tools
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/)
- [Color Oracle](https://colororacle.org/) - Color blindness simulator

## 🗂️ Document Organization by Role

### For Developers
1. Start: QUICKSTART.md
2. Testing: ACCESSIBILITY_TESTING_GUIDE.md
3. Issues: COMMON_ISSUES.md
4. Workflow: WORKFLOW.md
5. Reference: FAQ.md

### For QA Engineers
1. Start: README.md
2. Automated: ACCESSIBILITY_TESTING_GUIDE.md
3. Manual: MANUAL_REVIEW_GUIDE.md
4. Compliance: WCAG-2.1-CHECKLIST.md
5. Templates: templates/*.md

### For Designers
1. Overview: README.md
2. Standards: WCAG-2.1-CHECKLIST.md (sections 1.4, 2.4)
3. Common Issues: COMMON_ISSUES.md
4. Workflow: WORKFLOW.md (Design Review section)

### For Project Managers
1. Overview: README.md
2. Workflow: WORKFLOW.md
3. Standards: WCAG-2.1-CHECKLIST.md
4. FAQ: FAQ.md

### For Accessibility Specialists
1. Complete Review: MANUAL_REVIEW_GUIDE.md
2. Checklist: WCAG-2.1-CHECKLIST.md
3. Automated: ACCESSIBILITY_TESTING_GUIDE.md
4. Workflow: WORKFLOW.md

## 📊 WCAG Coverage

### By Principle
- **Perceivable**: WCAG-2.1-CHECKLIST.md (Sections 1.1-1.4)
- **Operable**: WCAG-2.1-CHECKLIST.md (Sections 2.1-2.5)
- **Understandable**: WCAG-2.1-CHECKLIST.md (Sections 3.1-3.3)
- **Robust**: WCAG-2.1-CHECKLIST.md (Section 4.1)

### By Testing Method
- **Automated**: ACCESSIBILITY_TESTING_GUIDE.md
- **Manual**: MANUAL_REVIEW_GUIDE.md
- **Both**: WCAG-2.1-CHECKLIST.md

## 🔍 Finding Specific Topics

### Keyboard Accessibility
- Manual testing: MANUAL_REVIEW_GUIDE.md (Keyboard Navigation section)
- Workflow: WORKFLOW.md (Best Practices section)
- Checklist: WCAG-2.1-CHECKLIST.md (Guideline 2.1)

### Screen Readers
- Testing guide: MANUAL_REVIEW_GUIDE.md (Screen Reader Testing section)
- Download links: This file (External Resources section)
- Issues: COMMON_ISSUES.md

### Color Contrast
- Testing: MANUAL_REVIEW_GUIDE.md (Color and Contrast section)
- Tools: This file (Color & Contrast Tools section)
- Standards: WCAG-2.1-CHECKLIST.md (1.4.3, 1.4.11)
- Quick fixes: COMMON_ISSUES.md

### Forms
- Manual testing: MANUAL_REVIEW_GUIDE.md (Form Accessibility section)
- Best practices: WORKFLOW.md (Form Accessibility section)
- Checklist: WCAG-2.1-CHECKLIST.md (1.3.1, 3.3.x)
- Common issues: COMMON_ISSUES.md

### CI/CD Integration
- Detailed guide: WORKFLOW.md (Integration Points section)
- Quick start: ACCESSIBILITY_TESTING_GUIDE.md (CI/CD Integration section)
- Examples: WORKFLOW.md (GitHub Actions, GitLab, Jenkins)

### ARIA
- Best practices: WORKFLOW.md (ARIA section)
- Testing: ACCESSIBILITY_TESTING_GUIDE.md
- Standards: WCAG-2.1-CHECKLIST.md (4.1.2)

## 💡 Quick Tips

- **New to accessibility?** Start with QUICKSTART.md and FAQ.md
- **Need to test now?** Run `./run-tests.sh <url>`
- **Compliance audit?** Use WCAG-2.1-CHECKLIST.md
- **Found an issue?** Use templates/issue-report-template.md
- **Setting up CI/CD?** See WORKFLOW.md Integration Points
- **Manual testing?** Follow MANUAL_REVIEW_GUIDE.md step-by-step

## 📞 Support

If you can't find what you need:
1. Check FAQ.md for common questions
2. Search this index for relevant topics
3. Review the complete documentation
4. Consult external resources listed above

---

**Last Updated**: 2026-01-09  
**Framework Version**: 1.0.0
