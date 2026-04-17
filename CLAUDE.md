# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Note for Claude**: This project is a pure Client-Side Rendered (CSR) starter template built for environments where Node.js SSR is unavailable or undesirable (e.g., wrapped in Electron).

## About

A React Router v7 template pre-configured with Vite, shadcn/ui, Tailwind CSS v4, LinguiJS (i18n), Zustand (state management), and a custom ThemeProvider (dark mode). Designed for rapid SPA scaffolding.

**Tech stack**: React Router 7 (Framework SPA Mode) · React 19 · TypeScript 5.9 · Tailwind CSS 4 · shadcn/ui (Base UI) · Zustand 5 · LinguiJS

## Commands

- `pnpm dev` - Start dev server (port 5173)
- `pnpm build` - Production build
- `pnpm lingui:extract` - Extract translation strings into PO files
- `pnpm lingui:compile` - Compile PO files into TS output
- `pnpm dlx shadcn@latest add [component]` - Add shadcn/ui component

## Architecture

### Pure CSR Mindset
- `ssr: false` is explicitly set in `react-router.config.ts`.
- DO NOT add server loaders or `action` functions intended for SSR.
- Stick to `clientLoader` and `clientAction` when interacting with external APIs or IPC bridges.

### Internationalization (LinguiJS)
- **Macro First**: Always use `<Trans>Text</Trans>` in JSX and `t` macro in regular functions to allow for seamless build-time extraction.
- **Provider**: Handled via `I18nProvider` in `app/root.tsx`.
- **Dynamic Loading**: Catalogs are dynamically loaded at runtime using `dynamicActivate()` in `app/lib/i18n.ts`.
- **Catalogs**: `app/locales/{locale}/messages.po`

### State Management (Zustand 5)
- Since this is a pure CSR app, avoid the `createStore` factory wrapper commonly found in Next.js SSR apps.
- Use a simplified, singleton approach (`import { create } from 'zustand'`) in `app/store/index.ts`.

### Theme System
- A custom, pure CSR Context provider is implemented in `app/components/theme-provider.tsx`.
- Modifies the `.dark` class on `document.documentElement` and persists selection to `localStorage`.

### shadcn/ui
- Style: `base-nova` · Base color: `neutral` · CSS variables enabled
- Components: `app/components/ui/`
- Base UI primitives via `@base-ui/react` package
- Utilities: `cn()` from `app/lib/utils.ts`

### Path Aliases
- `~/*` → `./app/*` (tsconfig.json)
