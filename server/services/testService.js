const puppeteer = require('puppeteer');
const { AxeBuilder } = require('@axe-core/puppeteer');
const cheerio = require('cheerio');

class TestService {
  /**
   * Test accessibility of a URL
   */
  async testUrl(url, options = {}) {
    const { wcagLevel = 'AA', standard = 'WCAG2AA' } = options;
    
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });

      const page = await browser.newPage();
      
      // Navigate to URL with timeout
      await page.goto(url, { 
        waitUntil: 'networkidle2',
        timeout: 30000 
      });

      // Run axe accessibility tests
      const axeResults = await new AxeBuilder({ page })
        .withTags([standard.toLowerCase()])
        .analyze();

      // Get page info
      const pageTitle = await page.title();
      const pageUrl = page.url();

      return this.formatResults({
        ...axeResults,
        pageTitle,
        pageUrl,
        testType: 'url',
        wcagLevel,
        standard
      });
    } catch (error) {
      throw new Error(`Failed to test URL: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  /**
   * Test accessibility of HTML content
   */
  async testHtml(htmlContent, options = {}) {
    const { wcagLevel = 'AA', standard = 'WCAG2AA' } = options;
    
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });

      const page = await browser.newPage();
      
      // Set the HTML content
      await page.setContent(htmlContent, { 
        waitUntil: 'networkidle2' 
      });

      // Run axe accessibility tests
      const axeResults = await new AxeBuilder({ page })
        .withTags([standard.toLowerCase()])
        .analyze();

      // Extract title from HTML
      const $ = cheerio.load(htmlContent);
      const pageTitle = $('title').text() || 'Uploaded HTML';

      return this.formatResults({
        ...axeResults,
        pageTitle,
        pageUrl: 'Uploaded HTML Content',
        testType: 'html',
        wcagLevel,
        standard
      });
    } catch (error) {
      throw new Error(`Failed to test HTML: ${error.message}`);
    } finally {
      if (browser) {
        await browser.close();
      }
    }
  }

  /**
   * Format test results with additional metadata
   */
  formatResults(axeResults) {
    const { violations, passes, incomplete, inapplicable, pageTitle, pageUrl, testType, wcagLevel, standard } = axeResults;

    // Enrich violations with severity and remediation info
    const enrichedViolations = violations.map(violation => ({
      id: violation.id,
      impact: violation.impact, // critical, serious, moderate, minor
      description: violation.description,
      help: violation.help,
      helpUrl: violation.helpUrl,
      tags: violation.tags,
      nodes: violation.nodes.map(node => ({
        html: node.html,
        target: node.target,
        failureSummary: node.failureSummary,
        impact: node.impact
      })),
      wcagLevel: this.getWcagLevel(violation.tags),
      wcagCriteria: this.getWcagCriteria(violation.tags),
      remediation: this.getRemediationSteps(violation.id)
    }));

    // Enrich incomplete items (items that need manual review)
    const enrichedIncomplete = incomplete.map(item => ({
      id: item.id,
      impact: item.impact || 'unknown',
      description: item.description,
      help: item.help,
      helpUrl: item.helpUrl,
      tags: item.tags,
      nodes: item.nodes.map(node => ({
        html: node.html,
        target: node.target,
        impact: node.impact
      })),
      wcagLevel: this.getWcagLevel(item.tags),
      wcagCriteria: this.getWcagCriteria(item.tags)
    }));

    return {
      summary: {
        pageTitle,
        pageUrl,
        testType,
        timestamp: new Date().toISOString(),
        wcagLevel,
        standard,
        totalViolations: violations.length,
        totalIncomplete: incomplete.length,
        totalPasses: passes.length,
        totalInapplicable: inapplicable.length,
        violationsBySeverity: {
          critical: violations.filter(v => v.impact === 'critical').length,
          serious: violations.filter(v => v.impact === 'serious').length,
          moderate: violations.filter(v => v.impact === 'moderate').length,
          minor: violations.filter(v => v.impact === 'minor').length
        }
      },
      violations: enrichedViolations,
      incomplete: enrichedIncomplete,
      passes: passes.map(pass => ({
        id: pass.id,
        description: pass.description,
        help: pass.help,
        nodes: pass.nodes.length
      }))
    };
  }

  /**
   * Extract WCAG level from tags
   */
  getWcagLevel(tags) {
    const wcagTags = tags.filter(tag => tag.startsWith('wcag'));
    return wcagTags.length > 0 ? wcagTags : ['Not specified'];
  }

  /**
   * Extract WCAG criteria from tags
   */
  getWcagCriteria(tags) {
    const criteria = tags.filter(tag => 
      tag.match(/wcag\d{3,4}/) || 
      tag.includes('level-a') || 
      tag.includes('level-aa') || 
      tag.includes('level-aaa')
    );
    return criteria.length > 0 ? criteria : ['Not specified'];
  }

  /**
   * Get remediation steps for common accessibility issues
   */
  getRemediationSteps(ruleId) {
    const remediationGuide = {
      'color-contrast': [
        'Ensure text and background colors have sufficient contrast ratio (4.5:1 for normal text, 3:1 for large text)',
        'Use online contrast checkers to verify color combinations',
        'Consider using darker text or lighter backgrounds',
        'Avoid using color alone to convey information'
      ],
      'image-alt': [
        'Add descriptive alt text to all images',
        'Use alt="" for decorative images',
        'Ensure alt text conveys the same information as the image',
        'Keep alt text concise (under 150 characters)'
      ],
      'label': [
        'Ensure all form inputs have associated labels',
        'Use <label for="inputId"> or wrap inputs with <label>',
        'Provide clear, descriptive label text',
        'Consider using aria-label for complex forms'
      ],
      'button-name': [
        'Ensure all buttons have accessible names',
        'Add text content to buttons or use aria-label',
        'Use descriptive button text that indicates the action',
        'Avoid generic text like "Click here" or "Submit"'
      ],
      'link-name': [
        'Ensure all links have descriptive text',
        'Avoid using "Click here" or "Read more" without context',
        'Make link text meaningful when read out of context',
        'Consider using aria-label for icon-only links'
      ],
      'html-has-lang': [
        'Add lang attribute to the <html> tag',
        'Use appropriate language code (e.g., lang="en" for English)',
        'This helps screen readers pronounce content correctly',
        'Example: <html lang="en">'
      ],
      'document-title': [
        'Add a descriptive <title> tag in the document <head>',
        'Make the title unique and descriptive',
        'Include the page name and site name',
        'Example: <title>Home - My Website</title>'
      ],
      'heading-order': [
        'Use heading tags (h1-h6) in sequential order',
        'Start with h1 for main heading, then h2 for sections',
        'Do not skip heading levels',
        'Use only one h1 per page'
      ],
      'landmark-one-main': [
        'Include a <main> landmark on the page',
        'Use <main> to wrap primary content',
        'Only one <main> element should exist per page',
        'This helps users navigate to main content quickly'
      ],
      'region': [
        'Use semantic HTML5 landmarks (header, nav, main, footer)',
        'Ensure all content is within a landmark region',
        'Use role attribute for older browser support',
        'Label landmarks with aria-label if multiple of same type'
      ]
    };

    return remediationGuide[ruleId] || [
      'Review the accessibility violation description',
      'Consult WCAG guidelines for specific requirements',
      'Test fixes with screen readers and keyboard navigation',
      'Consider consulting accessibility experts for complex issues'
    ];
  }
}

module.exports = new TestService();
