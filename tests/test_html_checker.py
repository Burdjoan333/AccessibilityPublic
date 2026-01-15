"""
Unit tests for the HTML Checker module.
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from bs4 import BeautifulSoup
from checkers.html_checker import HTMLChecker


def test_heading_hierarchy():
    """Test heading hierarchy checking."""
    checker = HTMLChecker()
    
    # Good hierarchy
    html = """
    <html>
        <body>
            <h1>Main Title</h1>
            <h2>Section</h2>
            <h3>Subsection</h3>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_heading_hierarchy(soup)
    
    # Should have no issues with proper hierarchy
    assert len(issues) == 0
    
    # Bad hierarchy - skipped level
    html = """
    <html>
        <body>
            <h1>Main Title</h1>
            <h4>Skipped to h4</h4>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_heading_hierarchy(soup)
    
    # Should detect skipped heading level
    assert len(issues) > 0
    assert any(issue['type'] == 'skipped_heading_level' for issue in issues)
    
    print("✓ test_heading_hierarchy passed")


def test_form_labels():
    """Test form label checking."""
    checker = HTMLChecker()
    
    # Form with proper labels
    html = """
    <html>
        <body>
            <form>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name">
            </form>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_form_labels(soup)
    
    # Should have no issues
    assert len(issues) == 0
    
    # Form without labels
    html = """
    <html>
        <body>
            <form>
                <input type="text" name="name">
            </form>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_form_labels(soup)
    
    # Should detect missing label
    assert len(issues) > 0
    assert any(issue['type'] == 'missing_label' for issue in issues)
    
    print("✓ test_form_labels passed")


def test_semantic_html():
    """Test semantic HTML checking."""
    checker = HTMLChecker()
    
    # Page without landmarks
    html = """
    <html>
        <body>
            <div>Content</div>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_semantic_html(soup)
    
    # Should detect missing landmarks
    assert len(issues) > 0
    landmark_issues = [i for i in issues if i['type'] == 'missing_landmark']
    assert len(landmark_issues) > 0
    
    # Page with good semantic HTML
    html = """
    <html>
        <body>
            <header>Header</header>
            <nav>Navigation</nav>
            <main>Main Content</main>
            <footer>Footer</footer>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_semantic_html(soup)
    
    # Should have fewer issues
    landmark_issues = [i for i in issues if i['type'] == 'missing_landmark']
    assert len(landmark_issues) == 0
    
    print("✓ test_semantic_html passed")


def test_aria_attributes():
    """Test ARIA attribute checking."""
    checker = HTMLChecker()
    
    # Empty aria-label
    html = """
    <html>
        <body>
            <button aria-label="">Click me</button>
        </body>
    </html>
    """
    soup = BeautifulSoup(html, 'lxml')
    issues = checker.check_aria_attributes(soup)
    
    # Should detect empty aria-label
    assert len(issues) > 0
    assert any(issue['type'] == 'empty_aria_label' for issue in issues)
    
    print("✓ test_aria_attributes passed")


def run_all_tests():
    """Run all HTML checker tests."""
    print("\nRunning HTML Checker Tests:")
    print("-" * 50)
    
    test_heading_hierarchy()
    test_form_labels()
    test_semantic_html()
    test_aria_attributes()
    
    print("-" * 50)
    print("All HTML checker tests passed!\n")


if __name__ == '__main__':
    run_all_tests()
