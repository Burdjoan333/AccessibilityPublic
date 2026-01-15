#!/usr/bin/env python3
"""
Simple test script to validate the accessibility checker logic
without needing a web server.
"""

from bs4 import BeautifulSoup


def test_accessibility_checks():
    """Test the accessibility checking logic"""
    
    # Sample HTML with multiple issues
    html_content = """
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <title>Test Page</title>
    </head>
    <body>
        <h1>Main Title</h1>
        
        <!-- Missing alt text -->
        <img src="logo.png">
        
        <!-- Heading skip -->
        <h3>Subsection</h3>
        
        <!-- Form without labels -->
        <form>
            <input type="text" name="username">
            <button type="submit">Submit</button>
        </form>
        
        <!-- Button without text -->
        <button></button>
        
        <!-- Clickable div without keyboard access -->
        <div onclick="alert('test')">Click me</div>
        
        <!-- Element with positive tabindex -->
        <a href="#" tabindex="5">Link</a>
    </body>
    </html>
    """
    
    soup = BeautifulSoup(html_content, 'html.parser')
    issues = []
    
    # Test 1: Check for missing alt text
    images = soup.find_all('img')
    for img in images:
        if img.get('alt') is None:
            issues.append(f"✗ Missing alt text on image: {img.get('src', 'unknown')}")
    
    # Test 2: Check heading structure
    headings = soup.find_all(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
    heading_levels = [int(h.name[1]) for h in headings]
    for i in range(len(heading_levels) - 1):
        if heading_levels[i + 1] - heading_levels[i] > 1:
            issues.append(f"✗ Heading level skipped from h{heading_levels[i]} to h{heading_levels[i + 1]}")
            break
    
    # Test 3: Check for inputs without labels
    inputs = soup.find_all('input')
    for inp in inputs:
        input_type = inp.get('type', 'text')
        if input_type not in ['hidden', 'submit', 'button']:
            input_id = inp.get('id')
            has_label = False
            if input_id:
                label = soup.find('label', attrs={'for': input_id})
                if label:
                    has_label = True
            if not has_label and not inp.get('aria-label'):
                issues.append(f"✗ Input field without label: {inp.get('name', 'unnamed')}")
    
    # Test 4: Check for buttons without text
    buttons = soup.find_all('button')
    for btn in buttons:
        if not btn.get_text(strip=True) and not btn.get('aria-label'):
            issues.append("✗ Button without accessible name")
    
    # Test 5: Check for clickable divs
    clickable_divs = soup.find_all(['div', 'span'], attrs={'onclick': True})
    for elem in clickable_divs:
        if elem.get('tabindex') is None and elem.get('role') not in ['button', 'link']:
            issues.append(f"✗ Clickable {elem.name} not keyboard accessible")
    
    # Test 6: Check for positive tabindex
    elements_with_tabindex = soup.find_all(attrs={'tabindex': True})
    for elem in elements_with_tabindex:
        try:
            if int(elem.get('tabindex')) > 0:
                issues.append(f"✗ Element uses positive tabindex: {elem.get('tabindex')}")
        except (ValueError, TypeError):
            pass
    
    # Print results
    print("=" * 60)
    print("ACCESSIBILITY CHECKER - TEST RESULTS")
    print("=" * 60)
    print()
    
    if issues:
        print(f"Found {len(issues)} accessibility issues:\n")
        for issue in issues:
            print(issue)
    else:
        print("✓ No accessibility issues found!")
    
    print()
    print("=" * 60)
    print("Test completed successfully!")
    print("=" * 60)
    
    return len(issues)


if __name__ == '__main__':
    try:
        issue_count = test_accessibility_checks()
        exit(0 if issue_count > 0 else 1)  # Exit 0 if issues were found (test worked)
    except Exception as e:
        print(f"Error running tests: {e}")
        exit(1)
