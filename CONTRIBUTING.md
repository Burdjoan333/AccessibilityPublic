# Contributing to Accessibility Testing Application

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## 🌟 Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit bug fixes
- ✨ Add new features
- 🎨 Improve UI/UX
- 🧪 Add tests
- 🌍 Translate content

## 🚀 Getting Started

### 1. Set Up Your Development Environment

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/AccessibilityPublic.git
   cd AccessibilityPublic
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/Burdjoan333/AccessibilityPublic.git
   ```
4. **Install dependencies**:
   ```bash
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

### 2. Create a Feature Branch

Always create a new branch for your work:

```bash
git checkout -b feature/your-feature-name
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding tests
- `style/` - Code style changes

Examples:
- `feature/add-csv-export`
- `fix/timeout-error`
- `docs/update-api-docs`

## 📋 Development Workflow

### 1. Keep Your Fork Updated

Before starting work, sync with upstream:

```bash
git checkout main
git fetch upstream
git merge upstream/main
git push origin main
```

### 2. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation as needed
- Test your changes thoroughly

### 3. Commit Your Changes

Write clear, descriptive commit messages:

```bash
git add .
git commit -m "Add: brief description of changes"
```

Commit message prefixes:
- `Add:` - New features
- `Fix:` - Bug fixes
- `Update:` - Updates to existing features
- `Remove:` - Removing code or features
- `Refactor:` - Code refactoring
- `Docs:` - Documentation changes
- `Test:` - Adding or updating tests
- `Style:` - Code style changes

Examples:
```
Add: CSV export functionality for test results
Fix: Timeout error when testing large websites
Update: Improve error handling in API service
Docs: Add troubleshooting section to README
```

### 4. Push Your Changes

```bash
git push origin feature/your-feature-name
```

### 5. Create a Pull Request

1. Go to your fork on GitHub
2. Click "Pull Request"
3. Select your branch
4. Fill out the PR template:
   - Clear title
   - Detailed description
   - Reference related issues
   - List changes made
   - Add screenshots if UI changes
5. Submit the PR

## 🎯 Code Style Guidelines

### JavaScript/React

- Use **ES6+** syntax
- Use **functional components** with hooks
- Use **meaningful variable names**:
  ```javascript
  // Good
  const testResults = await apiService.testUrl(url);
  
  // Bad
  const data = await apiService.testUrl(url);
  ```
- Use **async/await** instead of promises:
  ```javascript
  // Good
  async function fetchData() {
    try {
      const data = await apiService.getData();
      return data;
    } catch (error) {
      handleError(error);
    }
  }
  
  // Avoid
  function fetchData() {
    return apiService.getData()
      .then(data => data)
      .catch(error => handleError(error));
  }
  ```
- **Destructure** when possible:
  ```javascript
  // Good
  const { summary, violations, passes } = results;
  
  // Avoid
  const summary = results.summary;
  const violations = results.violations;
  ```
- Use **arrow functions** for callbacks:
  ```javascript
  // Good
  items.map(item => item.name)
  
  // Avoid
  items.map(function(item) { return item.name; })
  ```

### CSS

- Use **BEM-like naming** for classes
- Group related properties
- Use **meaningful class names**
- Add comments for complex styles
- Ensure **responsive design**

Example:
```css
/* Component: Test Form */
.test-form-container {
  background: white;
  border-radius: 12px;
  padding: 40px;
}

.test-form {
  max-width: 600px;
  margin: 0 auto;
}

.form-section {
  margin-bottom: 30px;
}

/* Responsive */
@media (max-width: 768px) {
  .test-form-container {
    padding: 20px;
  }
}
```

### Node.js/Express

- Use **async/await** for asynchronous operations
- Implement **proper error handling**
- Add **input validation**
- Use **middleware** appropriately
- Add **comments** for complex logic

Example:
```javascript
// Good
router.post('/test/url', async (req, res, next) => {
  try {
    const { url } = req.body;
    
    // Validate input
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }
    
    // Perform operation
    const results = await testService.testUrl(url);
    res.json(results);
  } catch (error) {
    next(error);
  }
});
```

## 🧪 Testing

### Running Tests

```bash
# Server tests
cd server
npm test

# Client tests
cd client
npm test
```

### Writing Tests

- Write tests for new features
- Update tests when modifying existing features
- Aim for good code coverage
- Test edge cases and error conditions

## 📝 Documentation

### Update Documentation When:

- Adding new features
- Changing API endpoints
- Modifying configuration
- Adding dependencies
- Changing installation steps

### Documentation Locations:

- `README.md` - Main documentation
- `CONTRIBUTING.md` - This file
- Code comments - Complex logic
- JSDoc comments - Functions and classes

### Writing Good Documentation:

- Be clear and concise
- Use examples
- Update related sections
- Check for broken links
- Use proper formatting

## 🐛 Reporting Bugs

### Before Reporting:

1. Search existing issues
2. Check if it's already fixed in main branch
3. Verify you can reproduce the bug
4. Gather relevant information

### Bug Report Should Include:

- **Clear title** - Describe the issue
- **Description** - What happened vs what should happen
- **Steps to reproduce**:
  1. Go to '...'
  2. Click on '...'
  3. See error
- **Expected behavior** - What should happen
- **Actual behavior** - What actually happened
- **Screenshots** - If applicable
- **Environment**:
  - OS: [e.g., macOS 13.0]
  - Browser: [e.g., Chrome 120]
  - Node version: [e.g., 18.0.0]
  - npm version: [e.g., 9.0.0]
- **Additional context** - Any other relevant information

## 💡 Suggesting Features

### Feature Request Should Include:

- **Clear title** - Describe the feature
- **Problem** - What problem does it solve?
- **Proposed solution** - How should it work?
- **Alternatives** - Other solutions considered?
- **Use cases** - Real-world examples
- **Benefits** - Why is this valuable?
- **Mockups** - Visual examples (if UI changes)

## 🔍 Code Review Process

### What We Look For:

- ✅ Code follows style guidelines
- ✅ Changes are well-tested
- ✅ Documentation is updated
- ✅ No unnecessary changes
- ✅ Commit messages are clear
- ✅ No security issues
- ✅ Performance considerations
- ✅ Accessibility best practices

### During Review:

- Be open to feedback
- Respond to comments
- Make requested changes
- Ask questions if unclear
- Be patient and respectful

## 🏆 Recognition

Contributors will be:
- Listed in release notes
- Mentioned in the README (for significant contributions)
- Credited in commit history

## ❓ Questions?

- Open an issue with the `question` label
- Check existing documentation
- Ask in pull request comments

## 📜 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome diverse perspectives
- Give and receive constructive feedback
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Personal or political attacks
- Publishing others' private information
- Other unprofessional conduct

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (ISC License).

---

**Thank you for contributing to a more accessible web! 🌐♿**
