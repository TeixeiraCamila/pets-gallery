# My Pets Design System

**Version:** 1.1  
**Type:** Visual Design Guidelines  
**Style:** Minimalist · Editorial · Cream and Navy

---

# 1. Design Philosophy

O My Pets utiliza uma identidade visual minimalista, baseada em contraste, tipografia e organização visual.

Valorize as fotografias e mantenha a navegação discreta e funcional.

### Design Principles

- **Minimalism:** evitar elementos decorativos desnecessários.
- **Visual hierarchy:** utilizar tipografia, espaçamento e contraste para organizar informações.
- **Photography first:** mantenha as fotografias como elemento principal da tela.
- **Consistency:** manter padrões visuais entre páginas e componentes.
- **Simplicity:** priorizar interações intuitivas e interfaces fáceis de utilizar.

# 2. Colour Palette

A paleta usa creme quente e azul-marinho como cores principais, complementados por cinzas com tom bege ou azulado.

## 2.1 Theme Colours

| Name | HEX | Usage |
|---|---|---|
| Primary (`--ds-primary`) | `#F8F0E3` | Text, icons and light surfaces |
| Secondary (`--ds-secondary`) | `#030E27` | Page background and dark surfaces |

## 2.2 Dark Grayscale

| Name | HEX | Usage |
|---|---|---|
| Dark 900 | `#030E27` | Primary dark, same as secondary |
| Dark 800 | `#101C35` | Dark surfaces |
| Dark 700 | `#1E2A42` | Secondary dark, button shadow |
| Dark 600 | `#303B51` | Dark elements |
| Dark 500 | `#566074` | Secondary text |
| Dark 400 | `#7D8798` | Disabled and muted elements |

## 2.3 Light Grayscale

| Name | HEX | Usage |
|---|---|---|
| Light 50 | `#F8F0E3` | Primary light, same as primary |
| Light 100 | `#F2EADC` | Photo card background |
| Light 200 | `#E8DFD0` | Subtle surfaces |
| Light 300 | `#D8CEBD` | Borders |
| Light 400 | `#C5BAA8` | Dividers |
| Light 500 | `#A99E8D` | Muted elements |

*Error colour:* `#C65B50`, applied by the global `.error` class.

*The values above mirror `src/style.css`. Grays carry warm and navy tints instead of neutral gray.*

## 2.4 CSS Variables

```css
:root {
  /* Theme */
  --ds-primary: #f8f0e3;
  --ds-secondary: #030e27;

  /* Dark grayscale */
  --ds-dark-900: #030e27;
  --ds-dark-800: #101c35;
  --ds-dark-700: #1e2a42;
  --ds-dark-600: #303b51;
  --ds-dark-500: #566074;
  --ds-dark-400: #7d8798;

  /* Light grayscale */
  --ds-light-50: #f8f0e3;
  --ds-light-100: #f2eadc;
  --ds-light-200: #e8dfd0;
  --ds-light-300: #d8cebd;
  --ds-light-400: #c5baa8;
  --ds-light-500: #a99e8d;

  /* Font family & weights */
  --ds-font-primary: "Gilroy", Arial, sans-serif;
  --ds-font-light: 300;
  --ds-font-regular: 400;
  --ds-font-medium: 500;
  --ds-font-bold: 700;

  /* Type scale */
  --ds-text-h1: 48px;
  --ds-text-h2: 36px;
  --ds-text-h3: 24px;
  --ds-text-h4: 18px;
  --ds-text-p1: 16px;
  --ds-text-p2: 14px;
  --ds-text-p3: 12px;

  /* Spacing */
  --ds-spacing-xs: 4px;
  --ds-spacing-sm: 8px;
  --ds-spacing-md: 16px;
  --ds-spacing-lg: 24px;
  --ds-spacing-xl: 32px;
  --ds-spacing-2xl: 48px;
  --ds-spacing-3xl: 64px;
  --ds-spacing-4xl: 96px;

  /* Radius */
  --ds-radius-sm: 4px;
  --ds-radius-md: 6px;
  --ds-radius-lg: 8px;

  /* Border */
  --ds-border-color: var(--ds-primary);
  --ds-border-width: 1px;
}
```

Base global:

```css
body {
  font-family: var(--ds-font-primary);
  font-size: var(--ds-text-p1);
  font-weight: var(--ds-font-light);
  color: var(--ds-primary);
  background-color: var(--ds-secondary);
}

.error {
  color: #c65b50;
  font-size: var(--ds-text-p2);
}
```

# 3. Typography

## 3.1 Font Family

**Primary Font:** Gilroy

Use geometria, limpeza e legibilidade na tipografia.

Gilroy Light (300) e Gilroy ExtraBold (700) têm arquivos locais. Os tokens 400 e 500 existem; o navegador sintetiza esses pesos.

| Weight | Value | Usage |
|---|---:|---|
| Light | 300 | Body text and secondary information |
| Regular | 400 | Body text |
| Medium | 500 | Subtitles and labels |
| Bold | 700 | Headings and emphasis |

Use `Arial` como fallback.

```css
:root {
  --ds-font-primary: "Gilroy", Arial, sans-serif;

  --ds-font-light: 300;
  --ds-font-regular: 400;
  --ds-font-medium: 500;
  --ds-font-bold: 700;
}
```

## 3.2 Type Scale

| Element | Size | Weight | Usage |
|---|---:|---|---|
| H1 | 48px | Bold | Main page titles |
| H2 | 36px | Bold | Section headings |
| H3 | 24px | Medium | Component headings |
| H4 | 18px | Medium | Small headings |
| P1 | 16px | Light | Main body text |
| P2 | 14px | Light | Secondary text and errors |
| P3 | 12px | Light | Captions and metadata |

### Typography CSS

```css
:root {
  --ds-text-h1: 48px;
  --ds-text-h2: 36px;
  --ds-text-h3: 24px;
  --ds-text-h4: 18px;

  --ds-text-p1: 16px;
  --ds-text-p2: 14px;
  --ds-text-p3: 12px;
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
  --ds-spacing-xs: 4px;
  --ds-spacing-sm: 8px;
  --ds-spacing-md: 16px;
  --ds-spacing-lg: 24px;
  --ds-spacing-xl: 32px;
  --ds-spacing-2xl: 48px;
  --ds-spacing-3xl: 64px;
  --ds-spacing-4xl: 96px;
}
```

## 4.2 Layout Guidelines

- Use a centered content container.
- Maintain consistent horizontal page padding.
- Avoid excessive empty space in functional areas.
- Use Flexbox with wrapping for the photo gallery.
- Use Flexbox for navigation and component alignment.
- Keep the header sticky at the top.
- Keep the layout responsive.
- Reserve espaço para as fotografias.

# 5. Border Radius & Borders

Use bordas sutis e cantos com arredondamento contido.

| Element | Radius |
|---|---:|
| Buttons | 6px |
| Inputs | 6px |
| Cards | 6px |
| Image containers | 6px |
| Modals | 6px |

```css
:root {
  --ds-radius-sm: 4px;
  --ds-radius-md: 6px;
  --ds-radius-lg: 8px;

  --ds-border-color: var(--ds-primary);
  --ds-border-width: 1px;
}
```

The border color follows `--ds-primary`, so it changes with the theme.

Avoid excessive rounded elements and pill-shaped components.

# 6. Buttons

Use formas simples, rótulos claros e medidas consistentes nos botões.

## 6.1 Primary Button

Used for the header links and actions.

- Background: transparent
- Text: `--ds-primary` (`#F8F0E3`)
- Font size: 16px
- Font weight: Light (300)
- Border radius: 6px
- Padding: 12px 16px
- Shadow: `-2px 2px var(--ds-dark-400)`

### States

| State | Background | Text | Shadow |
|---|---|---|---|
| Default | Transparent | `#F8F0E3` | `-2px 2px var(--ds-dark-400)` |
| Hover | Transparent | `#F8F0E3` | `-3px 3px var(--ds-dark-400)` |
| Disabled | `--ds-dark-400` | `--ds-secondary` | None |

Action buttons inside views use solid `--ds-primary` background with `--ds-secondary` text.

## 6.2 Secondary Button

- Background: Transparent
- Text: `--ds-primary`
- Border: 1px solid `--ds-border-color`
- Font size: 16px
- Border radius: 6px

### States

| State | Background | Border |
|---|---|---|
| Default | Transparent | `--ds-border-color` |
| Hover | `--ds-primary` | `--ds-primary` |
| Disabled | `--ds-dark-400` | `--ds-dark-400` |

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

Use a mesma linguagem visual dos botões nos inputs.

### Text Input

- Background: `--ds-secondary` (`#030E27`)
- Text: `--ds-primary` (`#F8F0E3`)
- Border: 1px solid `--ds-border-color`
- Border radius: 6px
- Padding: 12px 16px

### States

| State | Border |
|---|---|
| Default | `--ds-border-color` |
| Focus | `--ds-primary` |
| Error | `#C65B50` |
| Disabled | `--ds-dark-400` |

Use rótulos visíveis em vez de placeholder.

# 8. Navigation / Topbar

The header stays visible while the page scrolls.

### Structure

- Application name (`Pet's`).
- Main navigation with links to gallery, upload and admin.

### Guidelines

- Position: sticky at `top: 0`, with `z-index: 1`.
- Background: `--ds-secondary`.
- Text: `--ds-primary`.
- Padding bottom: `--ds-spacing-md`.
- Navigation aligned to the top right with `--ds-spacing-sm` gap.
- Keep navigation simple and unobtrusive.

Adapte a navegação a telas menores.

# 9. Gallery Components

The gallery is the main feature of My Pets. Its components must prioritize photography.

## 9.1 Gallery Grid

Use Flexbox with wrapping to display photographs.

Guidelines:
- Cards up to 100px wide and 140px tall.
- Consistent 16px spacing between cards.
- Preencha as vagas com cards brancos quando houver menos fotos que vagas.
- Mix photos and blank cards in the same grid.
- Avoid unnecessary borders.
- Maintain consistent visual alignment.
- Use appropriate image rendering.
- Preserve image quality.

## 9.2 Photo Card

Priorize a imagem no card.

Elements:
- Image with a perforated stamp border.
- Link to the photo view.
- Card branco para vaga livre.

Guidelines:
- Keep the card at 100px × 140px.
- Use `--ds-light-100` as the card background.
- Amplie a imagem no hover até `scale(1.06)` em 180ms.
- Provide loading and error states for images.

## 9.3 Image Viewer

The photo view shows a single photograph on the dark background.

Elementos:
- Foto grande com `max-height: 70svh` e `object-fit: contain`.
- Título e descrição da foto.
- Ação de exclusão para o administrador logado.

## 9.4 Empty State

Com menos fotos do que vagas:

- Preencha as vagas com cards brancos.
- Use the same card dimensions and spacing as photo cards.
- Avoid unnecessary illustrations and decorative elements.

# 10. Responsive Design

The application must work on desktop, tablet and mobile.

### Breakpoints

| Device | Width |
|---|---:|
| Mobile | Up to 767px |
| Tablet | 768px–1023px |
| Desktop | 1024px and above |

### Guidelines

- Ajuste a quantidade de cards conforme largura e altura disponíveis.
- Reduce page padding on mobile.
- Avoid horizontal overflow.
- Keep buttons and interactive elements accessible.
- Ensure photographs remain properly displayed.
- Adapt navigation for smaller screens.

# 11. Interaction & Animation

Use animações sutis e funcionais.

Interações:
- Button hover transitions.
- Image hover effects.
- Smooth modal transitions.
- Visual feedback during uploads.
- GSAP loading page with a two-second minimum display.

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
- Use atributos ARIA quando o elemento exigir.

# 13. Implementation Guidelines

Ao aplicar o Design System:

1. Centralize reusable colors, typography and spacing in CSS variables with the `--ds-` prefix.
2. Keep component styles consistent.
3. Use tokens existentes antes de valores fixos.
4. Prefer reusable components for repeated interface elements.
5. Keep gallery components focused on displaying and interacting with photographs.
6. Preserve the cream and navy visual identity.
7. Avoid introducing additional colors without a functional reason.

---

# 14. Design System Summary

| Category | Definition |
|---|---|
| Visual Style | Minimalist / Editorial |
| Primary Color | `#F8F0E3` |
| Secondary Color | `#030E27` |
| Error Color | `#C65B50` |
| Font Family | Gilroy, Arial fallback |
| Font Weights | 300 e 700 com arquivos locais; tokens 400 e 500 declarados |
| Button Radius | 6px |
| Input Radius | 6px |
| Header | Sticky, `--ds-secondary` background |
| Layout | Responsive |
| Gallery | Flexbox with wrapping, 100px × 140px cards |
| Main Priority | Photography |

**Princípio final:** mantenha a interface simples e as fotografias em foco.
