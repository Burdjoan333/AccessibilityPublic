"""
Unit tests for WCAG rules
"""

import unittest
from bs4 import BeautifulSoup
from app.wcag_rules import WCAGRules


class TestWCAGRules(unittest.TestCase):
    """Test cases for WCAG validation rules"""

    def test_check_images_alt_text_missing(self):
        """Test detection of missing alt text"""
        html = '<html><body><img src="test.jpg"></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_images_alt_text(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('alt attribute', issues[0]['issue'])

    def test_check_images_alt_text_present(self):
        """Test that images with alt text pass"""
        html = '<html><body><img src="test.jpg" alt="Test image"></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_images_alt_text(soup)
        self.assertEqual(len(issues), 0)

    def test_check_form_labels_missing(self):
        """Test detection of form inputs without labels"""
        html = '<html><body><input type="text" name="email"></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_form_labels(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('label', issues[0]['issue'].lower())

    def test_check_form_labels_present(self):
        """Test that properly labeled inputs pass"""
        html = '''
        <html><body>
            <label for="email">Email:</label>
            <input type="text" id="email" name="email">
        </body></html>
        '''
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_form_labels(soup)
        self.assertEqual(len(issues), 0)

    def test_check_heading_structure_no_h1(self):
        """Test detection of missing h1"""
        html = '<html><body><h2>Subtitle</h2></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_heading_structure(soup)
        self.assertTrue(any('h1' in issue['issue'].lower() for issue in issues))

    def test_check_heading_structure_skip_level(self):
        """Test detection of skipped heading levels"""
        html = '<html><body><h1>Title</h1><h3>Subtitle</h3></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_heading_structure(soup)
        self.assertTrue(any('skipped' in issue['issue'].lower() for issue in issues))

    def test_check_link_text_empty(self):
        """Test detection of empty links"""
        html = '<html><body><a href="test.html"></a></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_link_text(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('no text', issues[0]['issue'].lower())

    def test_check_link_text_non_descriptive(self):
        """Test detection of non-descriptive link text"""
        html = '<html><body><a href="test.html">click here</a></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_link_text(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('descriptive', issues[0]['issue'].lower())

    def test_check_html_lang_missing(self):
        """Test detection of missing lang attribute"""
        html = '<html><body>Content</body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_html_lang(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('lang', issues[0]['issue'].lower())

    def test_check_html_lang_present(self):
        """Test that html with lang attribute passes"""
        html = '<html lang="en"><body>Content</body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_html_lang(soup)
        self.assertEqual(len(issues), 0)

    def test_check_page_title_missing(self):
        """Test detection of missing page title"""
        html = '<html><head></head><body>Content</body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_page_title(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('title', issues[0]['issue'].lower())

    def test_check_page_title_present(self):
        """Test that pages with titles pass"""
        html = '<html><head><title>Page Title</title></head><body>Content</body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_page_title(soup)
        self.assertEqual(len(issues), 0)

    def test_check_buttons_no_text(self):
        """Test detection of buttons without accessible names"""
        html = '<html><body><button></button></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_buttons(soup)
        self.assertEqual(len(issues), 1)
        self.assertIn('accessible name', issues[0]['issue'].lower())

    def test_check_buttons_with_text(self):
        """Test that buttons with text pass"""
        html = '<html><body><button>Submit</button></body></html>'
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.check_buttons(soup)
        self.assertEqual(len(issues), 0)

    def test_run_all_checks(self):
        """Test running all checks together"""
        html = '''
        <html>
            <head><title>Test Page</title></head>
            <body>
                <h1>Title</h1>
                <img src="test.jpg" alt="Test">
                <form>
                    <label for="name">Name:</label>
                    <input type="text" id="name">
                </form>
                <a href="link.html">Descriptive Link</a>
                <button>Submit</button>
            </body>
        </html>
        '''
        soup = BeautifulSoup(html, 'lxml')
        issues = WCAGRules.run_all_checks(soup)
        # Should have at least one issue (missing lang attribute)
        self.assertGreaterEqual(len(issues), 1)


if __name__ == '__main__':
    unittest.main()
