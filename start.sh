#!/bin/bash
# Quick Start Script for Web Accessibility Checker
# This script validates the installation and provides guidance

set -e

echo "=================================================="
echo "  Web Accessibility Checker - Validation Script"
echo "=================================================="
echo ""

# Check Python version
echo "Checking Python version..."
PYTHON_VERSION=$(python3 --version 2>&1 | awk '{print $2}')
echo "✓ Found Python $PYTHON_VERSION"
echo ""

# Check if required files exist
echo "Checking project files..."
FILES=(
    "app.py"
    "requirements.txt"
    "README.md"
    "DEPLOYMENT.md"
    "templates/index.html"
    "test_checker.py"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✓ $file exists"
    else
        echo "✗ $file is missing!"
        exit 1
    fi
done
echo ""

# Validate Python syntax
echo "Validating Python syntax..."
python3 -m py_compile app.py && echo "✓ app.py syntax valid"
python3 -m py_compile test_checker.py && echo "✓ test_checker.py syntax valid"
echo ""

# Check for dependencies
echo "Checking Python dependencies..."
echo "Required packages:"
cat requirements.txt
echo ""

# Try to import required modules
echo "Checking if dependencies are installed..."
MISSING_DEPS=0

if python3 -c "import flask" 2>/dev/null; then
    echo "✓ Flask is installed"
else
    echo "✗ Flask is NOT installed"
    MISSING_DEPS=1
fi

if python3 -c "import requests" 2>/dev/null; then
    echo "✓ Requests is installed"
else
    echo "✗ Requests is NOT installed"
    MISSING_DEPS=1
fi

if python3 -c "import bs4" 2>/dev/null; then
    echo "✓ BeautifulSoup4 is installed"
else
    echo "✗ BeautifulSoup4 is NOT installed"
    MISSING_DEPS=1
fi

echo ""

if [ $MISSING_DEPS -eq 1 ]; then
    echo "=================================================="
    echo "  DEPENDENCIES NOT INSTALLED"
    echo "=================================================="
    echo ""
    echo "To install dependencies, run:"
    echo ""
    echo "  # Option 1: Using virtual environment (recommended)"
    echo "  python3 -m venv venv"
    echo "  source venv/bin/activate"
    echo "  pip install -r requirements.txt"
    echo ""
    echo "  # Option 2: Using system packages"
    echo "  sudo apt-get install python3-flask python3-requests python3-bs4"
    echo "  # OR"
    echo "  sudo dnf install python3-flask python3-requests python3-beautifulsoup4"
    echo ""
    echo "  # Option 3: Using pip directly (if you have internet)"
    echo "  pip3 install -r requirements.txt"
    echo ""
    echo "Then run this script again to start the application."
    echo ""
    exit 1
fi

echo "=================================================="
echo "  ALL CHECKS PASSED!"
echo "=================================================="
echo ""
echo "Starting the Web Accessibility Checker..."
echo ""
echo "The application will be available at:"
echo "  http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
echo "=================================================="
echo ""

# Start the application
python3 app.py
