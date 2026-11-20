# My Dogs — Design System

**Version:** 1.0  
**Type:** Visual Design Guidelines  
**Style:** Minimalist · Monochromatic · Editorial

---

# 1. Design Philosophy

O My Dogs utiliza uma identidade visual minimalista, baseada em contraste, tipografia e organização visual.

A interface deve valorizar as fotografias, mantendo os elementos de navegação discretos e funcionais.

### Design Principles

- **Minimalism:** evitar elementos decorativos desnecessários.
- **Visual hierarchy:** utilizar tipografia, espaçamento e contraste para organizar informações.
- **Photography first:** as fotografias devem ser o principal elemento visual da aplicação.
- **Consistency:** manter padrões visuais entre páginas e componentes.
- **Simplicity:** priorizar interações intuitivas e interfaces fáceis de utilizar.

# 2. Colour Palette

A paleta utiliza preto e branco como cores principais, complementados por tons neutros de cinza.

## 2.1 Theme Colours

| Name | HEX | Usage |
|---|---|---|
| Black | `#0A0A0B` | Primary background, text and buttons |
| White | `#FFFFFF` | Main background and text on dark surfaces |

## 2.2 Dark Grayscale

| Name | HEX | Usage |
|---|---|---|
| Dark 900 | `#0A0A0B` | Primary dark |
| Dark 800 | `#1E1F1F` | Dark surfaces |
| Dark 700 | `#2D2F2F` | Secondary dark |
| Dark 600 | `#373939` | Borders and dark elements |
| Dark 500 | `#505050` | Secondary text |
| Dark 400 | `#5B5C5D` | Disabled and muted elements |

## 2.3 Light Grayscale

| Name | HEX | Usage |
|---|---|---|
| Light 50 | `#FFFFFF` | Main background |
| Light 100 | `#F0F0F0` | Secondary background |
| Light 200 | `#E0E0E0` | Subtle surfaces |
| Light 300 | `#D1D1D1` | Borders |
| Light 400 | `#C2C2C2` | Dividers |
| Light 500 | `#B2B2B2` | Muted elements |

*The grayscale values are based on the visual reference and can be adjusted during implementation.*

## 2.4 CSS Variables

```css
:root {
  /* Theme */
  --color-primary: #0a0a0b;
  --color-secondary: #ffffff;

  /* Dark grayscale */
  --color-dark-900: #0a0a0b;
  --color-dark-800: #1e1f1f;
  --color-dark-700: #2d2f2f;
  --color-dark-600: #373939;
  --color-dark-500: #505050;
  --color-dark-400: #5b5c5d;

  /* Light grayscale */
  --color-light-50: #ffffff;
  --color-light-100: #f0f0f0;
  --color-light-200: #e0e0e0;
  --color-light-300: #d1d1d1;
  --color-light-400: #c2c2c2;
  --color-light-500: #b2b2b2;
}
```

# 3. Typography

## 3.1 Font Family

**Primary Font:** Gilroy

The typography should be geometric, clean and modern, with good readability.

Use the following font weights:

| Weight | Value | Usage |
|---|---:|---|
| Light | 300 | Secondary information |
| Regular | 400 | Body text |
| Medium | 500 | Subtitles and labels |
| Bold | 700 | Headings and emphasis |

If Gilroy font files are unavailable, use a visually similar sans-serif fallback.

```css
:root {
  --font-primary: 'Gilroy', Arial, sans-serif;

  --font-light: 300;
  --font-regular: 400;
  --font-medium: 500;
  --font-bold: 700;
}
```

## 3.2 Type Scale

| Element | Size | Weight | Usage |
|---|---:|---|---|
| H1 | 48px | Bold | Main page titles |
| H2 | 36px | Bold | Section headings |
| H3 | 24px | Medium | Component headings |
| H4 | 18px | Medium | Small headings |
| P1 | 16px | Regular | Main body text |
| P2 | 14px | Regular | Secondary text |
| P3 | 12px | Light | Captions and metadata |

### Typography CSS

```css
:root {
  --text-h1: 3rem;
  --text-h2: 2.25rem;
  --text-h3: 1.5rem;
  --text-h4: 1.125rem;

  --text-p1: 1rem;
  --text-p2: 0.875rem;
  --text-p3: 0.75rem;
}
```

# 4. Spacing & Layout

Use consistent spacing to maintain visual rhythm and separation between elements.

## 4.1 Spacing Scale

| Token | Value |
|---|---:|
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |
| 4XL | 96px |

```css
:root {
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;
  --spacing-4xl: 96px;
}
```

## 4.2 Layout Guidelines

- Use a centered content container.
- Maintain consistent horizontal page padding.
- Avoid excessive empty space in functional areas.
- Use CSS Grid for photo galleries.
- Use Flexbox for navigation and component alignment.
- Keep the layout responsive.
- Prioritize the available space for photographs.

# 5. Border Radius & Borders

The interface should use subtle borders and restrained corner rounding.

| Element | Radius |
|---|---:|
| Buttons | 6px |
| Inputs | 6px |
| Cards | 6px |
| Image containers | 6px |
| Modals | 6px |

```css
:root {
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;

  --border-color: #d1d1d1;
  --border-width: 1px;
}
```

Avoid excessive rounded elements and pill-shaped components.

# 6. Buttons

Buttons should have simple shapes, clear labels and consistent dimensions.

## 6.1 Primary Button

- Background: `#0A0A0B`
- Text: `#FFFFFF`
- Font size: 16px
- Font weight: Regular
- Border radius: 6px
- Padding: 16px 32px

### States

| State | Background | Text |
|---|---|---|
| Default | `#2D2F2F` | `#FFFFFF` |
| Hover | `#0A0A0B` | `#FFFFFF` |
| Disabled | `#5B5C5D` | `#FFFFFF` |

## 6.2 Secondary Button

- Background: Transparent
- Text: `#0A0A0B`
- Border: 1px solid `#B2B2B2`
- Font size: 16px
- Border radius: 6px

### States

| State | Background | Border |
|---|---|---|
| Default | `#FFFFFF` | `#B2B2B2` |
| Hover | `#0A0A0B` | `#0A0A0B` |
| Disabled | `#F0F0F0` | `#F0F0F0` |

## 6.3 Icon Button

Used for actions that are visually represented by icons.

Examples:
- Search
- Notifications
- Delete
- Edit
- Close
- More options
- Favorite

Guidelines:
- Use consistent icon dimensions.
- Provide accessible labels.
- Maintain sufficient clickable area.
- Include hover and disabled states.

# 7. Form Elements

Inputs should follow the same minimalist visual language.

### Text Input

- Background: `#FFFFFF`
- Text: `#0A0A0B`
- Border: 1px solid `#B2B2B2`
- Border radius: 6px
- Padding: 12px 16px

### States

| State | Border |
|---|---|
| Default | `#B2B2B2` |
| Focus | `#0A0A0B` |
| Error | Use a distinct error indicator |
| Disabled | `#E0E0E0` |

Labels should remain visible and should not rely exclusively on placeholders.

# 8. Navigation / Topbar

The topbar should be minimal, with a height of approximately 70px.

### Structure

- Application logo or name.
- Main navigation.
- Search action.
- Optional user or settings actions.

### Guidelines

- Height: 70px.
- Background: `#FFFFFF`.
- Text: `#0A0A0B`.
- Bottom border: 1px solid `#D1D1D1`.
- Align elements vertically.
- Keep navigation simple and unobtrusive.

On smaller screens, navigation should adapt to a compact layout.

# 9. Gallery Components

The gallery is the main feature of My Dogs. Its components must prioritize photography.

## 9.1 Gallery Grid

Use CSS Grid to display photographs.

Guidelines:
- Responsive column count.
- Consistent spacing between images.
- Avoid unnecessary borders.
- Maintain consistent visual alignment.
- Use appropriate image rendering.
- Preserve image quality.

The number of columns should adapt to screen width rather than remain fixed.

## 9.2 Photo Card

Each photo card should prioritize the image itself.

Optional elements:
- Image.
- Date.
- Photo description.
- Favorite action.
- Additional actions.

Guidelines:
- Keep metadata visually secondary.
- Avoid excessive text over photographs.
- Use subtle interaction feedback.
- Provide a consistent image ratio when appropriate.

## 9.3 Image Viewer

The image viewer should provide a distraction-free experience.

Recommended elements:
- Large photograph.
- Close action.
- Previous and next navigation.
- Photo metadata.
- Optional image actions.

Use a dark background when displaying photographs in an expanded viewer to emphasize the image.

## 9.4 Empty State

When the gallery has no photographs:

- Display a simple message.
- Explain that no photos have been added.
- Provide a clear action to upload the first photograph.

Avoid unnecessary illustrations and decorative elements.

# 10. Responsive Design

The application must work on desktop, tablet and mobile.

### Breakpoints

| Device | Width |
|---|---:|
| Mobile | Up to 767px |
| Tablet | 768px–1023px |
| Desktop | 1024px and above |

### Guidelines

- Adjust gallery columns according to available width.
- Reduce page padding on mobile.
- Avoid horizontal overflow.
- Keep buttons and interactive elements accessible.
- Ensure photographs remain properly displayed.
- Adapt navigation for smaller screens.

# 11. Interaction & Animation

Animations should be subtle and functional.

Recommended interactions:
- Button hover transitions.
- Image hover effects.
- Smooth modal transitions.
- Visual feedback during uploads.
- Loading indicators.

Guidelines:
- Prefer short transitions.
- Avoid excessive movement.
- Do not sacrifice usability for animation.
- Respect `prefers-reduced-motion`.

# 12. Accessibility

Accessibility must be considered in every component.

- Use semantic HTML.
- Provide descriptive `alt` attributes for photographs.
- Use accessible labels for icon buttons.
- Maintain sufficient color contrast.
- Support keyboard navigation.
- Provide visible focus indicators.
- Do not communicate status through color alone.
- Use appropriate ARIA attributes when necessary.

# 13. Implementation Guidelines

When implementing the Design System:

1. Centralize reusable colors, typography and spacing in CSS variables.
2. Keep component styles consistent.
3. Avoid hardcoded values when an existing design token is available.
4. Prefer reusable components for repeated interface elements.
5. Keep gallery components focused on displaying and interacting with photographs.
6. Preserve the monochromatic visual identity.
7. Avoid introducing additional colors without a functional reason.

---

# 14. Design System Summary

| Category | Definition |
|---|---|
| Visual Style | Minimalist / Monochromatic |
| Primary Color | `#0A0A0B` |
| Secondary Color | `#FFFFFF` |
| Font Family | Gilroy |
| Font Weights | 300, 400, 500, 700 |
| Button Radius | 6px |
| Input Radius | 6px |
| Topbar Height | 70px |
| Layout | Responsive |
| Gallery | CSS Grid |
| Main Priority | Photography |

**Final Principle:** The interface should remain visually simple, allowing the photographs to be the main focus of the My Dogs experience.