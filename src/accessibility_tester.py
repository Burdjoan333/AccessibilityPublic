#!/usr/bin/env python3
"""
Accessibility Tester - Main Application
A comprehensive accessibility testing tool for web content.

This tool checks web pages for common accessibility issues including:
- Color contrast ratios (WCAG compliance)
- HTML structure and semantic elements
- Missing or problematic alt text on images
- Form labels and ARIA attributes
"""

import argparse
import sys
import os

# Add src directory to path for imports
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Try to import optional dependencies
try:
    from bs4 import BeautifulSoup
    BS4_AVAILABLE = True
except ImportError:
    BS4_AVAILABLE = False
    print("Warning: beautifulsoup4 not installed. Install with: pip install beautifulsoup4")

try:
    import requests
    REQUESTS_AVAILABLE = True
except ImportError:
    REQUESTS_AVAILABLE = False
    print("Warning: requests not installed. Install with: pip install requests")

try:
    from colorama import Fore, Style, init
    init(autoreset=True)
    COLORAMA_AVAILABLE = True
except ImportError:
    # Fallback: no colors
    class Fore:
        RED = YELLOW = GREEN = CYAN = BLUE = WHITE = ''
    
    class Style:
        RESET_ALL = ''
    
    COLORAMA_AVAILABLE = False

from checkers.contrast_checker import ContrastChecker
from checkers.html_checker import HTMLChecker
from checkers.alt_text_checker import AltTextChecker
from utils.report_generator import ReportGenerator


class AccessibilityTester:
    """
    Main accessibility testing application.
    """
    
    def __init__(self):
        self.contrast_checker = ContrastChecker()
        self.html_checker = HTMLChecker()
        self.alt_text_checker = AltTextChecker()
        self.report_generator = ReportGenerator()
    
    def test_url(self, url):
        """
        Test a URL for accessibility issues.
        
        Args:
            url: URL to test
        
        Returns:
            dict: Test results from all checkers
        """
        if not REQUESTS_AVAILABLE:
            print(f"{Fore.RED}Error: requests module not available. Install with: pip install requests{Style.RESET_ALL}")
            sys.exit(1)
        
        print(f"{Fore.CYAN}Fetching URL: {url}{Style.RESET_ALL}")
        
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            html_content = response.text
        except requests.RequestException as e:
            print(f"{Fore.RED}Error fetching URL: {e}{Style.RESET_ALL}")
            sys.exit(1)
        
        return self.test_html(html_content)
    
    def test_file(self, filepath):
        """
        Test an HTML file for accessibility issues.
        
        Args:
            filepath: Path to HTML file
        
        Returns:
            dict: Test results from all checkers
        """
        print(f"{Fore.CYAN}Reading file: {filepath}{Style.RESET_ALL}")
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                html_content = f.read()
        except IOError as e:
            print(f"{Fore.RED}Error reading file: {e}{Style.RESET_ALL}")
            sys.exit(1)
        
        return self.test_html(html_content)
    
    def test_html(self, html_content):
        """
        Test HTML content for accessibility issues.
        
        Args:
            html_content: HTML string to test
        
        Returns:
            dict: Test results from all checkers
        """
        if not BS4_AVAILABLE:
            print(f"{Fore.RED}Error: beautifulsoup4 module not available. Install with: pip install beautifulsoup4 lxml{Style.RESET_ALL}")
            sys.exit(1)
        
        print(f"{Fore.CYAN}Parsing HTML...{Style.RESET_ALL}")
        soup = BeautifulSoup(html_content, 'lxml')
        
        print(f"{Fore.CYAN}Running accessibility checks...{Style.RESET_ALL}\n")
        
        results = {}
        
        # Run contrast checks
        print("  → Checking color contrast...")
        self.contrast_checker.check_html_colors(soup)
        results['Contrast'] = self.contrast_checker.get_summary()
        
        # Run HTML structure checks
        print("  → Checking HTML structure...")
        results['HTML Structure'] = self.html_checker.check_all(soup)
        
        # Run alt text checks
        print("  → Checking image alt text...")
        results['Alt Text'] = self.alt_text_checker.check_all(soup)
        
        print(f"{Fore.GREEN}✓ Checks complete!{Style.RESET_ALL}\n")
        
        return results
    
    def run(self, args):
        """
        Run the accessibility tester with command-line arguments.
        
        Args:
            args: Parsed command-line arguments
        """
        # Determine input source
        if args.url:
            results = self.test_url(args.url)
            source = args.url
        elif args.file:
            results = self.test_file(args.file)
            source = args.file
        else:
            print(f"{Fore.RED}Error: Must specify either --url or --file{Style.RESET_ALL}")
            sys.exit(1)
        
        # Generate and display console report
        console_report = self.report_generator.generate_console_report(results, source)
        print(console_report)
        
        # Save reports if requested
        if args.output:
            # Determine format
            format_type = args.format.lower()
            
            if format_type == 'json':
                content = self.report_generator.generate_json_report(results, source)
            elif format_type == 'html':
                content = self.report_generator.generate_html_report(results, source)
            else:  # txt
                content = console_report
            
            self.report_generator.save_report(content, args.output, format_type)


def main():
    """Main entry point for the application."""
    parser = argparse.ArgumentParser(
        description='Test web content for accessibility issues',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Test a URL
  python accessibility_tester.py --url https://example.com
  
  # Test a local HTML file
  python accessibility_tester.py --file index.html
  
  # Save results to JSON
  python accessibility_tester.py --url https://example.com --output report.json --format json
  
  # Save results to HTML
  python accessibility_tester.py --file index.html --output report.html --format html
        """
    )
    
    # Input source (mutually exclusive)
    input_group = parser.add_mutually_exclusive_group(required=True)
    input_group.add_argument(
        '--url',
        help='URL to test'
    )
    input_group.add_argument(
        '--file',
        help='HTML file to test'
    )
    
    # Output options
    parser.add_argument(
        '--output', '-o',
        help='Output file for the report'
    )
    parser.add_argument(
        '--format', '-f',
        choices=['txt', 'json', 'html'],
        default='txt',
        help='Report format (default: txt)'
    )
    
    args = parser.parse_args()
    
    # Run the tester
    tester = AccessibilityTester()
    tester.run(args)


if __name__ == '__main__':
    main()
