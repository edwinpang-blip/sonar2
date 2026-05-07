"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useSonarStore } from "@/lib/store";

export function PipelineCountChip() {
  const hasHydrated = useSonarStore((s) => s.hasHydrated);
  const savedCount = useSonarStore((s) => s.saved.length);
  const requestedCount = useSonarStore((s) => s.requested.length);

  // Hydration guard: render a stable, neutral placeholder until rehydration so
  // the SSR HTML matches the client's first paint.
  if (!hasHydrated) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-7 min-w-[3.5rem] items-center rounded-full bg-neutral-100 px-2.5 text-xs text-transparent"
      >
        placeholder
      </span>
    );
  }

  if (savedCount === 0 && requestedCount === 0) {
    return null;
  }

  const parts: string[] = [];
  if (savedCount > 0) parts.push(`${savedCount} bookmarked`);
  if (requestedCount > 0)
    parts.push(`${requestedCount} ${requestedCount === 1 ? "intro" : "intros"} pending`);

  return (
    <Link
      href="/pipeline"
      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 transition-colors hover:bg-emerald-100"
    >
      <Bookmark className="h-3 w-3" aria-hidden="true" />
      <span>{parts.join(" · ")}</span>
    </Link>
  );
}
