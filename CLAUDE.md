# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.5.2 starter SaaS application built with:
- **React 19.1.0** with TypeScript 5
- **Tailwind CSS 4** for styling  
- **shadcn/ui** components (New York style with stone base color)
- **Radix UI** primitives for accessible components
- **Lucide React** for icons

## Common Commands

### Development
```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture & Structure

### Component System
- **UI Components**: Located in `src/components/ui/` - shadcn/ui components (button, card, input, label)
- **Path Aliases**: Configured for clean imports
  - `@/components` → `src/components`
  - `@/lib` → `src/lib` 
  - `@/lib/utils` → `src/lib/utils`
  - `@/components/ui` → `src/components/ui`
  - `@/hooks` → `src/hooks`

### Styling Architecture
- Uses **Tailwind CSS 4** with CSS variables for theming
- **Utility function**: `cn()` in `src/lib/utils.ts` combines clsx and tailwind-merge for conditional classes
- Stone base color theme with CSS variables enabled

### Next.js Configuration
- **Image optimization** configured with SVG support and security CSP
- **App Router** structure in `src/app/`
- **Font optimization** using Geist Sans and Geist Mono fonts

### Key Files
- `src/lib/utils.ts` - Utility functions (cn class merger)
- `components.json` - shadcn/ui configuration
- `src/app/layout.tsx` - Root layout with font loading
- `next.config.ts` - Next.js configuration with image settings