import { Trans } from "@lingui/macro";
import { ThemeToggle } from "../theme-toggle";
import { LangToggle } from "../lang-toggle";

export function DemoHeader() {
  return (
    <div className="space-y-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        React Router + shadcn/ui
      </h1>
      <p className="text-lg text-muted-foreground sm:text-xl">
        <Trans>The perfect foundation for your next CSR project.</Trans>
      </p>
      <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
        <Trans>A modern, production-ready SPA template featuring React Router v7, Tailwind v4, LinguiJS, and Zustand.</Trans>
      </p>

      <div className="flex items-center justify-center gap-2 pt-2">
        <ThemeToggle />
        <LangToggle />
      </div>
    </div>
  );
}
