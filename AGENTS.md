# My Pets — AI Agent Instructions

## 1. Project Overview

**My Pets** is a personal photo gallery for storing, organizing and viewing dog photos.

The application uses Firebase as its backend infrastructure and Vue 3 as its frontend framework.

The main goal is to provide a simple, organized and responsive gallery experience.

### Core principles

- Keep the application simple and intuitive.
- Prioritize image presentation and organization.
- Ensure responsive behavior across devices.
- Keep the code maintainable and reusable.
- Preserve existing functionality when implementing changes.

## 2. Tech Stack

### Frontend
- Vue.js 3.5+
- JavaScript (ES Modules)
- Vite 8

### Backend / Services
- Firebase 12
- VueFire 3
- Firebase Data Connect

### Project configuration
- Package manager: npm
- Module system: ES Modules
- Development server: Vite

Do not introduce additional frameworks or dependencies without a clear reason.

## 3. Project Architecture

Follow the existing project structure.

Use the following organizational principles:

- `components/`: reusable UI components.
- `views/`: application pages.
- `composables/`: reusable Vue composition logic.
- `services/`: Firebase configuration and service operations.
- `assets/`: static images, icons and styles.
- `utils/`: shared utility functions.
- `router/`: route configuration, if applicable.

Do not create folders or files unnecessarily.

If the existing architecture differs from this proposal, prioritize the established project structure.

## 4. Vue Guidelines

- Use Vue 3 Composition API.
- Prefer `<script setup>` for Single File Components.
- Use reactive state appropriately with `ref` and `reactive`.
- Use `computed` for derived values.
- Use lifecycle hooks only when necessary.
- Extract reusable logic into composables.
- Keep components focused on a single responsibility.
- Avoid unnecessary watchers.
- Avoid duplicating business logic.

## 5. Coding Standards

- Use JavaScript ES Modules.
- Use single quotes.
- Always use semicolons.
- Use descriptive variable and function names.
- Prefer clear and straightforward implementations.
- Avoid unnecessary abstractions.
- Keep functions small and focused.
- Reuse existing utilities and components.
- Remove unused imports and variables.
- Preserve existing naming conventions.

### Comments

- Every new file must start with a short comment explaining why it was created and what it should do.
- Every function and method must have a comment explaining its purpose and how it works.
- Write comments in Brazilian Portuguese (pt-BR), with no more than 3 lines each.
- Keep comments simple and direct; avoid overly technical language.

## 6. Styling Guidelines

- Follow the existing design system.
- Prefer reusable CSS classes.
- Avoid inline styles.
- Keep styles organized and scoped when appropriate.
- Use CSS variables for reusable design values.
- Ensure responsive layouts.
- Avoid unnecessary global selectors.
- Prioritize visual consistency across components.

## 7. Firebase Guidelines

Firebase is responsible for backend services and persistent application data.

### General rules

- Reuse the existing Firebase configuration.
- Use VueFire when appropriate for Vue-Firebase integration.
- Keep Firebase operations organized in the services layer.
- Avoid duplicating Firebase initialization.
- Handle asynchronous operations properly.
- Provide loading, success and error states.
- Never expose private credentials or service account keys.

### Image management

The application is a photo gallery, so image handling must be considered carefully.

- Preserve image quality whenever possible.
- Avoid unnecessary image downloads.
- Use appropriate image dimensions and responsive rendering.
- Handle missing or unavailable images.
- Provide loading and error states for image rendering.
- Keep image metadata organized and consistent.

### Security

- Never place Firebase Admin credentials in frontend code.
- Never assume frontend validation is sufficient for security.
- Respect Firebase Authentication and Security Rules when implemented.
- Do not weaken security rules to make a feature work.

Do not assume that Firebase Storage, Authentication or other Firebase products are configured unless confirmed by the project.

## 8. Components & Gallery Guidelines

- Create reusable components for repeated gallery elements.
- Keep image presentation separate from data management.
- Avoid placing all gallery logic inside a single component.
- Preserve consistent image proportions where appropriate.
- Support responsive image grids.
- Keep image interactions intuitive.
- Avoid unnecessary animations and visual effects.

## 9. Commands & Workflows

Available commands:

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |

Only use commands that exist in `package.json`.

Do not assume linting or testing scripts are available.

## 10. AI Agent Rules

Before implementing any change:

1. Inspect the existing project structure.
2. Read relevant components and services.
3. Understand the current implementation.
4. Identify existing patterns and conventions.
5. Plan the necessary changes.

During implementation:

- Do not modify unrelated files.
- Do not remove existing functionality without authorization.
- Do not introduce dependencies without justification.
- Do not invent Firebase collections, fields or document structures.
- Do not change existing Firebase configuration unnecessarily.
- Do not duplicate existing components or services.
- Do not replace working implementations without a clear reason.
- Ask for clarification when requirements or data structures are ambiguous.

After implementation:

1. Review the modified files.
2. Check for unused code and imports.
3. Run `npm run build` when appropriate.
4. Report the changes made.
5. Mention any remaining issues or limitations.

## 11. General Principles

- Functionality comes before unnecessary complexity.
- Maintainability comes before premature optimization.
- Reuse existing project patterns.
- Keep the user interface consistent.
- Prefer minimal and well-justified changes.
- Do not assume requirements that have not been defined.
- Never commit without asking for permission from the user.

**The objective is to evolve My Pets without compromising its existing architecture, functionality or simplicity.**