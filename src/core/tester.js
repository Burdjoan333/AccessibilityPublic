/**
 * Accessibility Tester Core Module
 * Handles automated accessibility testing using axe-core principles
 */

class AccessibilityTester {
  constructor(config = {}) {
    this.config = {
      rules: config.rules || {},
      wcagLevel: config.wcagLevel || 'AA',
      standards: config.standards || ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
      ...config
    };
  }

  /**
   * Test HTML content for accessibility issues
   * @param {string} content - HTML content or URL
   * @param {Object} options - Test options
   * @returns {Promise<Object>} Test results
   */
  async test(content, options = {}) {
    const testOptions = { ...this.config, ...options };
    
    // Simulate axe-core style testing
    const results = {
      url: content,
      timestamp: new Date().toISOString(),
      violations: [],
      passes: [],
      incomplete: [],
      inapplicable: []
    };

    try {
      // Parse HTML content
      const checks = this.performChecks(content, testOptions);
      
      results.violations = checks.violations;
      results.passes = checks.passes;
      results.incomplete = checks.incomplete;
      results.inapplicable = checks.inapplicable;

      // Add summary
      results.summary = {
        violations: results.violations.length,
        passes: results.passes.length,
        incomplete: results.incomplete.length,
        inapplicable: results.inapplicable.length
      };

    } catch (error) {
      results.error = error.message;
    }

    return results;
  }

  /**
   * Perform accessibility checks on content
   * @param {string} content - HTML content
   * @param {Object} options - Test options
   * @returns {Object} Check results
   */
  performChecks(content, options) {
    const checks = {
      violations: [],
      passes: [],
      incomplete: [],
      inapplicable: []
    };

    // Check for common accessibility issues
    checks.violations.push(...this.checkImages(content));
    checks.violations.push(...this.checkHeadings(content));
    checks.violations.push(...this.checkForms(content));
    checks.violations.push(...this.checkLinks(content));
    checks.violations.push(...this.checkARIA(content));
    checks.violations.push(...this.checkColorContrast(content));
    checks.violations.push(...this.checkKeyboardAccess(content));
    checks.violations.push(...this.checkLanguage(content));

    // Check for passes (elements that meet accessibility standards)
    checks.passes.push(...this.checkPassingElements(content));

    return checks;
  }

  /**
   * Check image accessibility
   */
  checkImages(content) {
    const violations = [];
    const imgRegex = /<img[^>]*>/gi;
    const matches = content.match(imgRegex) || [];

    matches.forEach((img, index) => {
      if (!img.includes('alt=')) {
        violations.push({
          id: 'image-alt',
          impact: 'critical',
          description: 'Images must have alternate text',
          help: 'All images must have an alt attribute',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/image-alt',
          nodes: [{
            html: img,
            target: [`img:nth-child(${index + 1})`],
            failureSummary: 'Missing alt attribute'
          }]
        });
      } else if (img.includes('alt=""') && !img.includes('role="presentation"')) {
        // Empty alt without role presentation might be intentional but flag as incomplete
      }
    });

    return violations;
  }

  /**
   * Check heading structure
   */
  checkHeadings(content) {
    const violations = [];
    const h1Regex = /<h1[^>]*>.*?<\/h1>/gi;
    const h1Matches = content.match(h1Regex) || [];

    if (h1Matches.length === 0) {
      violations.push({
        id: 'page-has-heading-one',
        impact: 'moderate',
        description: 'Page should contain a level-one heading',
        help: 'Page must have a h1 element',
        helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/page-has-heading-one',
        nodes: [{
          html: '<html>',
          target: ['html'],
          failureSummary: 'No h1 heading found'
        }]
      });
    }

    if (h1Matches.length > 1) {
      violations.push({
        id: 'page-has-heading-one',
        impact: 'moderate',
        description: 'Page should contain only one level-one heading',
        help: 'Page should have only one h1 element',
        helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/page-has-heading-one',
        nodes: [{
          html: h1Matches.join(', '),
          target: ['html'],
          failureSummary: `Multiple h1 headings found (${h1Matches.length})`
        }]
      });
    }

    return violations;
  }

  /**
   * Check form accessibility
   */
  checkForms(content) {
    const violations = [];
    const inputRegex = /<input[^>]*>/gi;
    const matches = content.match(inputRegex) || [];

    matches.forEach((input, index) => {
      const hasLabel = content.includes(`for=`) || input.includes('aria-label') || input.includes('aria-labelledby');
      const isHidden = input.includes('type="hidden"');
      
      if (!hasLabel && !isHidden) {
        violations.push({
          id: 'label',
          impact: 'critical',
          description: 'Form elements must have labels',
          help: 'All form inputs should have associated labels',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/label',
          nodes: [{
            html: input,
            target: [`input:nth-child(${index + 1})`],
            failureSummary: 'Form element has no label'
          }]
        });
      }
    });

    return violations;
  }

  /**
   * Check link accessibility
   */
  checkLinks(content) {
    const violations = [];
    const linkRegex = /<a[^>]*>.*?<\/a>/gi;
    const matches = content.match(linkRegex) || [];

    matches.forEach((link, index) => {
      if (!link.includes('href=')) {
        violations.push({
          id: 'link-name',
          impact: 'serious',
          description: 'Links must have discernible text',
          help: 'Links must have an href attribute',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/link-name',
          nodes: [{
            html: link,
            target: [`a:nth-child(${index + 1})`],
            failureSummary: 'Link has no href attribute'
          }]
        });
      }

      const textContent = link.replace(/<[^>]*>/g, '').trim();
      if (!textContent && !link.includes('aria-label') && !link.includes('title=')) {
        violations.push({
          id: 'link-name',
          impact: 'serious',
          description: 'Links must have discernible text',
          help: 'Links must have text or an accessible name',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/link-name',
          nodes: [{
            html: link,
            target: [`a:nth-child(${index + 1})`],
            failureSummary: 'Link has no accessible name'
          }]
        });
      }
    });

    return violations;
  }

  /**
   * Check ARIA usage
   */
  checkARIA(content) {
    const violations = [];
    const ariaRegex = /aria-[a-z]+="[^"]*"/gi;
    const matches = content.match(ariaRegex) || [];

    // Check for common ARIA issues
    if (content.includes('aria-hidden="true"')) {
      const ariaHiddenRegex = /<[^>]*aria-hidden="true"[^>]*>.*?<\/[^>]+>/gi;
      const hiddenMatches = content.match(ariaHiddenRegex) || [];
      
      hiddenMatches.forEach((element, index) => {
        // Check if focusable elements are hidden
        if (element.includes('<button') || element.includes('<a') || element.includes('<input')) {
          violations.push({
            id: 'aria-hidden-focus',
            impact: 'serious',
            description: 'ARIA hidden element should not contain focusable elements',
            help: 'Elements with aria-hidden="true" should not contain focusable elements',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/aria-hidden-focus',
            nodes: [{
              html: element,
              target: [`[aria-hidden="true"]:nth-child(${index + 1})`],
              failureSummary: 'Focusable element within aria-hidden container'
            }]
          });
        }
      });
    }

    return violations;
  }

  /**
   * Check color contrast
   */
  checkColorContrast(content) {
    const violations = [];
    
    // This would require actual color calculation in a real implementation
    // For now, we flag elements that might have contrast issues
    if (content.includes('style=') && content.includes('color')) {
      violations.push({
        id: 'color-contrast',
        impact: 'serious',
        description: 'Elements must have sufficient color contrast',
        help: 'Ensure color contrast ratio meets WCAG guidelines',
        helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/color-contrast',
        nodes: [{
          html: 'Styled elements found',
          target: ['[style]'],
          failureSummary: 'Color contrast needs manual verification'
        }]
      });
    }

    return violations;
  }

  /**
   * Check keyboard accessibility
   */
  checkKeyboardAccess(content) {
    const violations = [];
    
    // Check for onclick handlers on non-interactive elements
    const onclickRegex = /<div[^>]*onclick[^>]*>/gi;
    const matches = content.match(onclickRegex) || [];

    matches.forEach((element, index) => {
      if (!element.includes('tabindex') && !element.includes('role="button"')) {
        violations.push({
          id: 'keyboard-accessible',
          impact: 'serious',
          description: 'Interactive elements must be keyboard accessible',
          help: 'Elements with click handlers should be keyboard accessible',
          helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/keyboard-accessible',
          nodes: [{
            html: element,
            target: [`div[onclick]:nth-child(${index + 1})`],
            failureSummary: 'Click handler on non-keyboard-accessible element'
          }]
        });
      }
    });

    return violations;
  }

  /**
   * Check language attribute
   */
  checkLanguage(content) {
    const violations = [];
    
    if (!content.includes('<html') || !content.includes('lang=')) {
      violations.push({
        id: 'html-has-lang',
        impact: 'serious',
        description: 'The html element must have a lang attribute',
        help: 'Set the language of the page with the lang attribute',
        helpUrl: 'https://dequeuniversity.com/rules/axe/4.8/html-has-lang',
        nodes: [{
          html: '<html>',
          target: ['html'],
          failureSummary: 'Missing lang attribute on html element'
        }]
      });
    }

    return violations;
  }

  /**
   * Check for passing elements
   */
  checkPassingElements(content) {
    const passes = [];

    // Check for properly implemented elements
    if (content.includes('alt=') && !content.includes('alt=""')) {
      passes.push({
        id: 'image-alt',
        description: 'Images have alternate text',
        nodes: []
      });
    }

    if (content.includes('<label')) {
      passes.push({
        id: 'label',
        description: 'Form elements have labels',
        nodes: []
      });
    }

    return passes;
  }
}

module.exports = AccessibilityTester;
