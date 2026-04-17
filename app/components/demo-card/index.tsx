import { DemoHeader } from "./header";
import { FeaturesGrid } from "./features";
import { CounterDemo } from "./counter";
import { CreatorInfo } from "./creator";

export function DemoCard() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl space-y-10">
        <DemoHeader />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FeaturesGrid />
          <CounterDemo />
          <CreatorInfo />
        </div>
      </div>
    </div>
  );
}
