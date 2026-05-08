import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { themeAccent, themeLabel } from "@/lib/themes";
import { cn } from "@/lib/utils";
import type { Company } from "@/lib/types";
import { RecentUpdateBadge } from "./RecentUpdateBadge";

interface CompanyCardProps {
  company: Company;
  variant?: "stack" | "compact" | "featured";
  className?: string;
}

export function CompanyCard({ company, variant = "stack", className }: CompanyCardProps) {
  const primaryTheme = company.themes[0];
  const accent = themeAccent(primaryTheme);

  if (variant === "compact") {
    return (
      <Link
        href={`/company/${company.id}`}
        className={cn(
          "group flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 transition-all hover:border-neutral-300 hover:shadow-sm",
          className,
        )}
      >
        <div
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-semibold ring-1 ring-inset",
            accent.bg,
            accent.text,
            accent.ring,
          )}
        >
          {company.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-semibold text-neutral-900">
              {company.name}
            </span>
            <span className="text-[10px] uppercase tracking-wide text-neutral-400">
              {company.region}
            </span>
          </div>
          <p className="line-clamp-2 text-xs leading-snug text-neutral-500">
            {company.businessDescription}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link
        href={`/company/${company.id}`}
        className={cn(
          "group flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:border-neutral-300 hover:shadow-md",
          className,
        )}
      >
        {company.recentUpdate ? (
          <RecentUpdateBadge date={company.recentUpdate.date} />
        ) : null}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold tracking-tight text-neutral-900">
              {company.name}
            </h3>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset",
                accent.bg,
                accent.text,
                accent.ring,
              )}
            >
              {themeLabel(primaryTheme)}
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {company.region}
            </span>
          </p>
        </div>
        <p className="text-sm leading-relaxed text-neutral-700 line-clamp-3">
          {company.recentUpdate?.summary ?? company.businessDescription}
        </p>
        <div className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors group-hover:text-neutral-900">
          View profile <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
      </Link>
    );
  }

  // Default: full stack card. Renders as the body of a parent "stage" container
  // (no own border / shadow / rounded corners — parent provides those so card
  // and action bar fuse into one elevated surface).
  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden",
        className,
      )}
    >
      <div className={cn("h-1.5 w-full", accent.bg)} />
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              {company.themes.map((t) => {
                const a = themeAccent(t);
                return (
                  <span
                    key={t}
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ring-1 ring-inset",
                      a.bg,
                      a.text,
                      a.ring,
                    )}
                  >
                    {themeLabel(t)}
                  </span>
                );
              })}
              {company.recentUpdate ? (
                <RecentUpdateBadge date={company.recentUpdate.date} />
              ) : null}
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              {company.name}
              {company.alias ? (
                <span className="ml-2 text-sm font-normal text-neutral-400">
                  {company.alias}
                </span>
              ) : null}
            </h2>
            <p className="inline-flex items-center gap-1 text-xs text-neutral-500">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {company.country ? `${company.country} · ` : ""}
              {company.region}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-neutral-700">
          {company.businessDescription}
        </p>

        {company.keyCapabilities && company.keyCapabilities.length > 0 ? (
          <div className="space-y-1.5">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
              Key capabilities
            </div>
            <ul className="space-y-1 text-sm text-neutral-700">
              {company.keyCapabilities.slice(0, 3).map((cap) => (
                <li key={cap} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {company.whyThisMayMatter ? (
          <div className="rounded-xl bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
            <span className="font-semibold text-neutral-800">Why it matters · </span>
            {company.whyThisMayMatter}
          </div>
        ) : null}

        {company.recentUpdate ? (
          <div className="text-xs leading-relaxed text-neutral-500">
            <span className="font-semibold text-neutral-700">Recent update · </span>
            {company.recentUpdate.summary}
          </div>
        ) : null}
      </div>
    </article>
  );
}
