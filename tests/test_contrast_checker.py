"""
Unit tests for the Contrast Checker module.
"""

import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'src'))

from checkers.contrast_checker import ContrastChecker


def test_hex_to_rgb():
    """Test hex to RGB conversion."""
    checker = ContrastChecker()
    
    # Test 6-digit hex
    assert checker.hex_to_rgb('#FFFFFF') == (255, 255, 255)
    assert checker.hex_to_rgb('#000000') == (0, 0, 0)
    assert checker.hex_to_rgb('#FF0000') == (255, 0, 0)
    
    # Test 3-digit hex
    assert checker.hex_to_rgb('#FFF') == (255, 255, 255)
    assert checker.hex_to_rgb('#000') == (0, 0, 0)
    
    # Test without #
    assert checker.hex_to_rgb('FFFFFF') == (255, 255, 255)
    
    print("✓ test_hex_to_rgb passed")


def test_luminance():
    """Test luminance calculation."""
    checker = ContrastChecker()
    
    # White should have high luminance
    white_lum = checker.get_luminance((255, 255, 255))
    assert white_lum > 0.99
    
    # Black should have low luminance
    black_lum = checker.get_luminance((0, 0, 0))
    assert black_lum < 0.01
    
    print("✓ test_luminance passed")


def test_contrast_ratio():
    """Test contrast ratio calculation."""
    checker = ContrastChecker()
    
    # Black on white should have maximum contrast (21:1)
    ratio = checker.calculate_contrast_ratio('#000000', '#FFFFFF')
    assert ratio == 21.0
    
    # White on white should have minimum contrast (1:1)
    ratio = checker.calculate_contrast_ratio('#FFFFFF', '#FFFFFF')
    assert ratio == 1.0
    
    print("✓ test_contrast_ratio passed")


def test_wcag_compliance():
    """Test WCAG compliance checking."""
    checker = ContrastChecker()
    
    # Black on white should pass AA for normal text
    result = checker.check_contrast('#000000', '#FFFFFF', is_large_text=False, level='AA')
    assert result['pass'] is True
    assert result['ratio'] == 21.0
    
    # Low contrast should fail
    result = checker.check_contrast('#999999', '#CCCCCC', is_large_text=False, level='AA')
    assert result['pass'] is False
    
    print("✓ test_wcag_compliance passed")


def run_all_tests():
    """Run all contrast checker tests."""
    print("\nRunning Contrast Checker Tests:")
    print("-" * 50)
    
    test_hex_to_rgb()
    test_luminance()
    test_contrast_ratio()
    test_wcag_compliance()
    
    print("-" * 50)
    print("All contrast checker tests passed!\n")


if __name__ == '__main__':
    run_all_tests()
