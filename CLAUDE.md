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

## shadcn/ui Priority Guidelines

**ALWAYS prioritize shadcn/ui components when building interfaces:**

1. **Before creating any UI component:**
   - Check existing components in `src/components/ui/`
   - Consult https://ui.shadcn.com for available components and patterns
   - Install missing components automatically: `npx shadcn@latest add <component>`

2. **Component Installation Workflow:**
   ```bash
   # Check what's already installed
   ls src/components/ui/
   
   # Install new components as needed
   npx shadcn@latest add dialog form input textarea select
   ```

3. **Design System Standards:**
   - **Style**: New York variant (from components.json)
   - **Theme**: Stone base color with CSS variables
   - **Icons**: Lucide React only
   - **Patterns**: Follow shadcn/ui documentation examples and blocks

4. **Never create custom UI components** without first checking if shadcn/ui has an equivalent
5. **Always use shadcn/ui blocks and patterns** from the official documentation when available