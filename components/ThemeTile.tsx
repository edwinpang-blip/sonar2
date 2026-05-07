import Link from "next/link";
import { type ThemeMeta } from "@/lib/themes";
import { cn } from "@/lib/utils";

interface ThemeTileProps {
  theme: ThemeMeta;
  count?: number;
}

export function ThemeTile({ theme, count }: ThemeTileProps) {
  const Icon = theme.icon;
  return (
    <Link
      href={`/discover?theme=${encodeURIComponent(theme.key)}`}
      className={cn(
        "group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-5 text-left transition-all",
        "hover:border-neutral-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20",
      )}
    >
      <div
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl ring-1 ring-inset",
          theme.accent.bg,
          theme.accent.text,
          theme.accent.ring,
        )}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold tracking-tight text-neutral-900">
            {theme.label}
          </h3>
          {typeof count === "number" ? (
            <span className="text-xs text-neutral-500">{count}</span>
          ) : null}
        </div>
        <p className="text-xs leading-relaxed text-neutral-500">{theme.blurb}</p>
      </div>
      <div className="mt-auto inline-flex items-center text-xs font-medium text-neutral-500 transition-colors group-hover:text-neutral-900">
        Browse →
      </div>
    </Link>
  );
}
