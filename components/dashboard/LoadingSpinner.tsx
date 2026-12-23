import { Loader2 } from "lucide-react";

export default function LoadingSpinner({
  heightClass = "min-h-28",
}: {
  heightClass?: string;
}) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`grid place-items-center ${heightClass}`}
    >
      <Loader2
        aria-hidden="true"
        className="size-8 animate-spin text-primary"
      />
    </div>
  );
}
