"""
Unit tests for accessibility scanner
"""

import unittest
from app.scanner import AccessibilityScanner


class TestAccessibilityScanner(unittest.TestCase):
    """Test cases for AccessibilityScanner"""

    def setUp(self):
        """Set up test fixtures"""
        self.scanner = AccessibilityScanner()

    def test_scan_html_valid(self):
        """Test scanning valid HTML"""
        html = '''
        <html lang="en">
            <head><title>Test Page</title></head>
            <body>
                <h1>Test</h1>
                <img src="test.jpg" alt="Test image">
            </body>
        </html>
        '''
        result = self.scanner.scan_html(html)
        self.assertTrue(result['success'])
        self.assertIn('issues', result)
        self.assertIn('statistics', result)

    def test_scan_html_invalid(self):
        """Test scanning with issues"""
        html = '''
        <html>
            <body>
                <img src="test.jpg">
                <a href="link.html"></a>
            </body>
        </html>
        '''
        result = self.scanner.scan_html(html)
        self.assertTrue(result['success'])
        self.assertGreater(result['total_issues'], 0)

    def test_calculate_statistics(self):
        """Test statistics calculation"""
        html = '<html><body><img src="test.jpg"></body></html>'
        result = self.scanner.scan_html(html)
        stats = result['statistics']
        
        self.assertIn('total_issues', stats)
        self.assertIn('critical', stats)
        self.assertIn('moderate', stats)
        self.assertIn('total_images', stats)

    def test_categorize_issues(self):
        """Test issue categorization"""
        html = '<html><body><img src="test.jpg"></body></html>'
        result = self.scanner.scan_html(html)
        categorized = result['categorized']
        
        self.assertIn('critical', categorized)
        self.assertIn('moderate', categorized)
        self.assertIn('minor', categorized)

    def test_get_wcag_compliance_score(self):
        """Test compliance score calculation"""
        stats = {
            'total_issues': 5,
            'critical': 0,
            'moderate': 5,
            'minor': 0
        }
        compliance = self.scanner.get_wcag_compliance_score(stats)
        
        self.assertIn('score', compliance)
        self.assertIn('level', compliance)
        self.assertIn('color', compliance)
        self.assertGreaterEqual(compliance['score'], 0)
        self.assertLessEqual(compliance['score'], 100)

    def test_compliance_score_critical_issues(self):
        """Test that critical issues reduce score significantly"""
        stats = {
            'total_issues': 5,
            'critical': 5,
            'moderate': 0,
            'minor': 0
        }
        compliance = self.scanner.get_wcag_compliance_score(stats)
        self.assertLess(compliance['score'], 60)

    def test_compliance_score_no_issues(self):
        """Test score with no issues"""
        stats = {
            'total_issues': 0,
            'critical': 0,
            'moderate': 0,
            'minor': 0
        }
        compliance = self.scanner.get_wcag_compliance_score(stats)
        self.assertEqual(compliance['score'], 100)
        self.assertEqual(compliance['level'], 'Excellent')


if __name__ == '__main__':
    unittest.main()
