# JAWS Screen Reader Testing Application

A comprehensive web-based accessibility testing application specifically designed for testing with JAWS (Job Access With Speech) screen reader. This application provides a variety of UI components and interactive elements to help testers evaluate screen reader compatibility and identify accessibility issues.

## Purpose

This testing application serves as a centralized tool for accessibility testers to:

- Evaluate JAWS screen reader compatibility with various UI components
- Test proper ARIA implementation and semantic HTML
- Verify keyboard navigation functionality
- Document accessibility issues and observations
- Export test results for reporting and documentation

## Features

### Testable Components

The application includes the following components for testing:

#### 1. **Form Elements**
- Text input fields with labels and descriptions
- Email input with validation
- Checkboxes with proper labeling
- Radio button groups
- Select dropdowns with options
- Textarea for multi-line input
- Submit and reset buttons
- Proper use of `aria-required`, `aria-describedby`, and fieldsets

#### 2. **Navigation Elements**
- Skip link for bypassing navigation
- Main navigation menu
- Breadcrumb navigation with `aria-current`
- Menu with submenu (expandable)
- Various link types (regular, external, download)
- Proper landmark roles and ARIA labels

#### 3. **Interactive Widgets**
- Buttons with different states and purposes
- Modal dialog with focus trapping
- Tab interface with arrow key navigation
- Accordion with expand/collapse functionality
- Proper ARIA attributes for state management

#### 4. **Data Tables**
- Sortable data table with proper headers
- Table caption for context
- Scope attributes for header associations
- Interactive sort buttons with announcements

#### 5. **ARIA Live Regions**
- Polite live region for status updates
- Assertive live region for urgent alerts
- Timer with dynamic content updates
- Proper use of `role`, `aria-live`, and `aria-atomic`

#### 6. **Results Panel**
- Comprehensive JAWS testing checklist
- Observations and issues text area
- Save/clear functionality with localStorage
- Export results to text file
- Status announcements for user actions

## How to Use with JAWS

### Setup and Installation

1. **Clone or download this repository:**
   ```bash
   git clone https://github.com/Burdjoan333/AccessibilityPublic.git
   cd AccessibilityPublic
   ```

2. **Open the application:**
   - Simply open `index.html` in your web browser
   - No server or build process required
   - Works offline once downloaded

3. **Ensure JAWS is running:**
   - Start JAWS screen reader before opening the application
   - Recommended: JAWS 2020 or later for best compatibility

### Testing Workflow

1. **Navigate through sections:**
   - Use JAWS landmarks navigation (R key) to jump between sections
   - Use heading navigation (H key) to browse section headings
   - Use the skip link (first element) to jump directly to main content

2. **Test each component type:**
   - Follow the JAWS testing checklist provided in the Results Panel
   - Use appropriate JAWS commands for each component type
   - Document any issues or unexpected behavior

3. **Common JAWS Commands:**
   - `Insert + F7`: List of links
   - `Insert + F5`: List of form fields
   - `Insert + F6`: List of headings
   - `Insert + Ctrl + R`: List of landmarks/regions
   - `R`: Next region/landmark
   - `H`: Next heading
   - `F`: Next form field
   - `B`: Next button
   - `T`: Next table
   - `K`: Next link

4. **Keyboard Navigation:**
   - `Tab`: Move to next interactive element
   - `Shift + Tab`: Move to previous element
   - `Enter`: Activate links and buttons
   - `Space`: Toggle checkboxes, activate buttons
   - `Arrow keys`: Navigate within tabs, radio buttons, and menus
   - `Escape`: Close modal dialogs

5. **Record your findings:**
   - Check items in the testing checklist as you verify them
   - Add detailed observations in the text area
   - Save your work periodically (uses browser localStorage)
   - Export results when testing is complete

## Components Available for Testing

### Forms Section (`#forms-section`)
- Text input with required attribute
- Email input with help text
- Checkbox group with legend
- Radio button group
- Select dropdown
- Textarea
- Submit and reset buttons

### Navigation Section (`#navigation-section`)
- Breadcrumb navigation
- Multi-level menu system
- Various link types and descriptions

### Widgets Section (`#widgets-section`)
- Primary, secondary, success, and danger buttons
- Disabled button state
- Modal dialog with focus management
- Tab interface with keyboard support
- Accordion panels with expand/collapse

### Tables Section (`#tables-section`)
- Employee directory table
- Sortable columns with announcements
- Proper header associations

### Live Regions Section (`#live-regions-section`)
- Polite status updates
- Assertive alerts
- Dynamic timer countdown

### Results Section (`#results-section`)
- JAWS testing checklist (25+ items)
- Observations text area
- Save, clear, and export functionality

## JAWS Testing Checklist

The application includes a comprehensive checklist organized by category:

### Form Elements Testing
- Labels associated with inputs
- Required fields announced
- Error messages readable
- Help text properly associated

### Navigation Testing
- Logical heading hierarchy
- Landmarks identified correctly
- Skip link functionality
- Descriptive link text

### Interactive Widgets Testing
- Button roles and labels
- Modal focus management
- Tab keyboard navigation
- Accordion state announcements

### Tables and Data Testing
- Header-cell associations
- Table captions
- Accessible sort functionality

### Live Regions Testing
- Polite updates timing
- Assertive interruptions
- Atomic region behavior

### Keyboard Navigation Testing
- Logical tab order
- Visible focus indicators
- Complete keyboard accessibility

## Accessibility Features

This application implements WCAG 2.1 Level AA standards:

- **Semantic HTML**: Proper use of HTML5 semantic elements
- **ARIA Attributes**: Comprehensive ARIA labeling and roles
- **Keyboard Support**: Full keyboard navigation without mouse
- **Focus Management**: Visible focus indicators and proper focus flow
- **Screen Reader Support**: Optimized for JAWS, NVDA, and other screen readers
- **Color Contrast**: Sufficient contrast ratios for text and interactive elements
- **Responsive Design**: Works on various screen sizes
- **Skip Links**: Quick navigation to main content

## Browser Compatibility

Recommended browsers for JAWS testing:

- **Google Chrome** (latest version) - Primary recommendation
- **Mozilla Firefox** (latest version) - Alternative option
- **Microsoft Edge** (latest version) - Windows integration

Note: JAWS compatibility may vary between browsers. Chrome typically provides the best experience.

## Technical Requirements

- Modern web browser (Chrome, Firefox, or Edge)
- JAWS screen reader (version 2020 or later recommended)
- JavaScript enabled
- localStorage support for saving observations

## File Structure

```
AccessibilityPublic/
│
├── index.html          # Main application HTML
├── styles.css          # All styling and visual presentation
├── script.js           # Interactive functionality and ARIA management
└── README.md           # This documentation file
```

## Contributing

This is a testing application for accessibility evaluation. If you find issues or have suggestions for additional test components, please submit an issue or pull request to the repository.

## License

This project is provided as-is for accessibility testing purposes.

## Support and Resources

- [JAWS Documentation](https://www.freedomscientific.com/products/software/jaws/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM JAWS Testing Guide](https://webaim.org/articles/jaws/)

## Version

Version 1.0.0 - January 2026

---

**Happy Testing!** If you encounter any issues with the application itself, please report them to the repository maintainer.
