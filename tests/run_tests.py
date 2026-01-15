"""
Test runner - runs all unit tests.
"""

import sys
import os

# Add src to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

# Import test modules
from test_contrast_checker import run_all_tests as run_contrast_tests
from test_html_checker import run_all_tests as run_html_tests
from test_alt_text_checker import run_all_tests as run_alt_text_tests


def main():
    """Run all test suites."""
    print("\n" + "="*60)
    print("ACCESSIBILITY TESTER - UNIT TEST SUITE")
    print("="*60)
    
    try:
        run_contrast_tests()
        run_html_tests()
        run_alt_text_tests()
        
        print("="*60)
        print("✓ ALL TESTS PASSED!")
        print("="*60 + "\n")
        return 0
        
    except AssertionError as e:
        print(f"\n✗ TEST FAILED: {e}\n")
        return 1
    except Exception as e:
        print(f"\n✗ ERROR: {e}\n")
        return 1


if __name__ == '__main__':
    sys.exit(main())
