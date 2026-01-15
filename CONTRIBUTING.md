# Contributing to Accessibility Testing Framework

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Table of Contents
1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [Making Changes](#making-changes)
5. [Testing](#testing)
6. [Submitting Changes](#submitting-changes)
7. [Coding Standards](#coding-standards)
8. [Documentation](#documentation)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive experience for everyone. We pledge to make participation in our project a harassment-free experience for everyone, regardless of:

- Age
- Body size
- Disability
- Ethnicity
- Gender identity and expression
- Level of experience
- Nationality
- Personal appearance
- Race
- Religion
- Sexual identity and orientation

### Our Standards

**Positive behaviors**:
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what's best for the community
- Showing empathy towards other community members

**Unacceptable behaviors**:
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information
- Other conduct which could reasonably be considered inappropriate

## Getting Started

### Prerequisites

- Node.js 14.0.0 or higher
- Git
- A GitHub account
- Basic knowledge of JavaScript
- Understanding of web accessibility concepts

### Finding Issues to Work On

1. Check the [issue tracker](https://github.com/Burdjoan333/AccessibilityPublic/issues)
2. Look for issues labeled:
   - `good first issue` - Great for newcomers
   - `help wanted` - We need assistance
   - `enhancement` - New features
   - `bug` - Something isn't working

3. Comment on the issue to express interest before starting work

## Development Setup

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/YOUR_USERNAME/AccessibilityPublic.git
cd AccessibilityPublic
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 4. Verify Setup

```bash
# Run existing tests
npm test

# Run demo
npm run test:demo
```

## Making Changes

### Types of Contributions

#### Bug Fixes

1. Create an issue describing the bug (if not already created)
2. Reference the issue in your commits
3. Add tests that reproduce the bug
4. Fix the bug
5. Verify tests pass

#### New Features

1. Discuss the feature in an issue first
2. Get approval from maintainers
3. Implement the feature
4. Add tests
5. Update documentation

#### Documentation

1. Fix typos and clarify explanations
2. Add examples
3. Update API documentation
4. Improve user guides

#### Tests

1. Add missing test coverage
2. Improve existing tests
3. Add edge case tests

### Project Structure

```
AccessibilityPublic/
├── bin/                    # CLI scripts
│   └── cli.js
├── src/
│   ├── index.js           # Main entry point
│   ├── core/              # Core functionality
│   │   ├── tester.js
│   │   └── screen-reader-checker.js
│   ├── reporting/         # Report generation
│   │   └── report-generator.js
│   ├── validators/        # Configuration validators
│   │   └── config-validator.js
│   └── examples/          # Example scripts
├── docs/                  # Documentation
├── reports/              # Generated reports (git-ignored)
└── package.json
```

### Coding Guidelines

#### JavaScript Style

```javascript
// Use const for variables that don't change
const framework = new AccessibilityTestingFramework();

// Use let for variables that change
let count = 0;

// Use descriptive names
const violationCount = results.violations.length;

// Use camelCase for variables and functions
function checkAccessibility() { }

// Use PascalCase for classes
class AccessibilityTester { }

// Add JSDoc comments for functions
/**
 * Check screen reader compatibility
 * @param {string} html - HTML content to check
 * @param {Object} options - Check options
 * @returns {Object} Compatibility results
 */
function checkCompatibility(html, options) { }
```

#### Error Handling

```javascript
// Always handle errors
try {
  const results = await framework.runTests();
} catch (error) {
  console.error('Test failed:', error.message);
  // Handle gracefully
}

// Validate inputs
function validateConfig(config) {
  if (!config) {
    throw new Error('Configuration is required');
  }
  // Validate and return
}
```

#### Async/Await

```javascript
// Use async/await for asynchronous operations
async function runTests() {
  const results = await framework.test();
  return results;
}

// Don't mix callbacks and promises
// BAD:
function test(callback) {
  framework.test().then(results => callback(results));
}

// GOOD:
async function test() {
  return await framework.test();
}
```

### Adding New Checks

To add a new accessibility check:

1. Add the check method to `src/core/tester.js`:

```javascript
/**
 * Check for new accessibility issue
 */
checkNewFeature(content) {
  const violations = [];
  
  // Implement check logic
  const matches = content.match(/pattern/gi) || [];
  
  matches.forEach((match, index) => {
    if (/* condition */) {
      violations.push({
        id: 'new-feature-check',
        impact: 'serious',
        description: 'Description of the issue',
        help: 'How to fix it',
        helpUrl: 'https://link-to-documentation',
        nodes: [{
          html: match,
          target: [`selector:nth-child(${index + 1})`],
          failureSummary: 'What failed'
        }]
      });
    }
  });
  
  return violations;
}
```

2. Call it in `performChecks()`:

```javascript
performChecks(content, options) {
  const checks = {
    violations: [],
    passes: []
  };
  
  // Add your check
  checks.violations.push(...this.checkNewFeature(content));
  
  return checks;
}
```

3. Add tests for your check
4. Update documentation

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run specific example
node src/examples/basic-usage.js
node src/examples/jaws-testing.js

# Run demo
npm run test:demo
```

### Writing Tests

Create test HTML samples:

```javascript
// In your test file
const testHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Test</title>
</head>
<body>
    <h1>Test Page</h1>
    <!-- Add elements to test -->
</body>
</html>
`;

// Run tests
const framework = new AccessibilityTestingFramework();
await framework.runAccessibilityTests('test.html');
const results = framework.getResults();

// Verify results
if (results[0].results.violations.length === 0) {
  console.log('✓ Test passed');
} else {
  console.error('✗ Test failed');
}
```

### Test Coverage

Aim for:
- All new functions are tested
- Edge cases are covered
- Error conditions are tested
- Both passing and failing scenarios

## Submitting Changes

### Commit Messages

Use clear, descriptive commit messages:

```bash
# Good commit messages
git commit -m "Add color contrast checking feature"
git commit -m "Fix heading hierarchy validation bug"
git commit -m "Update documentation for JAWS testing"
git commit -m "Refactor report generator for better performance"

# Bad commit messages
git commit -m "fix bug"
git commit -m "updates"
git commit -m "wip"
```

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Example**:
```
feat: Add ARIA live region checking

Implement checking for proper aria-live attribute usage on
dynamic content. Adds detection of elements that should have
aria-live but don't.

Closes #123
```

### Pull Request Process

1. **Update your branch**:
```bash
git fetch origin
git rebase origin/main
```

2. **Push your changes**:
```bash
git push origin feature/your-feature-name
```

3. **Create Pull Request**:
   - Go to GitHub
   - Click "New Pull Request"
   - Fill in the template
   - Link related issues

4. **Pull Request Template**:
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
- [ ] Tests added/updated
- [ ] All tests pass
- [ ] Manual testing completed

## Documentation
- [ ] README updated
- [ ] API docs updated
- [ ] Examples added/updated

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] No new warnings generated

## Related Issues
Closes #(issue number)
```

5. **Code Review**:
   - Address reviewer feedback
   - Make requested changes
   - Push updates to same branch
   - Respond to comments

6. **Merge**:
   - Maintainers will merge when approved
   - Delete your branch after merge

## Coding Standards

### Documentation

#### Code Comments

```javascript
// Use comments for complex logic
function complexCalculation(data) {
  // Calculate weighted average based on user preferences
  // Weight formula: base_weight * (1 + priority_factor)
  const weighted = data.map(item => 
    item.value * (1 + item.priority / 100)
  );
  
  return weighted.reduce((sum, val) => sum + val, 0) / weighted.length;
}
```

#### JSDoc

```javascript
/**
 * Run accessibility tests on HTML content
 * @param {string} url - URL or identifier for the content
 * @param {Object} [options] - Optional test configuration
 * @param {string} [options.context] - HTML content to test
 * @param {string[]} [options.rules] - Specific rules to run
 * @returns {Promise<Object>} Test results with violations and passes
 * @throws {Error} If URL is invalid or content cannot be parsed
 * @example
 * const results = await tester.test('page.html', {
 *   context: htmlContent,
 *   rules: ['image-alt', 'color-contrast']
 * });
 */
async function test(url, options = {}) {
  // Implementation
}
```

### File Organization

```javascript
// 1. Dependencies
const fs = require('fs');
const path = require('path');

// 2. Constants
const DEFAULT_CONFIG = {
  wcagLevel: 'AA'
};

// 3. Class definition
class MyClass {
  constructor(config) {
    this.config = config;
  }
  
  // Public methods first
  publicMethod() { }
  
  // Private methods after
  _privateMethod() { }
}

// 4. Helper functions
function helperFunction() { }

// 5. Exports
module.exports = MyClass;
```

### Naming Conventions

```javascript
// Constants: UPPER_SNAKE_CASE
const MAX_RETRIES = 3;

// Classes: PascalCase
class AccessibilityTester { }

// Functions/Methods: camelCase
function checkAccessibility() { }

// Variables: camelCase
const testResults = [];

// Private methods: _camelCase
_internalHelper() { }

// Booleans: is/has/can prefix
const isValid = true;
const hasErrors = false;
const canSubmit = true;
```

## Documentation

### When to Update Documentation

Update documentation when:
- Adding new features
- Changing existing functionality
- Fixing bugs that affect usage
- Adding new examples
- Changing configuration options

### Documentation Files

- `README.md` - Main documentation
- `docs/USER_GUIDE.md` - User guide
- `CONTRIBUTING.md` - This file
- Code comments - Inline documentation
- JSDoc comments - API documentation

### Example Documentation

When adding a feature, update:

1. **README.md**:
```markdown
### New Feature

Description of the feature and why it's useful.

#### Usage
\`\`\`javascript
const result = framework.newFeature();
\`\`\`
```

2. **USER_GUIDE.md**:
```markdown
## Using the New Feature

Step-by-step guide...
```

3. **Examples**:
```javascript
// src/examples/new-feature-example.js
```

## Getting Help

### Questions?

- Open an issue with label `question`
- Check existing documentation
- Review examples
- Ask in discussions

### Stuck?

- Comment on your PR
- Ask for help in the issue
- Tag maintainers

### Need Clarification?

- Request clarification on issues
- Discuss design decisions
- Ask about implementation approaches

## Recognition

Contributors will be:
- Listed in README.md
- Mentioned in release notes
- Acknowledged in documentation

Thank you for contributing to making the web more accessible! 🎉

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
