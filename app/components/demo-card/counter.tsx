import { Trans } from "@lingui/macro";
import { Minus, Plus } from "lucide-react";
import { useStore } from "../../store";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

export function CounterDemo() {
  const { count, increment, decrement } = useStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle><Trans>Zustand Counter</Trans></CardTitle>
        <CardDescription><Trans>Pure CSR global state management</Trans></CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-6">
            <Button onClick={decrement} variant="outline" size="icon">
              <Minus />
            </Button>
            <span className="w-16 text-center text-5xl font-bold tabular-nums">
              {count}
            </span>
            <Button onClick={increment} size="icon">
              <Plus />
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            <Trans>This counter demonstrates Zustand state management with proper CSR architecture and global store isolation.</Trans>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
