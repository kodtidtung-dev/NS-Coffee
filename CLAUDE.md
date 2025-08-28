# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `npm run dev` - Starts Next.js development server on http://localhost:3000
- **Build**: `npm run build` - Creates production build
- **Production server**: `npm start` - Starts production server (after build)
- **Lint**: `npm run lint` - Runs ESLint with Next.js configuration

## Architecture Overview

This is a Next.js 15 application using the App Router architecture with TypeScript and Tailwind CSS 4.

### Tech Stack
- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript 5+ with strict mode
- **Styling**: Tailwind CSS 4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono from next/font/google
- **UI Components**: Lucide React icons
- **Linting**: ESLint with Next.js and TypeScript configurations

### Project Structure
- `src/app/` - App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration and metadata
  - `page.tsx` - Main landing page component
  - `globals.css` - Global styles with Tailwind imports and CSS custom properties
- TypeScript path alias `@/*` maps to `./src/*`

### Key Features
- **Single-page coffee shop landing site** with Thai language content
- **Dark/Light mode** implementation using localStorage persistence and CSS classes
- **Responsive design** with mobile-first approach
- **Component architecture** with inline components and reusable patterns
- **Form handling** with demo submission (placeholder for production API integration)

### Styling Approach
- Uses Tailwind CSS 4 with custom theme variables in `globals.css`
- CSS custom properties for colors with dark mode support via media queries
- Dark mode toggled via `dark` class on root container
- Responsive breakpoints: mobile-first with `md:` and `lg:` prefixes

### Component Patterns
- Inline functional components for reusable UI elements (NavLink, SectionHeader)
- React hooks for state management (useState, useEffect)
- Event handlers for mobile menu and theme toggling
- Tailwind classes for styling with dark mode variants