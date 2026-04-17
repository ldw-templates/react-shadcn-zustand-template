# React Router v7 CSR Template

A highly performant, pure Client-Side Rendered (CSR) Single Page Application template. Built to provide a modern, robust foundation that is inherently compatible with environments like Electron where Node.js SSR is unavailable or undesirable.

## Tech Stack
- **Router**: React Router v7 (Framework SPA Mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: Zustand 5
- **Internationalization**: LinguiJS

## Key Architectural Decisions
1. **Pure CSR (SPA)**: Server-side rendering (`ssr: false`) is explicitly disabled in `react-router.config.ts`.
2. **Simplified Zustand**: Utilizes a singleton store via `create()` from Zustand, eliminating the need for complex React Context providers typical of SSR applications.
3. **Macro-based i18n**: Uses `@lingui/macro` for translations. Strings are extracted during build time, resulting in minimal runtime overhead.
4. **Vite Powered**: Leverages the blazing fast Vite bundler under the hood via React Router's new framework integration.

## Getting Started

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Start the Development Server
```bash
pnpm run dev
```

### 3. Build for Production
Outputs a static bundle to `build/client/`.
```bash
pnpm run build
```

## Managing Translations (LinguiJS)
When you add new `<Trans>` components or `t` macros in your code, you must extract and compile them:

```bash
# Extract new keys from source code into .po files
pnpm run lingui:extract

# (Optional) Manually translate strings in app/locales/zh/messages.po

# Compile .po files for production use
pnpm run lingui:compile
```
