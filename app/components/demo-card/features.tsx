import { Trans } from "@lingui/macro";
import { Palette, Globe, Database, PenTool, Braces, Wind } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";

export function FeaturesGrid() {
  const features = [
    {
      icon: <Palette className="size-4" />,
      title: <Trans>Theming</Trans>,
      description: <Trans>Dark mode ready with custom provider and Tailwind.</Trans>,
    },
    {
      icon: <Globe className="size-4" />,
      title: <Trans>i18n</Trans>,
      description: <Trans>Fast translations powered by LinguiJS macros.</Trans>,
    },
    {
      icon: <Database className="size-4" />,
      title: <Trans>State</Trans>,
      description: <Trans>Simplified global state management with Zustand 5.</Trans>,
    },
    {
      icon: <PenTool className="size-4" />,
      title: <Trans>UI</Trans>,
      description: <Trans>Beautifully designed components by shadcn/ui.</Trans>,
    },
    {
      icon: <Braces className="size-4" />,
      title: <Trans>TypeScript</Trans>,
      description: <Trans>End-to-end type safety out of the box.</Trans>,
    },
    {
      icon: <Wind className="size-4" />,
      title: <Trans>Tailwind CSS</Trans>,
      description: <Trans>Rapid styling with the latest v4 engine.</Trans>,
    },
  ];

  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle><Trans>Features</Trans></CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-lg border p-3 text-sm transition-colors hover:bg-muted/50"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                {feature.icon}
              </div>
              <div className="flex flex-col text-left">
                <span className="font-medium">{feature.title}</span>
                <span className="text-xs text-muted-foreground">
                  {feature.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
