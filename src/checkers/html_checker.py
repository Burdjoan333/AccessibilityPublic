"""
HTML Structure Checker Module
Validates HTML structure and semantic elements for accessibility.
"""


class HTMLChecker:
    """
    Checks HTML structure for accessibility best practices:
    - Proper heading hierarchy
    - Form labels
    - Semantic HTML usage
    - ARIA attributes
    """
    
    def __init__(self):
        self.issues = []
    
    def check_heading_hierarchy(self, soup):
        """
        Check if headings follow proper hierarchy (h1 -> h2 -> h3, etc.).
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues found with heading hierarchy
        """
        heading_issues = []
        headings = soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
        
        if not headings:
            heading_issues.append({
                'type': 'missing_headings',
                'message': 'No heading elements found',
                'severity': 'medium'
            })
            return heading_issues
        
        # Check for h1
        h1_count = len(soup.find_all('h1'))
        if h1_count == 0:
            heading_issues.append({
                'type': 'missing_h1',
                'message': 'No <h1> element found',
                'severity': 'high'
            })
        elif h1_count > 1:
            heading_issues.append({
                'type': 'multiple_h1',
                'message': f'Multiple <h1> elements found ({h1_count})',
                'severity': 'medium'
            })
        
        # Check hierarchy
        prev_level = 0
        for heading in headings:
            level = int(heading.name[1])
            
            if prev_level > 0 and level > prev_level + 1:
                heading_issues.append({
                    'type': 'skipped_heading_level',
                    'message': f'Heading hierarchy skipped from h{prev_level} to h{level}',
                    'element': str(heading)[:100],
                    'severity': 'medium'
                })
            
            prev_level = level
        
        return heading_issues
    
    def check_form_labels(self, soup):
        """
        Check if form inputs have associated labels.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues with form labels
        """
        label_issues = []
        
        # Find all input, select, and textarea elements
        form_elements = soup.find_all(['input', 'select', 'textarea'])
        
        for element in form_elements:
            # Skip hidden inputs and buttons
            input_type = element.get('type', 'text')
            if input_type in ['hidden', 'submit', 'button', 'reset']:
                continue
            
            element_id = element.get('id')
            aria_label = element.get('aria-label')
            aria_labelledby = element.get('aria-labelledby')
            
            # Check if element has a label
            has_label = False
            
            if element_id:
                # Look for label with matching 'for' attribute
                label = soup.find('label', attrs={'for': element_id})
                if label:
                    has_label = True
            
            # Check for aria-label or aria-labelledby
            if aria_label or aria_labelledby:
                has_label = True
            
            # Check if wrapped in label
            if element.find_parent('label'):
                has_label = True
            
            if not has_label:
                label_issues.append({
                    'type': 'missing_label',
                    'element': element.name,
                    'element_type': input_type,
                    'message': f'{element.name} element has no associated label',
                    'severity': 'high'
                })
        
        return label_issues
    
    def check_semantic_html(self, soup):
        """
        Check for proper use of semantic HTML elements.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues with semantic HTML
        """
        semantic_issues = []
        
        # Check for landmark regions
        landmarks = {
            'header': soup.find('header'),
            'nav': soup.find('nav'),
            'main': soup.find('main'),
            'footer': soup.find('footer')
        }
        
        for landmark, element in landmarks.items():
            if element is None:
                semantic_issues.append({
                    'type': 'missing_landmark',
                    'landmark': landmark,
                    'message': f'No <{landmark}> element found',
                    'severity': 'medium'
                })
        
        # Check for buttons vs links
        divs_with_onclick = soup.find_all('div', onclick=True)
        spans_with_onclick = soup.find_all('span', onclick=True)
        
        for element in divs_with_onclick + spans_with_onclick:
            if not element.get('role'):
                semantic_issues.append({
                    'type': 'clickable_non_interactive',
                    'element': element.name,
                    'message': f'<{element.name}> with onclick should use <button> or have role="button"',
                    'severity': 'high'
                })
        
        return semantic_issues
    
    def check_aria_attributes(self, soup):
        """
        Check for proper ARIA attribute usage.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues with ARIA attributes
        """
        aria_issues = []
        
        # Check for empty aria-label
        elements_with_aria = soup.find_all(attrs={'aria-label': True})
        
        for element in elements_with_aria:
            aria_label = element.get('aria-label', '').strip()
            if not aria_label:
                aria_issues.append({
                    'type': 'empty_aria_label',
                    'element': element.name,
                    'message': f'<{element.name}> has empty aria-label attribute',
                    'severity': 'high'
                })
        
        # Check for aria-hidden on focusable elements
        aria_hidden = soup.find_all(attrs={'aria-hidden': 'true'})
        
        for element in aria_hidden:
            if element.name in ['a', 'button', 'input', 'select', 'textarea']:
                aria_issues.append({
                    'type': 'aria_hidden_focusable',
                    'element': element.name,
                    'message': f'Focusable <{element.name}> element has aria-hidden="true"',
                    'severity': 'high'
                })
        
        return aria_issues
    
    def check_all(self, soup):
        """
        Run all HTML structure checks.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            dict: Summary of all issues found
        """
        self.issues = []
        
        self.issues.extend(self.check_heading_hierarchy(soup))
        self.issues.extend(self.check_form_labels(soup))
        self.issues.extend(self.check_semantic_html(soup))
        self.issues.extend(self.check_aria_attributes(soup))
        
        return {
            'total_issues': len(self.issues),
            'issues': self.issues
        }
