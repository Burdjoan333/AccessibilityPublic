/**
 * Screen Reader Checker Module
 * Checks for screen reader compatibility including JAWS-specific features
 */

class ScreenReaderChecker {
  constructor(config = {}) {
    this.config = {
      screenReaders: config.screenReaders || ['JAWS', 'NVDA', 'VoiceOver'],
      checkLevel: config.checkLevel || 'comprehensive',
      ...config
    };
  }

  /**
   * Check general screen reader compatibility
   * @param {string} html - HTML content to check
   * @param {Object} options - Check options
   * @returns {Object} Screen reader compatibility results
   */
  check(html, options = {}) {
    const results = {
      timestamp: new Date().toISOString(),
      compatible: true,
      issues: [],
      warnings: [],
      recommendations: [],
      summary: {}
    };

    // Perform various screen reader compatibility checks
    results.issues.push(...this.checkSemanticHTML(html));
    results.issues.push(...this.checkARIAImplementation(html));
    results.issues.push(...this.checkNavigationLandmarks(html));
    results.issues.push(...this.checkTableAccessibility(html));
    results.issues.push(...this.checkListStructure(html));
    results.warnings.push(...this.checkSkipLinks(html));
    results.recommendations.push(...this.checkLiveRegions(html));
    results.recommendations.push(...this.checkFocusManagement(html));

    // Determine overall compatibility
    results.compatible = results.issues.length === 0;
    
    results.summary = {
      totalIssues: results.issues.length,
      totalWarnings: results.warnings.length,
      totalRecommendations: results.recommendations.length,
      compatibilityScore: this.calculateCompatibilityScore(results)
    };

    return results;
  }

  /**
   * Check JAWS-specific compatibility
   * @param {string} html - HTML content to check
   * @returns {Object} JAWS compatibility results
   */
  checkJAWS(html) {
    const results = {
      timestamp: new Date().toISOString(),
      screenReader: 'JAWS',
      compatible: true,
      issues: [],
      warnings: [],
      recommendations: [],
      jawsSpecific: {}
    };

    // JAWS-specific checks
    results.issues.push(...this.checkJAWSTableNavigation(html));
    results.issues.push(...this.checkJAWSFormMode(html));
    results.warnings.push(...this.checkJAWSHeadingNavigation(html));
    results.recommendations.push(...this.checkJAWSKeyboardShortcuts(html));
    
    // JAWS virtual cursor compatibility
    results.jawsSpecific.virtualCursorSupport = this.checkVirtualCursorSupport(html);
    results.jawsSpecific.formModeSupport = this.checkFormModeSupport(html);
    results.jawsSpecific.tableNavigationSupport = this.checkTableNavigationSupport(html);

    results.compatible = results.issues.length === 0;

    return results;
  }

  /**
   * Check semantic HTML usage
   */
  checkSemanticHTML(html) {
    const issues = [];

    // Check for proper use of semantic elements
    if (html.includes('<div') && !html.includes('<main') && !html.includes('<article')) {
      issues.push({
        severity: 'warning',
        rule: 'semantic-html',
        message: 'Consider using semantic HTML elements (main, article, section, nav, aside) instead of generic divs',
        impact: 'Screen readers rely on semantic HTML for proper navigation'
      });
    }

    // Check for button vs div with onclick
    if (html.match(/<div[^>]*onclick/gi)) {
      issues.push({
        severity: 'error',
        rule: 'semantic-buttons',
        message: 'Use <button> elements instead of divs with click handlers',
        impact: 'Screen readers may not recognize non-semantic interactive elements'
      });
    }

    return issues;
  }

  /**
   * Check ARIA implementation
   */
  checkARIAImplementation(html) {
    const issues = [];

    // Check for ARIA role usage
    const roleRegex = /role="([^"]+)"/gi;
    const roles = [...html.matchAll(roleRegex)].map(match => match[1]);

    // Check for invalid roles
    const validRoles = ['alert', 'button', 'checkbox', 'dialog', 'link', 'menu', 'menuitem', 
                        'navigation', 'region', 'tab', 'tabpanel', 'textbox', 'main', 'banner',
                        'complementary', 'contentinfo', 'form', 'search', 'application'];
    
    roles.forEach(role => {
      if (!validRoles.includes(role)) {
        issues.push({
          severity: 'warning',
          rule: 'valid-aria-role',
          message: `Role "${role}" may not be recognized by all screen readers`,
          impact: 'Screen readers may not announce the element correctly'
        });
      }
    });

    // Check for aria-label on non-labeled elements
    if (html.includes('aria-label=') && !html.match(/<[^>]*aria-label="[^"]+"[^>]*>/gi)) {
      issues.push({
        severity: 'error',
        rule: 'aria-label-syntax',
        message: 'aria-label syntax may be incorrect',
        impact: 'Screen readers will not read the intended label'
      });
    }

    return issues;
  }

  /**
   * Check navigation landmarks
   */
  checkNavigationLandmarks(html) {
    const issues = [];

    // Check for main landmark
    if (!html.includes('<main') && !html.includes('role="main"')) {
      issues.push({
        severity: 'error',
        rule: 'main-landmark',
        message: 'Page should have a main landmark',
        impact: 'Screen reader users cannot quickly navigate to main content'
      });
    }

    // Check for navigation landmark
    if (html.includes('<nav') || html.includes('role="navigation"')) {
      // Good practice
    } else {
      issues.push({
        severity: 'warning',
        rule: 'navigation-landmark',
        message: 'Consider adding navigation landmarks',
        impact: 'Screen reader users benefit from clearly marked navigation areas'
      });
    }

    return issues;
  }

  /**
   * Check table accessibility
   */
  checkTableAccessibility(html) {
    const issues = [];
    const tableRegex = /<table[^>]*>/gi;
    const tables = html.match(tableRegex) || [];

    if (tables.length > 0) {
      // Check for table headers
      if (!html.includes('<th')) {
        issues.push({
          severity: 'error',
          rule: 'table-headers',
          message: 'Data tables must have header cells (th elements)',
          impact: 'Screen readers cannot properly navigate table data without headers'
        });
      }

      // Check for caption or aria-label
      const tableContent = html.match(/<table[^>]*>[\s\S]*?<\/table>/gi) || [];
      tableContent.forEach(table => {
        if (!table.includes('<caption') && !table.includes('aria-label')) {
          issues.push({
            severity: 'warning',
            rule: 'table-caption',
            message: 'Tables should have a caption or aria-label',
            impact: 'Screen reader users benefit from table descriptions'
          });
        }
      });
    }

    return issues;
  }

  /**
   * Check list structure
   */
  checkListStructure(html) {
    const issues = [];

    // Check for proper list structure
    const listItemsWithoutList = html.match(/<li[^>]*>(?:(?!<ul|<ol).)*$/gi);
    if (listItemsWithoutList) {
      issues.push({
        severity: 'error',
        rule: 'list-structure',
        message: 'List items (li) must be contained within ul or ol elements',
        impact: 'Screen readers announce list structure incorrectly'
      });
    }

    return issues;
  }

  /**
   * Check skip links
   */
  checkSkipLinks(html) {
    const warnings = [];

    // Recommend skip links for keyboard navigation
    if (!html.includes('skip') && !html.includes('#main')) {
      warnings.push({
        severity: 'info',
        rule: 'skip-links',
        message: 'Consider adding skip navigation links',
        impact: 'Helps keyboard and screen reader users bypass repetitive content'
      });
    }

    return warnings;
  }

  /**
   * Check ARIA live regions
   */
  checkLiveRegions(html) {
    const recommendations = [];

    // Check for dynamic content
    if (html.includes('alert') || html.includes('notification')) {
      if (!html.includes('aria-live') && !html.includes('role="alert"')) {
        recommendations.push({
          severity: 'info',
          rule: 'live-regions',
          message: 'Dynamic content should use ARIA live regions',
          impact: 'Screen readers may not announce dynamic content changes'
        });
      }
    }

    return recommendations;
  }

  /**
   * Check focus management
   */
  checkFocusManagement(html) {
    const recommendations = [];

    // Check for modal dialogs
    if (html.includes('modal') || html.includes('dialog')) {
      if (!html.includes('role="dialog"')) {
        recommendations.push({
          severity: 'info',
          rule: 'focus-management',
          message: 'Modal dialogs should trap focus and use role="dialog"',
          impact: 'Screen reader users may lose context in modal interactions'
        });
      }
    }

    return recommendations;
  }

  /**
   * JAWS-specific: Check table navigation support
   */
  checkJAWSTableNavigation(html) {
    const issues = [];
    const tables = html.match(/<table[^>]*>[\s\S]*?<\/table>/gi) || [];

    tables.forEach((table, index) => {
      // JAWS uses table navigation keys (Ctrl+Alt+Arrow keys)
      // Check for proper table structure
      if (!table.includes('<thead') && table.includes('<th')) {
        issues.push({
          severity: 'warning',
          rule: 'jaws-table-structure',
          message: `Table ${index + 1}: Consider using thead element for better JAWS navigation`,
          impact: 'JAWS table navigation commands work better with proper table structure'
        });
      }

      // Check for scope attributes on headers
      if (table.includes('<th') && !table.includes('scope=')) {
        issues.push({
          severity: 'warning',
          rule: 'jaws-table-scope',
          message: `Table ${index + 1}: Header cells should have scope attribute`,
          impact: 'JAWS announces table headers more accurately with scope attributes'
        });
      }
    });

    return issues;
  }

  /**
   * JAWS-specific: Check form mode compatibility
   */
  checkJAWSFormMode(html) {
    const issues = [];

    // JAWS enters forms mode when encountering form controls
    // Check for proper form labeling
    const inputs = html.match(/<input[^>]*>/gi) || [];
    inputs.forEach((input, index) => {
      if (input.includes('type="text"') || input.includes('type="email"')) {
        // Check for associated label
        const hasLabel = html.includes('for=') || input.includes('aria-label');
        if (!hasLabel) {
          issues.push({
            severity: 'error',
            rule: 'jaws-form-labels',
            message: `Input field ${index + 1} needs a label for JAWS forms mode`,
            impact: 'JAWS will not announce field purpose in forms mode'
          });
        }
      }
    });

    return issues;
  }

  /**
   * JAWS-specific: Check heading navigation
   */
  checkJAWSHeadingNavigation(html) {
    const warnings = [];

    // JAWS users navigate by headings using H key
    const headings = this.extractHeadings(html);
    
    if (headings.length < 2) {
      warnings.push({
        severity: 'info',
        rule: 'jaws-heading-navigation',
        message: 'Page has few headings. JAWS users rely on heading navigation',
        impact: 'JAWS users may have difficulty navigating the page structure'
      });
    }

    // Check heading hierarchy
    const headingLevels = headings.map(h => parseInt(h.match(/h(\d)/)[1]));
    for (let i = 1; i < headingLevels.length; i++) {
      if (headingLevels[i] > headingLevels[i - 1] + 1) {
        warnings.push({
          severity: 'warning',
          rule: 'jaws-heading-hierarchy',
          message: 'Heading levels should not skip (e.g., h2 should not follow h4)',
          impact: 'JAWS heading navigation may be confusing with incorrect hierarchy'
        });
        break;
      }
    }

    return warnings;
  }

  /**
   * JAWS-specific: Check keyboard shortcut compatibility
   */
  checkJAWSKeyboardShortcuts(html) {
    const recommendations = [];

    // Check for custom keyboard shortcuts that might conflict with JAWS
    if (html.includes('accesskey=')) {
      recommendations.push({
        severity: 'info',
        rule: 'jaws-keyboard-shortcuts',
        message: 'Custom accesskey attributes may conflict with JAWS shortcuts',
        impact: 'JAWS has extensive keyboard commands that may overlap with custom shortcuts'
      });
    }

    return recommendations;
  }

  /**
   * Check JAWS virtual cursor support
   */
  checkVirtualCursorSupport(html) {
    return {
      supported: true,
      notes: 'Virtual cursor allows navigation of all page content',
      elements: {
        headings: (html.match(/<h[1-6]/gi) || []).length,
        links: (html.match(/<a /gi) || []).length,
        buttons: (html.match(/<button/gi) || []).length,
        forms: (html.match(/<form/gi) || []).length
      }
    };
  }

  /**
   * Check JAWS form mode support
   */
  checkFormModeSupport(html) {
    const forms = (html.match(/<form[^>]*>[\s\S]*?<\/form>/gi) || []).length;
    return {
      supported: forms > 0,
      formCount: forms,
      notes: 'JAWS automatically enters forms mode when encountering form controls'
    };
  }

  /**
   * Check JAWS table navigation support
   */
  checkTableNavigationSupport(html) {
    const tables = (html.match(/<table/gi) || []).length;
    return {
      supported: tables > 0,
      tableCount: tables,
      notes: 'JAWS provides Ctrl+Alt+Arrow keys for table navigation'
    };
  }

  /**
   * Extract headings from HTML
   */
  extractHeadings(html) {
    const headingRegex = /<(h[1-6])[^>]*>.*?<\/\1>/gi;
    return html.match(headingRegex) || [];
  }

  /**
   * Calculate compatibility score
   */
  calculateCompatibilityScore(results) {
    const totalChecks = results.issues.length + results.warnings.length + 10; // Base checks
    const passedChecks = totalChecks - results.issues.length - (results.warnings.length * 0.5);
    return Math.round((passedChecks / totalChecks) * 100);
  }
}

module.exports = ScreenReaderChecker;
