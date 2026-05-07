import { Sparkles } from "lucide-react";

interface RecentUpdateBadgeProps {
  date: string;
}

export function RecentUpdateBadge({ date }: RecentUpdateBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-800 ring-1 ring-inset ring-amber-200">
      <Sparkles className="h-3 w-3" aria-hidden="true" />
      <span>Recent · {date}</span>
    </span>
  );
}
