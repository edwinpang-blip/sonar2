import { cn } from "@/lib/utils";

interface MatchCountProps {
  count: number;
  total: number;
  className?: string;
}

export function MatchCount({ count, total, className }: MatchCountProps) {
  const filtered = count !== total;
  const noun = count === 1 ? "company" : filtered ? "matches" : "companies";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-xs font-medium text-neutral-500",
        className,
      )}
      aria-live="polite"
    >
      <span className="tabular-nums text-neutral-900">{count}</span>
      <span>{noun}</span>
      {filtered ? (
        <span className="text-neutral-400">· of {total}</span>
      ) : null}
    </div>
  );
}
