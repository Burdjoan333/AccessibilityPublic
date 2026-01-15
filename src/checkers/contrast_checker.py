"""
Contrast Checker Module
Validates color contrast ratios according to WCAG 2.1 guidelines.
"""

import re


class ContrastChecker:
    """
    Checks color contrast ratios for WCAG compliance.
    
    WCAG 2.1 Level AA requires:
    - 4.5:1 for normal text
    - 3:1 for large text (18pt+ or 14pt+ bold)
    """
    
    # WCAG contrast ratio thresholds
    WCAG_AA_NORMAL = 4.5
    WCAG_AA_LARGE = 3.0
    WCAG_AAA_NORMAL = 7.0
    WCAG_AAA_LARGE = 4.5
    
    def __init__(self):
        self.issues = []
    
    def hex_to_rgb(self, hex_color):
        """Convert hex color to RGB tuple."""
        hex_color = hex_color.lstrip('#')
        if len(hex_color) == 3:
            hex_color = ''.join([c*2 for c in hex_color])
        try:
            return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))
        except ValueError:
            return None
    
    def get_luminance(self, rgb):
        """Calculate relative luminance of a color."""
        r, g, b = [x / 255.0 for x in rgb]
        
        # Apply gamma correction
        r = r / 12.92 if r <= 0.03928 else ((r + 0.055) / 1.055) ** 2.4
        g = g / 12.92 if g <= 0.03928 else ((g + 0.055) / 1.055) ** 2.4
        b = b / 12.92 if b <= 0.03928 else ((b + 0.055) / 1.055) ** 2.4
        
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
    
    def calculate_contrast_ratio(self, color1, color2):
        """Calculate contrast ratio between two colors."""
        rgb1 = self.hex_to_rgb(color1) if isinstance(color1, str) else color1
        rgb2 = self.hex_to_rgb(color2) if isinstance(color2, str) else color2
        
        if rgb1 is None or rgb2 is None:
            return None
        
        lum1 = self.get_luminance(rgb1)
        lum2 = self.get_luminance(rgb2)
        
        lighter = max(lum1, lum2)
        darker = min(lum1, lum2)
        
        return (lighter + 0.05) / (darker + 0.05)
    
    def check_contrast(self, foreground, background, is_large_text=False, level='AA'):
        """
        Check if contrast ratio meets WCAG requirements.
        
        Args:
            foreground: Foreground color (hex or RGB)
            background: Background color (hex or RGB)
            is_large_text: Whether text is large (18pt+ or 14pt+ bold)
            level: WCAG level ('AA' or 'AAA')
        
        Returns:
            dict: Result with pass/fail status and details
        """
        ratio = self.calculate_contrast_ratio(foreground, background)
        
        if ratio is None:
            return {
                'pass': False,
                'ratio': None,
                'required': None,
                'error': 'Invalid color format'
            }
        
        # Determine required ratio
        if level == 'AAA':
            required = self.WCAG_AAA_LARGE if is_large_text else self.WCAG_AAA_NORMAL
        else:  # AA
            required = self.WCAG_AA_LARGE if is_large_text else self.WCAG_AA_NORMAL
        
        passes = ratio >= required
        
        return {
            'pass': passes,
            'ratio': round(ratio, 2),
            'required': required,
            'level': level,
            'large_text': is_large_text
        }
    
    def check_html_colors(self, soup):
        """
        Extract and check colors from HTML elements.
        
        Args:
            soup: BeautifulSoup object
        
        Returns:
            list: List of contrast issues found
        """
        self.issues = []
        
        # Check inline styles
        elements_with_style = soup.find_all(style=True)
        
        for element in elements_with_style:
            style = element.get('style', '')
            
            # Extract color and background-color
            color_match = re.search(r'color:\s*([^;]+)', style)
            bg_match = re.search(r'background-color:\s*([^;]+)', style)
            
            if color_match and bg_match:
                fg_color = color_match.group(1).strip()
                bg_color = bg_match.group(1).strip()
                
                # Only check hex colors for simplicity
                if fg_color.startswith('#') and bg_color.startswith('#'):
                    result = self.check_contrast(fg_color, bg_color)
                    
                    if not result['pass']:
                        self.issues.append({
                            'element': element.name,
                            'foreground': fg_color,
                            'background': bg_color,
                            'ratio': result['ratio'],
                            'required': result['required'],
                            'severity': 'high'
                        })
        
        return self.issues
    
    def get_summary(self):
        """Get summary of contrast check results."""
        return {
            'total_issues': len(self.issues),
            'issues': self.issues
        }
