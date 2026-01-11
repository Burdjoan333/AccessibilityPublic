# Alt Text for Images Testing Guide

## Overview

Alternative text (alt text) provides text descriptions of images for users who cannot see them, including blind users using screen readers, users with images disabled, and when images fail to load. Good alt text is concise, descriptive, and context-appropriate.

## WCAG Success Criteria

This guide addresses:

- **1.1.1 Non-text Content (Level A)**: All non-text content has a text alternative that serves the equivalent purpose

This is a Level A requirement, meaning it's essential for basic accessibility.

## The Purpose of Alt Text

Alt text serves multiple purposes:

1. **Screen Reader Users**: Blind users hear alt text read aloud
2. **Failed Images**: Text displays when images don't load
3. **Search Engines**: Helps with SEO and image search
4. **Context**: Provides information in non-visual contexts
5. **Bandwidth**: Users with images disabled due to slow connections

## Types of Images

### 1. Informative Images

**Purpose**: Convey information or concepts

**How to Write Alt Text**:
- Describe the content and meaning
- Be concise but complete
- Include relevant details
- Don't start with "image of" or "picture of"

**Examples**:

❌ **Bad**:
```html
<img src="team.jpg" alt="image">
<img src="team.jpg" alt="photo of people">
<img src="team.jpg" alt="">
```

✅ **Good**:
```html
<img src="team.jpg" alt="Team of five people collaborating around a conference table">
```

**More Examples**:
```html
<!-- Product photo -->
<img src="laptop.jpg" alt="Silver laptop computer with 15-inch display, open at 90-degree angle">

<!-- Data visualization -->
<img src="chart.png" alt="Bar chart showing 50% increase in sales from Q1 to Q4">

<!-- Infographic -->
<img src="process.png" alt="Three-step process: Research, Design, Test" 
     aria-describedby="process-details">
<div id="process-details">
  Detailed description of each step...
</div>
```

### 2. Decorative Images

**Purpose**: Visual decoration with no informational content

**How to Handle**:
- Use empty alt attribute: `alt=""`
- This tells screen readers to skip the image
- Never omit the alt attribute entirely

**Examples**:

❌ **Bad**:
```html
<!-- No alt attribute -->
<img src="decorative-border.png">

<!-- Describes decorative image -->
<img src="decorative-border.png" alt="decorative border line">
```

✅ **Good**:
```html
<img src="decorative-border.png" alt="">
<img src="background-pattern.png" alt="">
```

**When to Use Empty Alt**:
- Purely decorative images
- Icons adjacent to text that conveys the same meaning
- Spacer images
- Visual design elements with no meaning

### 3. Functional Images

**Purpose**: Images in links or buttons that perform an action

**How to Write Alt Text**:
- Describe the function/destination, not the image
- Focus on what happens when clicked
- Be action-oriented

**Examples**:

❌ **Bad**:
```html
<a href="/home">
  <img src="home-icon.png" alt="house icon">
</a>

<button>
  <img src="search.png" alt="magnifying glass">
</button>
```

✅ **Good**:
```html
<a href="/home">
  <img src="home-icon.png" alt="Home">
</a>

<button>
  <img src="search.png" alt="Search">
</button>

<!-- Or with more context -->
<a href="/download">
  <img src="pdf-icon.png" alt="Download PDF report">
</a>
```

### 4. Images of Text

**Purpose**: Images containing text (should be avoided when possible)

**How to Handle**:
- Include all text from the image in alt text
- Better: Use real text instead of images of text
- Exception: Logos (covered below)

**Examples**:

❌ **Bad**:
```html
<img src="welcome-banner.png" alt="banner">
```

✅ **Good**:
```html
<img src="welcome-banner.png" alt="Welcome to Our Store! Grand Opening Sale">
```

✅ **Better**:
```html
<h1>Welcome to Our Store!</h1>
<p>Grand Opening Sale</p>
<!-- Use real text instead of image -->
```

### 5. Complex Images

**Purpose**: Charts, diagrams, infographics with detailed information

**How to Handle**:
- Use short alt text for overview
- Provide long description separately
- Use `aria-describedby` to link to detailed description
- Consider data tables as alternative

**Examples**:

✅ **Good**:
```html
<figure>
  <img src="sales-chart.png" 
       alt="Bar chart showing quarterly sales growth"
       aria-describedby="chart-description">
  <figcaption id="chart-description">
    Sales data for 2024: Q1 $50K, Q2 $75K, Q3 $100K, Q4 $85K. 
    Overall trend shows 70% growth with slight Q4 decline.
  </figcaption>
</figure>

<!-- Or link to longer description -->
<img src="complex-diagram.png" 
     alt="Network architecture diagram"
     aria-describedby="network-details">
<div id="network-details">
  <h3>Network Architecture Details</h3>
  <p>Detailed text description of the diagram...</p>
</div>
```

### 6. Logos

**Purpose**: Company or product branding

**How to Handle**:
- Use company/product name as alt text
- Don't describe visual appearance
- Don't say "logo"
- Context matters (linked logo vs. standalone)

**Examples**:

❌ **Bad**:
```html
<img src="logo.png" alt="blue circle with white text logo">
<img src="logo.png" alt="our logo">
<img src="logo.png" alt="">  <!-- Don't use empty alt for logos -->
```

✅ **Good**:
```html
<img src="logo.png" alt="Acme Corporation">

<!-- In a link -->
<a href="/">
  <img src="logo.png" alt="Acme Corporation Home">
</a>
```

### 7. Icons with Adjacent Text

**Purpose**: Visual indicators paired with descriptive text

**How to Handle**:
- Use empty alt (`alt=""`) if text is adjacent
- The text already conveys the meaning
- Avoid redundancy

**Examples**:

❌ **Bad**:
```html
<img src="checkmark.png" alt="checkmark"> Success! Your order is complete.
<!-- Screen reader says: "checkmark Success! Your order is complete." -->

<img src="error.png" alt="error icon"> Error: Invalid email address.
<!-- Redundant -->
```

✅ **Good**:
```html
<img src="checkmark.png" alt=""> Success! Your order is complete.
<!-- Screen reader says: "Success! Your order is complete." -->

<img src="error.png" alt=""> Error: Invalid email address.
```

### 8. Image Maps

**Purpose**: Single image with multiple clickable areas

**How to Handle**:
- Provide alt text for the main image
- Provide alt text for each clickable area
- Describe the purpose of each area

**Examples**:

✅ **Good**:
```html
<img src="site-navigation.png" 
     alt="Site navigation menu"
     usemap="#nav-map">

<map name="nav-map">
  <area shape="rect" coords="0,0,100,50" 
        href="/products" alt="Products">
  <area shape="rect" coords="100,0,200,50" 
        href="/services" alt="Services">
  <area shape="rect" coords="200,0,300,50" 
        href="/contact" alt="Contact Us">
</map>
```

### 9. SVG Images

**Purpose**: Scalable vector graphics

**How to Handle**:
- Add `role="img"`
- Use `<title>` element for short description
- Use `<desc>` element for longer description
- Link with `aria-labelledby`

**Examples**:

✅ **Good**:
```html
<svg role="img" aria-labelledby="svg-title svg-desc">
  <title id="svg-title">Shopping cart</title>
  <desc id="svg-desc">Shopping cart with 3 items</desc>
  <!-- SVG content -->
</svg>

<!-- Decorative SVG -->
<svg role="img" aria-hidden="true">
  <!-- Decorative SVG content -->
</svg>
```

### 10. Background Images

**Purpose**: Images set via CSS

**How to Handle**:
- Don't use CSS background images for meaningful content
- If you must, ensure information is available in HTML
- Consider using `aria-label` on the container

**Examples**:

❌ **Bad**:
```html
<div style="background-image: url(important-announcement.png);"></div>
<!-- No text alternative -->
```

✅ **Good**:
```html
<div style="background-image: url(hero-bg.jpg);" 
     role="img" 
     aria-label="City skyline at sunset">
  <h1>Welcome to Our City</h1>
  <p>Content that provides the information...</p>
</div>

<!-- Better: Don't use background images for content -->
<div>
  <img src="important-announcement.png" 
       alt="Flash Sale: 50% Off All Items This Weekend">
</div>
```

## Writing Great Alt Text

### General Guidelines

1. **Be Accurate**: Describe what's actually in the image
2. **Be Succinct**: Aim for under 150 characters when possible
3. **Don't Be Redundant**: Don't repeat nearby text
4. **Provide Context**: Consider where the image appears
5. **Skip "Image of"**: Screen readers announce "image" already
6. **Include Text**: If image contains text, include it in alt
7. **Be Specific**: "Dog" < "Golden retriever puppy"
8. **End with Period**: For longer descriptions (helps screen reader pacing)

### Context Matters

The same image may need different alt text in different contexts:

**Example: Photo of Jane Smith**

```html
<!-- On team page -->
<img src="jane.jpg" alt="Jane Smith">

<!-- In article about CEOs -->
<img src="jane.jpg" alt="Jane Smith, CEO of Acme Corp">

<!-- In article about speaking -->
<img src="jane.jpg" alt="Jane Smith presenting at technology conference">
```

### Length Guidelines

- **Short**: 1-2 words for simple images, icons
- **Medium**: 1-2 sentences for photos, illustrations
- **Long**: Use `aria-describedby` for complex images
- **Limit**: Most screen readers cut off around 125 characters
- **For Long Descriptions**: Use separate text or `longdesc` attribute

## Testing Alt Text

### Manual Testing

1. **Read it Aloud**: Does it make sense without seeing the image?
2. **Cover the Image**: Does the alt text convey the necessary information?
3. **Use Screen Reader**: Test with NVDA, JAWS, or VoiceOver
4. **Review Context**: Does it fit in the surrounding content?
5. **Check All States**: Images in different states (hover, active, etc.)

### Automated Testing

```javascript
const { AccessibilityScanner } = require('accessibility-testing-tool');

async function testAltText() {
  const scanner = new AccessibilityScanner({
    wcagLevel: 'AA',
    wcagVersion: '2.1'
  });

  const results = await scanner.scanFile('test-cases/images-alt-text/bad-example.html');
  
  // Filter for alt text violations
  const altTextIssues = results.violations.filter(v => 
    v.id === 'image-alt' ||
    v.id === 'input-image-alt' ||
    v.id === 'image-redundant-alt' ||
    v.id === 'area-alt'
  );
  
  console.log(`Found ${altTextIssues.length} alt text issues`);
  altTextIssues.forEach(issue => {
    console.log(`\n${issue.description}`);
    console.log(`Help: ${issue.help}`);
    issue.nodes.forEach(node => {
      console.log(`  Element: ${node.html}`);
    });
  });
}

testAltText();
```

### Common Automated Test Results

**`image-alt`**: Images must have alternate text
- Missing alt attribute
- Fix: Add appropriate alt text or alt=""

**`image-redundant-alt`**: Image alt text should not repeat text
- Alt contains words like "image", "graphic", "photo"
- Fix: Remove redundant words

**`area-alt`**: Image map areas must have alt text
- `<area>` in image map missing alt
- Fix: Add descriptive alt to each area

**`input-image-alt`**: Image buttons must have alt text
- `<input type="image">` missing alt
- Fix: Add alt describing the button's action

## Decision Tree

```
Is the image meaningful?
├─ NO → Use alt=""
│      (Decorative, icons with adjacent text, spacers)
│
└─ YES → Does it link or have a function?
    ├─ YES → Describe the function/destination
    │        Examples: "Search", "Go to homepage", "Download report"
    │
    └─ NO → Is it complex (chart, diagram, map)?
        ├─ YES → Short alt + long description
        │        Use aria-describedby or figcaption
        │
        └─ NO → Describe the content
                 Be concise and context-appropriate
```

## Common Mistakes

1. ❌ Missing alt attribute entirely
2. ❌ alt="image" or alt="photo"
3. ❌ Using file names: alt="IMG_1234.jpg"
4. ❌ Starting with "Image of" or "Picture of"
5. ❌ Alt text for decorative images
6. ❌ Describing appearance instead of function
7. ❌ Overly verbose descriptions
8. ❌ Using same alt text in different contexts
9. ❌ Empty alt for meaningful images
10. ❌ Images of text without including the text

## Best Practices

1. **Alt Attribute is Required**: Every `<img>` must have alt attribute
2. **Empty is OK**: Use alt="" for decorative images
3. **Context is Key**: Consider where image appears
4. **Test Without Images**: Turn off images and see if page makes sense
5. **Get Feedback**: Ask screen reader users to review
6. **Be Consistent**: Use similar patterns across your site
7. **Update Alt Text**: When image purpose changes, update alt
8. **Avoid Redundancy**: Don't repeat caption text
9. **Use Longdesc Wisely**: For truly complex images
10. **Document Decisions**: Keep guidelines for your team

## Resources

- [WebAIM: Alternative Text](https://webaim.org/techniques/alttext/)
- [W3C Alt Decision Tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)
- [W3C Images Tutorial](https://www.w3.org/WAI/tutorials/images/)
- [Alt Text Best Practices](https://www.a11yproject.com/posts/alt-text/)
- [DIAGRAM Center: Image Description Guidelines](http://diagramcenter.org/making-images-accessible.html)

## Related Test Cases

- [test-cases/images-alt-text/good-example.html](../test-cases/images-alt-text/good-example.html) - Examples of accessible alt text
- [test-cases/images-alt-text/bad-example.html](../test-cases/images-alt-text/bad-example.html) - Common alt text mistakes
