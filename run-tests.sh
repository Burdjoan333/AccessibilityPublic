#!/bin/bash
# Simple test runner script for accessibility testing

echo "==================================="
echo "  Accessibility Testing Framework"
echo "==================================="
echo ""

# Check if URL is provided
if [ -z "$1" ]; then
    echo "Usage: ./run-tests.sh <url>"
    echo "Example: ./run-tests.sh https://example.com"
    echo ""
    echo "Or test local file:"
    echo "./run-tests.sh file://\$(pwd)/examples/sample-page.html"
    exit 1
fi

URL=$1
echo "Testing: $URL"
echo ""

# Create reports directory
mkdir -p reports

# Run axe tests
echo "1. Running axe-core tests..."
node tests/axe-tests.js "$URL"
echo ""

# Run pa11y tests
echo "2. Running pa11y tests..."
node tests/pa11y-tests.js "$URL"
echo ""

echo "==================================="
echo "  Testing Complete!"
echo "==================================="
echo ""
echo "Reports saved to ./reports/"
echo ""
echo "Next steps:"
echo "- Review reports/axe-results.json"
echo "- Review reports/pa11y-results.json"
echo "- Follow MANUAL_REVIEW_GUIDE.md for manual testing"
echo ""
