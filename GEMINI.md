
# GEMINI.md

## Project Overview

This is a Next.js project bootstrapped with `create-next-app`. It appears to be a starter template for a SaaS (Software as a Service) application.

The project is built with:

*   **Framework:** [Next.js](https://nextjs.org/) (a React framework)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [Radix UI](https://www.radix-ui.com/) and custom components.
*   **Linting:** [ESLint](https://eslint.org/)

The application features a landing page with the following sections:

*   Header with navigation and theme toggle
*   Hero section with a call-to-action
*   Problems & Solutions section
*   Pricing section with different plans
*   FAQ section
*   Footer

## Building and Running

To get the development server running:

```bash
npm run dev
```

This will start the development server on [http://localhost:3000](http://localhost:3000).

Other available scripts:

*   `npm run build`: Builds the application for production.
*   `npm run start`: Starts a production server.
*   `npm run lint`: Lints the codebase using ESLint.

## Development Conventions

*   **Path Aliases:** The project uses the `@/*` alias for paths relative to the `src` directory (e.g., `@/components/header`). This is configured in `tsconfig.json`.
*   **Styling:** Styling is done with Tailwind CSS. Utility classes are used directly in the components.
*   **Components:** The project is structured with reusable components located in the `src/components` directory. UI components are further organized in `src/components/ui`.
*   **Theme:** The application uses a dark/light theme, managed by `next-themes`. The theme can be toggled using the button in the header.
