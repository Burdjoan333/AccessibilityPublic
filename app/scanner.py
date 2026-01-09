"""
Accessibility Scanner Module
Handles web page scanning and HTML analysis
"""

from bs4 import BeautifulSoup
import requests
from urllib.parse import urlparse
from app.wcag_rules import WCAGRules

class AccessibilityScanner:
    """Main scanner class for accessibility testing"""
    
    def __init__(self):
        self.timeout = 30
        self.user_agent = 'AccessibilityScanner/1.0'
    
    def scan_url(self, url):
        """
        Scan a URL for accessibility issues
        
        Args:
            url (str): The URL to scan
            
        Returns:
            dict: Scan results including issues and metadata
        """
        try:
            # Validate URL
            parsed = urlparse(url)
            if not parsed.scheme or not parsed.netloc:
                return {
                    'success': False,
                    'error': 'Invalid URL format. Please include http:// or https://'
                }
            
            # Fetch the page
            headers = {'User-Agent': self.user_agent}
            response = requests.get(url, headers=headers, timeout=self.timeout)
            response.raise_for_status()
            
            # Parse HTML
            html_content = response.text
            return self.scan_html(html_content, url=url)
            
        except requests.exceptions.Timeout:
            return {
                'success': False,
                'error': 'Request timed out. The website took too long to respond.'
            }
        except requests.exceptions.ConnectionError:
            return {
                'success': False,
                'error': 'Connection error. Could not connect to the website.'
            }
        except requests.exceptions.HTTPError as e:
            return {
                'success': False,
                'error': f'HTTP error: {e.response.status_code} - {e.response.reason}'
            }
        except Exception as e:
            return {
                'success': False,
                'error': f'Unexpected error: {str(e)}'
            }
    
    def scan_html(self, html_content, url=None):
        """
        Scan HTML content for accessibility issues
        
        Args:
            html_content (str): HTML content to scan
            url (str, optional): Source URL for reference
            
        Returns:
            dict: Scan results including issues and metadata
        """
        try:
            # Parse HTML
            soup = BeautifulSoup(html_content, 'lxml')
            
            # Run WCAG checks
            issues = WCAGRules.run_all_checks(soup)
            
            # Calculate statistics
            stats = self._calculate_statistics(issues, soup)
            
            # Categorize issues by severity
            categorized = self._categorize_issues(issues)
            
            return {
                'success': True,
                'url': url,
                'issues': issues,
                'statistics': stats,
                'categorized': categorized,
                'total_issues': len(issues)
            }
            
        except Exception as e:
            return {
                'success': False,
                'error': f'Error parsing HTML: {str(e)}'
            }
    
    def _calculate_statistics(self, issues, soup):
        """Calculate statistics about the scan"""
        return {
            'total_issues': len(issues),
            'critical': len([i for i in issues if i.get('severity') == 'critical']),
            'moderate': len([i for i in issues if i.get('severity') == 'moderate']),
            'minor': len([i for i in issues if i.get('severity') == 'minor']),
            'level_a': len([i for i in issues if i.get('level') == 'A']),
            'level_aa': len([i for i in issues if i.get('level') == 'AA']),
            'level_aaa': len([i for i in issues if i.get('level') == 'AAA']),
            'total_images': len(soup.find_all('img')),
            'total_links': len(soup.find_all('a')),
            'total_headings': len(soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])),
            'total_forms': len(soup.find_all('form')),
            'total_buttons': len(soup.find_all('button')),
            'total_tables': len(soup.find_all('table'))
        }
    
    def _categorize_issues(self, issues):
        """Categorize issues by severity and level"""
        categorized = {
            'critical': [],
            'moderate': [],
            'minor': []
        }
        
        for issue in issues:
            severity = issue.get('severity', 'minor')
            if severity in categorized:
                categorized[severity].append(issue)
        
        return categorized
    
    def get_wcag_compliance_score(self, statistics):
        """
        Calculate a simple WCAG compliance score
        
        Args:
            statistics (dict): Statistics from scan
            
        Returns:
            dict: Compliance score and level
        """
        total_issues = statistics['total_issues']
        critical = statistics['critical']
        moderate = statistics['moderate']
        
        # Simple scoring algorithm
        if critical > 0:
            score = max(0, 100 - (critical * 10) - (moderate * 5))
        else:
            score = max(0, 100 - (moderate * 5))
        
        # Determine compliance level
        if score >= 95 and critical == 0:
            level = 'Excellent'
            color = 'success'
        elif score >= 80 and critical == 0:
            level = 'Good'
            color = 'info'
        elif score >= 60:
            level = 'Fair'
            color = 'warning'
        else:
            level = 'Poor'
            color = 'danger'
        
        return {
            'score': score,
            'level': level,
            'color': color
        }
