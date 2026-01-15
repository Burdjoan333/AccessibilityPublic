"""
Alt Text Checker Module
Validates images have appropriate alternative text.
"""


class AltTextChecker:
    """
    Checks for missing or problematic alt text on images.
    """
    
    def __init__(self):
        self.issues = []
    
    def check_images(self, soup):
        """
        Check all images for alt text.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues found with image alt text
        """
        self.issues = []
        
        images = soup.find_all('img')
        
        for img in images:
            src = img.get('src', 'unknown')
            alt = img.get('alt')
            
            # Check if alt attribute exists
            if alt is None:
                self.issues.append({
                    'type': 'missing_alt',
                    'src': src,
                    'message': 'Image missing alt attribute',
                    'severity': 'high'
                })
            elif not alt.strip():
                # Empty alt is okay for decorative images, but flag it
                self.issues.append({
                    'type': 'empty_alt',
                    'src': src,
                    'message': 'Image has empty alt attribute (okay if decorative)',
                    'severity': 'low'
                })
            elif len(alt) > 150:
                self.issues.append({
                    'type': 'alt_too_long',
                    'src': src,
                    'alt_length': len(alt),
                    'message': f'Alt text is very long ({len(alt)} characters)',
                    'severity': 'medium'
                })
            
            # Check for bad alt text patterns
            bad_patterns = [
                'image of', 'picture of', 'photo of', 
                'graphic of', 'icon of', 'click here'
            ]
            
            if alt and any(pattern in alt.lower() for pattern in bad_patterns):
                self.issues.append({
                    'type': 'redundant_alt',
                    'src': src,
                    'alt': alt[:100],
                    'message': 'Alt text contains redundant phrases',
                    'severity': 'medium'
                })
        
        return self.issues
    
    def check_background_images(self, soup):
        """
        Check for background images that may need text alternatives.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Potential issues with background images
        """
        bg_issues = []
        
        elements_with_style = soup.find_all(style=True)
        
        for element in elements_with_style:
            style = element.get('style', '')
            
            if 'background-image' in style or 'background:' in style:
                # Check if element has aria-label or text content
                aria_label = element.get('aria-label')
                text_content = element.get_text(strip=True)
                
                if not aria_label and not text_content:
                    bg_issues.append({
                        'type': 'background_image_no_text',
                        'element': element.name,
                        'message': 'Element with background image has no text alternative',
                        'severity': 'medium'
                    })
        
        return bg_issues
    
    def check_svg(self, soup):
        """
        Check SVG elements for accessibility.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: Issues with SVG accessibility
        """
        svg_issues = []
        
        svgs = soup.find_all('svg')
        
        for svg in svgs:
            # Check for title or aria-label
            has_title = svg.find('title') is not None
            has_aria_label = svg.get('aria-label') is not None
            has_aria_labelledby = svg.get('aria-labelledby') is not None
            is_decorative = svg.get('aria-hidden') == 'true'
            
            if not (has_title or has_aria_label or has_aria_labelledby or is_decorative):
                svg_issues.append({
                    'type': 'svg_no_text_alternative',
                    'message': 'SVG has no <title>, aria-label, or aria-hidden',
                    'severity': 'high'
                })
        
        return svg_issues
    
    def check_all(self, soup):
        """
        Run all alt text checks.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            dict: Summary of all issues found
        """
        self.issues = []
        
        self.issues.extend(self.check_images(soup))
        self.issues.extend(self.check_background_images(soup))
        self.issues.extend(self.check_svg(soup))
        
        return {
            'total_issues': len(self.issues),
            'issues': self.issues
        }
