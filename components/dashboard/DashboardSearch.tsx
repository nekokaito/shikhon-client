import type { ComponentProps } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

type DashboardSearchProps = Pick<
  ComponentProps<"input">,
  "aria-label" | "placeholder" | "value" | "onChange"
>;

export default function DashboardSearch(props: DashboardSearchProps) {
  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        {...props}
        className="h-11 border-border bg-card py-2 pr-4 pl-11"
      />
    </div>
  );
}
