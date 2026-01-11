#!/bin/bash
echo "==================================="
echo "Verifying AccessibilityPublic Structure"
echo "==================================="
echo ""

echo "✓ Main Documentation Files:"
for file in README.md TEST-CASES-INDEX.md PROJECT-SUMMARY.md package.json; do
  if [ -f "$file" ]; then
    echo "  ✓ $file"
  else
    echo "  ✗ $file (MISSING)"
  fi
done

echo ""
echo "✓ Documentation Guides:"
for file in KEYBOARD-NAVIGATION COLOR-CONTRAST ALT-TEXT SCREEN-READER TESTING-GUIDE; do
  if [ -f "docs/$file.md" ]; then
    echo "  ✓ docs/$file.md"
  else
    echo "  ✗ docs/$file.md (MISSING)"
  fi
done

echo ""
echo "✓ Test Case Categories:"
for dir in keyboard-navigation color-contrast images-alt-text forms-labels screen-reader headings-structure aria-roles; do
  if [ -d "test-cases/$dir" ]; then
    echo "  ✓ test-cases/$dir/"
  else
    echo "  ✗ test-cases/$dir/ (MISSING)"
  fi
done

echo ""
echo "✓ Test Case HTML Files:"
for category in keyboard-navigation color-contrast images-alt-text forms-labels; do
  for type in good-example bad-example; do
    if [ -f "test-cases/$category/$type.html" ]; then
      lines=$(wc -l < "test-cases/$category/$type.html")
      echo "  ✓ test-cases/$category/$type.html ($lines lines)"
    else
      echo "  ✗ test-cases/$category/$type.html (MISSING)"
    fi
  done
done

echo ""
echo "✓ Example Scripts:"
for file in basic-testing.js automated-suite.js; do
  if [ -f "examples/$file" ]; then
    lines=$(wc -l < "examples/$file")
    echo "  ✓ examples/$file ($lines lines)"
  else
    echo "  ✗ examples/$file (MISSING)"
  fi
done

echo ""
echo "==================================="
echo "Summary:"
total_files=$(find . -type f \( -name "*.html" -o -name "*.md" -o -name "*.js" -o -name "*.json" \) | grep -v ".git" | wc -l)
echo "Total files created: $total_files"
echo "==================================="
