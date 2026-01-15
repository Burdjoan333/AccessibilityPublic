"""
Unit tests for the Alt Text Checker module.
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from bs4 import BeautifulSoup
from checkers.alt_text_checker import AltTextChecker


def test_missing_alt():
    """Test detection of missing alt attributes."""
    checker = AltTextChecker()
    
    html = """
    <html>
        <body>
            <img src="image.jpg">
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_images(soup)
    
    # Should detect missing alt
    assert len(issues) > 0
    assert any(issue['type'] == 'missing_alt' for issue in issues)
    
    print("✓ test_missing_alt passed")


def test_empty_alt():
    """Test detection of empty alt attributes."""
    checker = AltTextChecker()
    
    html = """
    <html>
        <body>
            <img src="decorative.jpg" alt="">
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_images(soup)
    
    # Should flag empty alt (though it's valid for decorative images)
    assert len(issues) > 0
    assert any(issue['type'] == 'empty_alt' for issue in issues)
    
    print("✓ test_empty_alt passed")


def test_good_alt():
    """Test images with good alt text."""
    checker = AltTextChecker()
    
    html = """
    <html>
        <body>
            <img src="team.jpg" alt="Team members collaborating">
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_images(soup)
    
    # Should have no critical issues
    critical_issues = [i for i in issues if i['severity'] == 'high']
    assert len(critical_issues) == 0
    
    print("✓ test_good_alt passed")


def test_redundant_alt():
    """Test detection of redundant alt text patterns."""
    checker = AltTextChecker()
    
    html = """
    <html>
        <body>
            <img src="photo.jpg" alt="image of a sunset">
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_images(soup)
    
    # Should detect redundant phrase "image of"
    assert len(issues) > 0
    assert any(issue['type'] == 'redundant_alt' for issue in issues)
    
    print("✓ test_redundant_alt passed")


def test_svg_accessibility():
    """Test SVG accessibility checking."""
    checker = AltTextChecker()
    
    # SVG without title or aria-label
    html = """
    <html>
        <body>
            <svg><circle cx="50" cy="50" r="40" /></svg>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_svg(soup)
    
    # Should detect missing text alternative
    assert len(issues) > 0
    assert any(issue['type'] == 'svg_no_text_alternative' for issue in issues)
    
    # SVG with title (accessible)
    html = """
    <html>
        <body>
            <svg><title>Chart</title><circle cx="50" cy="50" r="40" /></svg>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_svg(soup)
    
    # Should have no issues
    assert len(issues) == 0
    
    print("✓ test_svg_accessibility passed")


def run_all_tests():
    """Run all alt text checker tests."""
    print("\nRunning Alt Text Checker Tests:")
    print("-" * 50)
    
    test_missing_alt()
    test_empty_alt()
    test_good_alt()
    test_redundant_alt()
    test_svg_accessibility()
    
    print("-" * 50)
    print("All alt text checker tests passed!\n")


if __name__ == '__main__':
    run_all_tests()
