"""
Accessibility Testing Application
A web-based tool for checking web pages for common accessibility issues.
"""

from flask import Flask, render_template, request, jsonify, send_file
from urllib.parse import urlparse
import requests
from bs4 import BeautifulSoup
import re
import json
from datetime import datetime
import io

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max request size


class AccessibilityChecker:
    """Core accessibility checking logic"""
    
    def __init__(self, url, html_content):
        self.url = url
        self.html_content = html_content
        self.soup = BeautifulSoup(html_content, 'html.parser')
        self.issues = []
        
    def check_all(self):
        """Run all accessibility checks"""
        self.check_alt_text()
        self.check_color_contrast()
        self.check_aria_labels()
        self.check_keyboard_navigation()
        self.check_heading_structure()
        return self.get_results()
    
    def check_alt_text(self):
        """Check for missing alt text on images"""
        images = self.soup.find_all('img')
        
        for idx, img in enumerate(images):
            alt = img.get('alt')
            src = img.get('src', 'unknown')
            
            if alt is None:
                self.issues.append({
                    'category': 'Missing Alt Text',
                    'severity': 'High',
                    'element': 'img',
                    'location': src,
                    'description': f'Image has no alt attribute: {src}',
                    'recommendation': 'Add an alt attribute describing the image content. Use alt="" for decorative images.',
                    'wcag': 'WCAG 2.1 Level A (1.1.1 Non-text Content)'
                })
            elif alt.strip() == '' and img.get('role') != 'presentation':
                # Empty alt is OK for decorative images
                pass
            elif len(alt) > 125:
                self.issues.append({
                    'category': 'Alt Text Quality',
                    'severity': 'Low',
                    'element': 'img',
                    'location': src,
                    'description': f'Alt text is too long ({len(alt)} characters): {src}',
                    'recommendation': 'Keep alt text concise (under 125 characters). Use nearby text or longdesc for detailed descriptions.',
                    'wcag': 'WCAG 2.1 Level A (1.1.1 Non-text Content)'
                })
    
    def check_color_contrast(self):
        """Check for potential color contrast violations"""
        # Check for inline styles with color/background-color
        elements_with_style = self.soup.find_all(style=True)
        
        for elem in elements_with_style:
            style = elem.get('style', '')
            has_color = 'color:' in style.lower() or 'background-color:' in style.lower()
            
            if has_color:
                self.issues.append({
                    'category': 'Color Contrast',
                    'severity': 'Medium',
                    'element': elem.name,
                    'location': elem.get('id', elem.get('class', 'inline styled element')),
                    'description': f'Element uses inline color styles that may not meet contrast requirements',
                    'recommendation': 'Ensure color contrast ratio is at least 4.5:1 for normal text and 3:1 for large text. Use a contrast checker tool.',
                    'wcag': 'WCAG 2.1 Level AA (1.4.3 Contrast Minimum)'
                })
        
        # Check for text elements that might have contrast issues
        text_elements = self.soup.find_all(['p', 'span', 'div', 'a', 'button', 'label'])
        styled_count = 0
        for elem in text_elements:
            if elem.get('style') or elem.get('class'):
                styled_count += 1
        
        if styled_count > 0:
            self.issues.append({
                'category': 'Color Contrast',
                'severity': 'Medium',
                'element': 'Multiple',
                'location': f'{styled_count} styled elements',
                'description': f'Found {styled_count} styled text elements. Manual contrast checking recommended.',
                'recommendation': 'Use browser developer tools or contrast checker extensions to verify all text meets minimum contrast ratios.',
                'wcag': 'WCAG 2.1 Level AA (1.4.3 Contrast Minimum)'
            })
    
    def check_aria_labels(self):
        """Check for missing ARIA labels on interactive elements"""
        # Check buttons without accessible names
        buttons = self.soup.find_all('button')
        for btn in buttons:
            has_text = btn.get_text(strip=True)
            has_aria_label = btn.get('aria-label')
            has_aria_labelledby = btn.get('aria-labelledby')
            has_title = btn.get('title')
            
            if not (has_text or has_aria_label or has_aria_labelledby or has_title):
                self.issues.append({
                    'category': 'Missing ARIA Labels',
                    'severity': 'High',
                    'element': 'button',
                    'location': btn.get('id', btn.get('class', 'unlabeled button')),
                    'description': 'Button has no accessible name',
                    'recommendation': 'Add text content, aria-label, or aria-labelledby to provide an accessible name.',
                    'wcag': 'WCAG 2.1 Level A (4.1.2 Name, Role, Value)'
                })
        
        # Check input fields without labels
        inputs = self.soup.find_all('input')
        for inp in inputs:
            input_type = inp.get('type', 'text')
            if input_type in ['hidden', 'submit', 'button', 'reset', 'image']:
                continue
            
            has_label = False
            input_id = inp.get('id')
            if input_id:
                label = self.soup.find('label', attrs={'for': input_id})
                if label:
                    has_label = True
            
            has_aria_label = inp.get('aria-label')
            has_aria_labelledby = inp.get('aria-labelledby')
            has_title = inp.get('title')
            
            if not (has_label or has_aria_label or has_aria_labelledby or has_title):
                self.issues.append({
                    'category': 'Missing ARIA Labels',
                    'severity': 'High',
                    'element': f'input[type="{input_type}"]',
                    'location': inp.get('name', inp.get('id', 'unlabeled input')),
                    'description': 'Input field has no accessible label',
                    'recommendation': 'Associate input with a <label> element, or add aria-label attribute.',
                    'wcag': 'WCAG 2.1 Level A (4.1.2 Name, Role, Value)'
                })
        
        # Check for ARIA roles without required attributes
        elements_with_role = self.soup.find_all(attrs={'role': True})
        for elem in elements_with_role:
            role = elem.get('role')
            if role in ['checkbox', 'radio', 'slider', 'spinbutton']:
                if not elem.get('aria-checked') and not elem.get('aria-valuenow'):
                    self.issues.append({
                        'category': 'Missing ARIA Labels',
                        'severity': 'Medium',
                        'element': elem.name,
                        'location': elem.get('id', f'role={role}'),
                        'description': f'Element with role="{role}" missing required ARIA attributes',
                        'recommendation': f'Add required ARIA attributes for role="{role}" (e.g., aria-checked, aria-valuenow).',
                        'wcag': 'WCAG 2.1 Level A (4.1.2 Name, Role, Value)'
                    })
    
    def check_keyboard_navigation(self):
        """Check for keyboard navigation issues"""
        # Check for elements with click handlers but not focusable
        clickable_divs = self.soup.find_all(['div', 'span'], attrs={'onclick': True})
        for elem in clickable_divs:
            tabindex = elem.get('tabindex')
            role = elem.get('role')
            
            if tabindex is None and role not in ['button', 'link']:
                self.issues.append({
                    'category': 'Keyboard Navigation',
                    'severity': 'High',
                    'element': elem.name,
                    'location': elem.get('id', elem.get('class', 'clickable element')),
                    'description': f'Clickable {elem.name} is not keyboard accessible',
                    'recommendation': 'Add tabindex="0" or use a proper interactive element like <button>. Ensure keyboard event handlers are present.',
                    'wcag': 'WCAG 2.1 Level A (2.1.1 Keyboard)'
                })
        
        # Check for positive tabindex values
        elements_with_tabindex = self.soup.find_all(attrs={'tabindex': True})
        for elem in elements_with_tabindex:
            tabindex = elem.get('tabindex')
            try:
                if int(tabindex) > 0:
                    self.issues.append({
                        'category': 'Keyboard Navigation',
                        'severity': 'Medium',
                        'element': elem.name,
                        'location': elem.get('id', elem.get('class', f'tabindex={tabindex}')),
                        'description': f'Element uses positive tabindex value ({tabindex})',
                        'recommendation': 'Avoid positive tabindex values. Use tabindex="0" or rely on natural document order.',
                        'wcag': 'WCAG 2.1 Level A (2.4.3 Focus Order)'
                    })
            except (ValueError, TypeError):
                pass
        
        # Check for missing skip links
        skip_link = self.soup.find('a', href=re.compile(r'^#'))
        if not skip_link or 'skip' not in skip_link.get_text().lower():
            self.issues.append({
                'category': 'Keyboard Navigation',
                'severity': 'Medium',
                'element': 'Page structure',
                'location': 'Document header',
                'description': 'No skip navigation link found',
                'recommendation': 'Add a "Skip to main content" link at the beginning of the page to help keyboard users.',
                'wcag': 'WCAG 2.1 Level A (2.4.1 Bypass Blocks)'
            })
    
    def check_heading_structure(self):
        """Check for heading structure problems"""
        headings = self.soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
        
        if not headings:
            self.issues.append({
                'category': 'Heading Structure',
                'severity': 'Medium',
                'element': 'Document structure',
                'location': 'Entire page',
                'description': 'No heading elements found on page',
                'recommendation': 'Use heading elements (h1-h6) to create a logical document structure.',
                'wcag': 'WCAG 2.1 Level A (1.3.1 Info and Relationships)'
            })
            return
        
        # Check for h1
        h1_count = len(self.soup.find_all('h1'))
        if h1_count == 0:
            self.issues.append({
                'category': 'Heading Structure',
                'severity': 'High',
                'element': 'h1',
                'location': 'Document structure',
                'description': 'Page has no h1 heading',
                'recommendation': 'Add an h1 heading that describes the main topic of the page.',
                'wcag': 'WCAG 2.1 Level A (1.3.1 Info and Relationships)'
            })
        elif h1_count > 1:
            self.issues.append({
                'category': 'Heading Structure',
                'severity': 'Low',
                'element': 'h1',
                'location': 'Document structure',
                'description': f'Page has {h1_count} h1 headings',
                'recommendation': 'Consider using only one h1 per page for better document outline.',
                'wcag': 'WCAG 2.1 Level A (1.3.1 Info and Relationships)'
            })
        
        # Check for skipped heading levels
        heading_levels = []
        for heading in headings:
            level = int(heading.name[1])
            heading_levels.append(level)
        
        for i in range(len(heading_levels) - 1):
            current = heading_levels[i]
            next_level = heading_levels[i + 1]
            
            if next_level - current > 1:
                self.issues.append({
                    'category': 'Heading Structure',
                    'severity': 'Medium',
                    'element': f'h{current} to h{next_level}',
                    'location': f'Heading sequence at position {i+1}',
                    'description': f'Heading level skipped from h{current} to h{next_level}',
                    'recommendation': 'Maintain sequential heading levels. Don\'t skip from h2 to h4, for example.',
                    'wcag': 'WCAG 2.1 Level A (1.3.1 Info and Relationships)'
                })
                break  # Only report first occurrence to avoid spam
        
        # Check for empty headings
        for heading in headings:
            if not heading.get_text(strip=True):
                self.issues.append({
                    'category': 'Heading Structure',
                    'severity': 'Medium',
                    'element': heading.name,
                    'location': heading.get('id', heading.get('class', 'empty heading')),
                    'description': f'Empty {heading.name} heading found',
                    'recommendation': 'Remove empty headings or add descriptive text.',
                    'wcag': 'WCAG 2.1 Level A (1.3.1 Info and Relationships)'
                })
    
    def get_results(self):
        """Get formatted results"""
        summary = {
            'total_issues': len(self.issues),
            'high': sum(1 for i in self.issues if i['severity'] == 'High'),
            'medium': sum(1 for i in self.issues if i['severity'] == 'Medium'),
            'low': sum(1 for i in self.issues if i['severity'] == 'Low'),
        }
        
        categories = {}
        for issue in self.issues:
            cat = issue['category']
            if cat not in categories:
                categories[cat] = 0
            categories[cat] += 1
        
        return {
            'url': self.url,
            'timestamp': datetime.now().isoformat(),
            'summary': summary,
            'categories': categories,
            'issues': self.issues
        }


def validate_url(url):
    """Validate URL format"""
    try:
        result = urlparse(url)
        return all([result.scheme, result.netloc])
    except Exception:
        return False


def fetch_url(url, timeout=10):
    """Fetch content from URL with error handling"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers, timeout=timeout)
        response.raise_for_status()
        return response.text, None
    except requests.exceptions.Timeout:
        return None, "Request timed out. The server took too long to respond."
    except requests.exceptions.ConnectionError:
        return None, "Connection error. Could not reach the server."
    except requests.exceptions.HTTPError as e:
        return None, f"HTTP error: {e.response.status_code} - {e.response.reason}"
    except requests.exceptions.RequestException as e:
        return None, f"Error fetching URL: {str(e)}"
    except Exception as e:
        return None, f"Unexpected error: {str(e)}"


@app.route('/')
def index():
    """Main page"""
    return render_template('index.html')


@app.route('/api/test', methods=['POST'])
def test_url():
    """API endpoint to test a URL"""
    data = request.get_json()
    
    if not data or 'url' not in data:
        return jsonify({'error': 'URL is required'}), 400
    
    url = data['url'].strip()
    
    # Validate URL
    if not validate_url(url):
        return jsonify({'error': 'Invalid URL format. Please include protocol (http:// or https://)'}), 400
    
    # Fetch content
    html_content, error = fetch_url(url)
    
    if error:
        return jsonify({'error': error}), 400
    
    # Run accessibility checks
    try:
        checker = AccessibilityChecker(url, html_content)
        results = checker.check_all()
        return jsonify(results)
    except Exception as e:
        return jsonify({'error': f'Error analyzing page: {str(e)}'}), 500


@app.route('/api/export', methods=['POST'])
def export_results():
    """Export results as JSON file"""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data to export'}), 400
    
    # Create JSON file in memory
    json_str = json.dumps(data, indent=2)
    json_bytes = io.BytesIO(json_str.encode('utf-8'))
    
    # Generate filename with timestamp
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    filename = f'accessibility_report_{timestamp}.json'
    
    return send_file(
        json_bytes,
        mimetype='application/json',
        as_attachment=True,
        download_name=filename
    )


@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle large request errors"""
    return jsonify({'error': 'Request too large'}), 413


@app.errorhandler(500)
def internal_error(error):
    """Handle internal server errors"""
    return jsonify({'error': 'Internal server error'}), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
