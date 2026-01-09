# WCAG 2.1 Level AA Compliance Checklist

This comprehensive checklist covers all WCAG 2.1 Level A and Level AA success criteria. Use this to ensure your web content meets accessibility standards.

## How to Use This Checklist

- ✅ Mark items as complete when they pass
- ❌ Mark items that fail
- N/A Mark items that don't apply to your content
- 🔍 Mark items requiring further review

---

## Principle 1: Perceivable

Information and user interface components must be presentable to users in ways they can perceive.

### Guideline 1.1: Text Alternatives

Provide text alternatives for any non-text content so that it can be changed into other forms people need, such as large print, braille, speech, symbols or simpler language.

#### 1.1.1 Non-text Content (Level A)

- [ ] All images have appropriate alt text
- [ ] Decorative images have empty alt attributes (alt="")
- [ ] Complex images (charts, graphs) have detailed descriptions
- [ ] Form inputs have associated labels
- [ ] Icons and icon fonts have text alternatives
- [ ] CAPTCHAs have alternative forms available

### Guideline 1.2: Time-based Media

Provide alternatives for time-based media.

#### 1.2.1 Audio-only and Video-only (Prerecorded) (Level A)

- [ ] Audio-only content has a text transcript
- [ ] Video-only content has a text transcript or audio description

#### 1.2.2 Captions (Prerecorded) (Level A)

- [ ] All prerecorded video with audio has captions

#### 1.2.3 Audio Description or Media Alternative (Prerecorded) (Level A)

- [ ] Prerecorded video has audio description OR full text alternative

#### 1.2.4 Captions (Live) (Level AA)

- [ ] All live audio/video has captions

#### 1.2.5 Audio Description (Prerecorded) (Level AA)

- [ ] All prerecorded video has audio description

### Guideline 1.3: Adaptable

Create content that can be presented in different ways without losing information or structure.

#### 1.3.1 Info and Relationships (Level A)

- [ ] Content structure is conveyed through proper HTML semantics
- [ ] Headings use proper heading tags (h1-h6) in logical order
- [ ] Lists use proper list markup (ul, ol, dl)
- [ ] Tables use proper table markup with th, caption, scope
- [ ] Form fields have programmatically associated labels
- [ ] Related form fields are grouped with fieldset and legend

#### 1.3.2 Meaningful Sequence (Level A)

- [ ] Content reading order is logical and meaningful
- [ ] CSS positioning doesn't create confusing reading order
- [ ] Tab order follows logical sequence

#### 1.3.3 Sensory Characteristics (Level A)

- [ ] Instructions don't rely solely on shape, size, or visual location
- [ ] Instructions don't rely solely on sound
- [ ] Instructions include multiple cues (e.g., "Click the Save button (checkmark icon)")

#### 1.3.4 Orientation (Level AA)

- [ ] Content works in both portrait and landscape orientations
- [ ] Content doesn't restrict orientation unless essential

#### 1.3.5 Identify Input Purpose (Level AA)

- [ ] Form fields that collect user information have appropriate autocomplete attributes
- [ ] Common fields (name, email, address) use proper autocomplete values

### Guideline 1.4: Distinguishable

Make it easier for users to see and hear content including separating foreground from background.

#### 1.4.1 Use of Color (Level A)

- [ ] Color is not the only means of conveying information
- [ ] Links are distinguishable from surrounding text without color alone
- [ ] Form validation errors are indicated by more than just color

#### 1.4.2 Audio Control (Level A)

- [ ] Auto-playing audio has a control to stop, pause, or adjust volume
- [ ] Auto-playing audio lasts less than 3 seconds OR has controls

#### 1.4.3 Contrast (Minimum) (Level AA)

- [ ] Normal text (< 18pt) has contrast ratio of at least 4.5:1
- [ ] Large text (≥ 18pt or ≥ 14pt bold) has contrast ratio of at least 3:1
- [ ] UI components and graphics have contrast ratio of at least 3:1

#### 1.4.4 Resize Text (Level AA)

- [ ] Text can be resized up to 200% without loss of content or functionality
- [ ] Layout adapts to text resizing
- [ ] No horizontal scrolling required at 200% zoom (on desktop)

#### 1.4.5 Images of Text (Level AA)

- [ ] Images of text are avoided unless essential or customizable
- [ ] Logos are acceptable as images of text

#### 1.4.10 Reflow (Level AA)

- [ ] Content reflows at 320px width without horizontal scrolling
- [ ] Content is readable and functional at 400% zoom
- [ ] No loss of information or functionality when reflowed

#### 1.4.11 Non-text Contrast (Level AA)

- [ ] UI components have 3:1 contrast against adjacent colors
- [ ] Graphics required for understanding have 3:1 contrast
- [ ] Focus indicators have 3:1 contrast

#### 1.4.12 Text Spacing (Level AA)

- [ ] Content is readable with modified text spacing:
  - [ ] Line height (line spacing) at least 1.5x font size
  - [ ] Paragraph spacing at least 2x font size
  - [ ] Letter spacing at least 0.12x font size
  - [ ] Word spacing at least 0.16x font size

#### 1.4.13 Content on Hover or Focus (Level AA)

- [ ] Hover/focus triggered content is dismissible (ESC key)
- [ ] Hoverable: Pointer can move to triggered content without dismissing
- [ ] Persistent: Content remains visible until dismissed, hover/focus removed, or no longer valid

---

## Principle 2: Operable

User interface components and navigation must be operable.

### Guideline 2.1: Keyboard Accessible

Make all functionality available from a keyboard.

#### 2.1.1 Keyboard (Level A)

- [ ] All functionality is available via keyboard
- [ ] No keyboard traps exist
- [ ] Custom controls are keyboard accessible

#### 2.1.2 No Keyboard Trap (Level A)

- [ ] Focus can move away from components using standard navigation
- [ ] If non-standard navigation required, user is advised of the method

#### 2.1.4 Character Key Shortcuts (Level A)

- [ ] Single character shortcuts can be turned off, remapped, or only active on focus

### Guideline 2.2: Enough Time

Provide users enough time to read and use content.

#### 2.2.1 Timing Adjustable (Level A)

- [ ] Time limits can be turned off, adjusted, or extended
- [ ] User is warned before time expires and has 20+ seconds to extend
- [ ] Or time limit is longer than 20 hours

#### 2.2.2 Pause, Stop, Hide (Level A)

- [ ] Moving, blinking, or scrolling content has controls to pause, stop, or hide
- [ ] Auto-updating content can be paused, stopped, or controlled

### Guideline 2.3: Seizures and Physical Reactions

Do not design content in a way that is known to cause seizures or physical reactions.

#### 2.3.1 Three Flashes or Below Threshold (Level A)

- [ ] No content flashes more than 3 times per second
- [ ] OR flashes are below general flash and red flash thresholds

### Guideline 2.4: Navigable

Provide ways to help users navigate, find content, and determine where they are.

#### 2.4.1 Bypass Blocks (Level A)

- [ ] "Skip to main content" link is provided
- [ ] Proper heading structure allows navigation
- [ ] Landmarks (header, nav, main, footer) are used

#### 2.4.2 Page Titled (Level A)

- [ ] Each page has a unique and descriptive title
- [ ] Title describes page topic or purpose

#### 2.4.3 Focus Order (Level A)

- [ ] Focus order is logical and intuitive
- [ ] Focus order preserves meaning and operability

#### 2.4.4 Link Purpose (In Context) (Level A)

- [ ] Link purpose is clear from link text alone or with context
- [ ] "Click here" and "Read more" links are avoided or enhanced with context
- [ ] Links with same text go to same destination

#### 2.4.5 Multiple Ways (Level AA)

- [ ] Multiple ways to find pages exist (navigation menu, search, sitemap, etc.)
- [ ] Exception: Page is step in a process

#### 2.4.6 Headings and Labels (Level AA)

- [ ] Headings are descriptive
- [ ] Labels are descriptive
- [ ] Headings and labels are clear and accurate

#### 2.4.7 Focus Visible (Level AA)

- [ ] Keyboard focus indicator is visible
- [ ] Focus indicator has sufficient contrast
- [ ] Focus indicator is not removed via CSS

### Guideline 2.5: Input Modalities

Make it easier for users to operate functionality through various inputs beyond keyboard.

#### 2.5.1 Pointer Gestures (Level A)

- [ ] Multipoint or path-based gestures have single-pointer alternatives
- [ ] Examples: pinch zoom, swipe gestures

#### 2.5.2 Pointer Cancellation (Level A)

- [ ] Down-event doesn't trigger actions (use up-event instead)
- [ ] OR action can be aborted/undone
- [ ] OR up-event reverses down-event
- [ ] OR triggering on down-event is essential

#### 2.5.3 Label in Name (Level A)

- [ ] Visible text labels match or are included in accessible names
- [ ] Speech input users can activate controls by speaking visible label

#### 2.5.4 Motion Actuation (Level A)

- [ ] Functions triggered by device motion can also be triggered by UI
- [ ] Motion actuation can be disabled

---

## Principle 3: Understandable

Information and the operation of user interface must be understandable.

### Guideline 3.1: Readable

Make text content readable and understandable.

#### 3.1.1 Language of Page (Level A)

- [ ] Page language is defined in HTML lang attribute
- [ ] Language attribute is accurate

#### 3.1.2 Language of Parts (Level AA)

- [ ] Changes in language are marked with lang attribute
- [ ] Foreign words and phrases are marked appropriately

### Guideline 3.2: Predictable

Make Web pages appear and operate in predictable ways.

#### 3.2.1 On Focus (Level A)

- [ ] Receiving focus doesn't trigger unexpected context changes
- [ ] Focus doesn't automatically submit forms or open new windows

#### 3.2.2 On Input (Level A)

- [ ] Changing settings doesn't cause unexpected context changes
- [ ] Context changes are explained before they occur
- [ ] Submit button is provided rather than onChange submission

#### 3.2.3 Consistent Navigation (Level AA)

- [ ] Navigation menus appear in same order across pages
- [ ] Repeated navigation elements are consistent

#### 3.2.4 Consistent Identification (Level AA)

- [ ] Icons, buttons, and components with same function have consistent labels
- [ ] Consistent naming and identification across site

### Guideline 3.3: Input Assistance

Help users avoid and correct mistakes.

#### 3.3.1 Error Identification (Level A)

- [ ] Form errors are clearly identified
- [ ] Error messages describe the error in text
- [ ] Errors are clearly associated with fields

#### 3.3.2 Labels or Instructions (Level A)

- [ ] Form fields have clear labels
- [ ] Required fields are indicated
- [ ] Expected data format is described
- [ ] Instructions are provided for complex inputs

#### 3.3.3 Error Suggestion (Level AA)

- [ ] Error messages suggest corrections when possible
- [ ] Suggestions don't compromise security

#### 3.3.4 Error Prevention (Legal, Financial, Data) (Level AA)

- [ ] Submissions are reversible, OR
- [ ] Data is checked and user can correct, OR
- [ ] Confirmation page is provided before final submission

---

## Principle 4: Robust

Content must be robust enough that it can be interpreted by a wide variety of user agents, including assistive technologies.

### Guideline 4.1: Compatible

Maximize compatibility with current and future user agents, including assistive technologies.

#### 4.1.1 Parsing (Level A)

- [ ] HTML is valid and well-formed
- [ ] Elements have complete start and end tags
- [ ] Elements are nested correctly
- [ ] No duplicate IDs exist
- [ ] Elements don't have duplicate attributes

#### 4.1.2 Name, Role, Value (Level A)

- [ ] All UI components have accessible names
- [ ] Roles, states, and properties are set correctly
- [ ] Custom components use appropriate ARIA attributes
- [ ] Status changes are programmatically determinable

#### 4.1.3 Status Messages (Level AA)

- [ ] Status messages are announced to screen readers
- [ ] Use role="status", role="alert", or aria-live appropriately
- [ ] Success messages, errors, and progress updates are announced

---

## Additional Checks

### Forms

- [ ] Form has clear and descriptive legend/heading
- [ ] Required fields are marked and announced
- [ ] Field format requirements are clearly stated
- [ ] Error messages are specific and helpful
- [ ] Success messages are announced
- [ ] Form can be completed with keyboard only

### Tables

- [ ] Data tables have caption or aria-label
- [ ] Header cells use \<th\> with appropriate scope
- [ ] Complex tables have additional markup (headers attribute)
- [ ] Layout tables are avoided or have role="presentation"

### Navigation

- [ ] Site navigation is consistent across pages
- [ ] Current page is indicated in navigation
- [ ] Breadcrumbs are provided for deep sites
- [ ] Search functionality is available

### Interactive Components

- [ ] Modals can be closed with ESC key
- [ ] Modals trap focus appropriately
- [ ] Accordions announce expanded/collapsed state
- [ ] Tabs announce selected state
- [ ] Carousels have pause button and keyboard controls

### Media and Content

- [ ] PDFs are accessible or HTML alternative provided
- [ ] SVGs have appropriate titles and descriptions
- [ ] Math equations use MathML or appropriate alternative
- [ ] Frame and iframe elements have titles

---

## Testing Tools for Verification

- **Automated**: axe DevTools, WAVE, Lighthouse, pa11y
- **Keyboard**: Test with keyboard only (Tab, Shift+Tab, Arrow keys, Enter, Space, Esc)
- **Screen Reader**: NVDA (Windows), JAWS (Windows), VoiceOver (Mac/iOS), TalkBack (Android)
- **Color Contrast**: Contrast Checker, Color Oracle
- **Zoom**: Test at 200% and 400% zoom levels
- **Mobile**: Test on actual devices with various screen readers

---

## Notes

This checklist is based on WCAG 2.1 Level AA success criteria. For Level AAA compliance or specific industry requirements, additional criteria may apply.

**Document Version**: 1.0.0  
**Last Updated**: 2026-01-09  
**Reference**: [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
