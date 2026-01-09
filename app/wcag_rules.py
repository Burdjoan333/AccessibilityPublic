"""
WCAG 2.1 Accessibility Rules
This module contains rules for checking web content against WCAG guidelines.
"""

class WCAGRules:
    """WCAG accessibility validation rules"""
    
    @staticmethod
    def check_images_alt_text(soup):
        """
        WCAG 1.1.1 (Level A): Non-text Content
        All img elements must have alt attributes
        """
        issues = []
        images = soup.find_all('img')
        
        for idx, img in enumerate(images):
            if not img.get('alt'):
                issues.append({
                    'rule': 'WCAG 1.1.1 - Non-text Content',
                    'level': 'A',
                    'severity': 'critical',
                    'element': 'img',
                    'issue': 'Image missing alt attribute',
                    'description': 'All images must have an alt attribute to provide alternative text for screen readers.',
                    'recommendation': 'Add an alt attribute with descriptive text. Use alt="" for decorative images.',
                    'html': str(img)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/non-text-content.html'
                })
            elif img.get('alt') == '' and not any(role in str(img) for role in ['presentation', 'none']):
                # Empty alt should be intentional (decorative)
                pass
        
        return issues
    
    @staticmethod
    def check_form_labels(soup):
        """
        WCAG 1.3.1 (Level A): Info and Relationships
        WCAG 3.3.2 (Level A): Labels or Instructions
        All form inputs must have associated labels
        """
        issues = []
        inputs = soup.find_all(['input', 'select', 'textarea'])
        
        for input_elem in inputs:
            input_type = input_elem.get('type', 'text')
            
            # Skip hidden and submit/button inputs
            if input_type in ['hidden', 'submit', 'button', 'reset']:
                continue
            
            input_id = input_elem.get('id')
            aria_label = input_elem.get('aria-label')
            aria_labelledby = input_elem.get('aria-labelledby')
            title = input_elem.get('title')
            
            # Check if input has a label
            has_label = False
            if input_id:
                label = soup.find('label', {'for': input_id})
                if label:
                    has_label = True
            
            # Check for ARIA labels
            if aria_label or aria_labelledby or title:
                has_label = True
            
            if not has_label:
                issues.append({
                    'rule': 'WCAG 1.3.1 & 3.3.2 - Labels or Instructions',
                    'level': 'A',
                    'severity': 'critical',
                    'element': input_elem.name,
                    'issue': 'Form input without label',
                    'description': 'Form inputs must have associated labels for accessibility.',
                    'recommendation': 'Add a <label> element with a "for" attribute matching the input\'s id, or use aria-label/aria-labelledby.',
                    'html': str(input_elem)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/labels-or-instructions.html'
                })
        
        return issues
    
    @staticmethod
    def check_heading_structure(soup):
        """
        WCAG 1.3.1 (Level A): Info and Relationships
        WCAG 2.4.6 (Level AA): Headings and Labels
        Check for proper heading hierarchy
        """
        issues = []
        headings = soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
        
        if not headings:
            issues.append({
                'rule': 'WCAG 2.4.6 - Headings and Labels',
                'level': 'AA',
                'severity': 'moderate',
                'element': 'heading',
                'issue': 'No headings found',
                'description': 'Pages should use headings to organize content.',
                'recommendation': 'Add headings (h1-h6) to structure your content.',
                'html': '',
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html'
            })
            return issues
        
        # Check for h1
        h1_count = len([h for h in headings if h.name == 'h1'])
        if h1_count == 0:
            issues.append({
                'rule': 'WCAG 2.4.6 - Headings and Labels',
                'level': 'AA',
                'severity': 'moderate',
                'element': 'h1',
                'issue': 'No h1 heading found',
                'description': 'Pages should have exactly one h1 heading.',
                'recommendation': 'Add an h1 heading that describes the page\'s main content.',
                'html': '',
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html'
            })
        elif h1_count > 1:
            issues.append({
                'rule': 'WCAG 2.4.6 - Headings and Labels',
                'level': 'AA',
                'severity': 'moderate',
                'element': 'h1',
                'issue': f'Multiple h1 headings found ({h1_count})',
                'description': 'Pages should have exactly one h1 heading.',
                'recommendation': 'Use only one h1 heading per page.',
                'html': '',
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/headings-and-labels.html'
            })
        
        # Check heading hierarchy
        heading_levels = [int(h.name[1]) for h in headings]
        for i in range(len(heading_levels) - 1):
            current = heading_levels[i]
            next_level = heading_levels[i + 1]
            
            if next_level > current + 1:
                issues.append({
                    'rule': 'WCAG 1.3.1 - Info and Relationships',
                    'level': 'A',
                    'severity': 'moderate',
                    'element': f'h{next_level}',
                    'issue': f'Heading level skipped (h{current} to h{next_level})',
                    'description': 'Heading levels should not be skipped.',
                    'recommendation': f'Use h{current + 1} instead of h{next_level}, or restructure your heading hierarchy.',
                    'html': str(headings[i + 1])[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html'
                })
        
        return issues
    
    @staticmethod
    def check_color_contrast(soup):
        """
        WCAG 1.4.3 (Level AA): Contrast (Minimum)
        Note: This is a simplified check that looks for inline styles
        Full color contrast requires CSS parsing and rendering
        """
        issues = []
        elements_with_style = soup.find_all(style=True)
        
        for elem in elements_with_style:
            style = elem.get('style', '')
            if 'color' in style.lower() and 'background' in style.lower():
                issues.append({
                    'rule': 'WCAG 1.4.3 - Contrast (Minimum)',
                    'level': 'AA',
                    'severity': 'moderate',
                    'element': elem.name,
                    'issue': 'Manual color contrast check required',
                    'description': 'Text must have sufficient contrast with background (4.5:1 for normal text, 3:1 for large text).',
                    'recommendation': 'Use a color contrast checker tool to verify the contrast ratio meets WCAG AA standards.',
                    'html': str(elem)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html'
                })
        
        return issues
    
    @staticmethod
    def check_link_text(soup):
        """
        WCAG 2.4.4 (Level A): Link Purpose (In Context)
        Links should have descriptive text
        """
        issues = []
        links = soup.find_all('a', href=True)
        
        for link in links:
            text = link.get_text(strip=True)
            aria_label = link.get('aria-label', '')
            title = link.get('title', '')
            
            # Check if link has no text content
            if not text and not aria_label and not title:
                issues.append({
                    'rule': 'WCAG 2.4.4 - Link Purpose',
                    'level': 'A',
                    'severity': 'critical',
                    'element': 'a',
                    'issue': 'Link with no text',
                    'description': 'Links must have descriptive text or aria-label.',
                    'recommendation': 'Add descriptive text inside the link or use aria-label attribute.',
                    'html': str(link)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/link-purpose-in-context.html'
                })
            # Check for non-descriptive link text
            elif text.lower() in ['click here', 'here', 'read more', 'more', 'link']:
                issues.append({
                    'rule': 'WCAG 2.4.4 - Link Purpose',
                    'level': 'A',
                    'severity': 'moderate',
                    'element': 'a',
                    'issue': 'Non-descriptive link text',
                    'description': f'Link text "{text}" is not descriptive.',
                    'recommendation': 'Use descriptive link text that explains where the link leads.',
                    'html': str(link)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/link-purpose-in-context.html'
                })
        
        return issues
    
    @staticmethod
    def check_html_lang(soup):
        """
        WCAG 3.1.1 (Level A): Language of Page
        HTML element must have lang attribute
        """
        issues = []
        html = soup.find('html')
        
        if html and not html.get('lang'):
            issues.append({
                'rule': 'WCAG 3.1.1 - Language of Page',
                'level': 'A',
                'severity': 'critical',
                'element': 'html',
                'issue': 'Missing lang attribute',
                'description': 'The HTML element must have a lang attribute to specify the page language.',
                'recommendation': 'Add lang="en" (or appropriate language code) to the <html> tag.',
                'html': str(html)[:200] if html else '',
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/language-of-page.html'
            })
        
        return issues
    
    @staticmethod
    def check_page_title(soup):
        """
        WCAG 2.4.2 (Level A): Page Titled
        Pages must have descriptive titles
        """
        issues = []
        title = soup.find('title')
        
        if not title:
            issues.append({
                'rule': 'WCAG 2.4.2 - Page Titled',
                'level': 'A',
                'severity': 'critical',
                'element': 'title',
                'issue': 'Missing page title',
                'description': 'Every page must have a <title> element.',
                'recommendation': 'Add a <title> element in the <head> section with descriptive text.',
                'html': '',
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/page-titled.html'
            })
        elif not title.get_text(strip=True):
            issues.append({
                'rule': 'WCAG 2.4.2 - Page Titled',
                'level': 'A',
                'severity': 'critical',
                'element': 'title',
                'issue': 'Empty page title',
                'description': 'The <title> element must contain text.',
                'recommendation': 'Add descriptive text to the <title> element.',
                'html': str(title)[:200],
                'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/page-titled.html'
            })
        
        return issues
    
    @staticmethod
    def check_tables(soup):
        """
        WCAG 1.3.1 (Level A): Info and Relationships
        Tables must have proper structure
        """
        issues = []
        tables = soup.find_all('table')
        
        for table in tables:
            # Check for caption or summary
            caption = table.find('caption')
            summary = table.get('summary')
            aria_label = table.get('aria-label')
            aria_labelledby = table.get('aria-labelledby')
            
            if not any([caption, summary, aria_label, aria_labelledby]):
                issues.append({
                    'rule': 'WCAG 1.3.1 - Info and Relationships',
                    'level': 'A',
                    'severity': 'moderate',
                    'element': 'table',
                    'issue': 'Table without caption or label',
                    'description': 'Data tables should have a caption or aria-label describing their purpose.',
                    'recommendation': 'Add a <caption> element or aria-label attribute to describe the table.',
                    'html': str(table)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html'
                })
            
            # Check for header cells
            th_cells = table.find_all('th')
            if not th_cells and table.find('tr'):
                issues.append({
                    'rule': 'WCAG 1.3.1 - Info and Relationships',
                    'level': 'A',
                    'severity': 'moderate',
                    'element': 'table',
                    'issue': 'Table without header cells',
                    'description': 'Data tables should use <th> elements for header cells.',
                    'recommendation': 'Use <th> elements for table headers instead of <td>.',
                    'html': str(table)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/info-and-relationships.html'
                })
        
        return issues
    
    @staticmethod
    def check_buttons(soup):
        """
        WCAG 4.1.2 (Level A): Name, Role, Value
        Buttons must have accessible names
        """
        issues = []
        buttons = soup.find_all('button')
        
        for button in buttons:
            text = button.get_text(strip=True)
            aria_label = button.get('aria-label')
            title = button.get('title')
            
            if not text and not aria_label and not title:
                issues.append({
                    'rule': 'WCAG 4.1.2 - Name, Role, Value',
                    'level': 'A',
                    'severity': 'critical',
                    'element': 'button',
                    'issue': 'Button without accessible name',
                    'description': 'Buttons must have text content or an aria-label.',
                    'recommendation': 'Add descriptive text inside the button or use aria-label attribute.',
                    'html': str(button)[:200],
                    'wcag_url': 'https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html'
                })
        
        return issues
    
    @staticmethod
    def run_all_checks(soup):
        """Run all WCAG checks and return combined results"""
        all_issues = []
        
        checks = [
            WCAGRules.check_images_alt_text,
            WCAGRules.check_form_labels,
            WCAGRules.check_heading_structure,
            WCAGRules.check_color_contrast,
            WCAGRules.check_link_text,
            WCAGRules.check_html_lang,
            WCAGRules.check_page_title,
            WCAGRules.check_tables,
            WCAGRules.check_buttons
        ]
        
        for check in checks:
            try:
                issues = check(soup)
                all_issues.extend(issues)
            except Exception as e:
                all_issues.append({
                    'rule': 'System Error',
                    'level': 'N/A',
                    'severity': 'error',
                    'element': 'N/A',
                    'issue': f'Error running check: {check.__name__}',
                    'description': str(e),
                    'recommendation': 'Please report this error.',
                    'html': '',
                    'wcag_url': ''
                })
        
        return all_issues
