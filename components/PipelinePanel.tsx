"use client";

import { Bookmark, Flame, Inbox, X } from "lucide-react";
import Link from "next/link";
import { useSonarStore, useHydrated } from "@/lib/store";
import { companies as ALL_COMPANIES } from "@/lib/data/companies";
import { EmptyState } from "./EmptyState";
import { ResetDemoButton } from "./ResetDemoButton";
import { themeAccent } from "@/lib/themes";
import { cn } from "@/lib/utils";
import { toast } from "./ui/toaster";

export function PipelinePanel() {
  const hydrated = useHydrated();
  const savedIds = useSonarStore((s) => s.saved);
  const requestedIds = useSonarStore((s) => s.requested);
  const unsave = useSonarStore((s) => s.unsave);
  const cancelIntro = useSonarStore((s) => s.cancelIntro);

  if (!hydrated) {
    return <PipelineSkeleton />;
  }

  const savedCompanies = savedIds
    .map((id) => ALL_COMPANIES.find((c) => c.id === id))
    .filter(Boolean) as typeof ALL_COMPANIES;
  const requestedCompanies = requestedIds
    .map((id) => ALL_COMPANIES.find((c) => c.id === id))
    .filter(Boolean) as typeof ALL_COMPANIES;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Your pipeline
          </h1>
          <p className="max-w-2xl text-sm text-neutral-500">
            Two outcomes from Discover live here. <strong className="font-semibold text-neutral-700">Bookmarked</strong>{" "}
            companies are private to you — a personal shortlist to revisit.{" "}
            <strong className="font-semibold text-neutral-700">Intro requests</strong> are
            handed to the portfolio team to set up outreach.
          </p>
        </div>
        <ResetDemoButton />
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Column
          title="Bookmarked"
          subtitle="Private shortlist · just for you"
          icon={<Bookmark className="h-3.5 w-3.5" aria-hidden="true" />}
          count={savedCompanies.length}
          accent="rose"
          empty={
            <EmptyState
              icon={<Bookmark className="h-5 w-5" aria-hidden="true" />}
              title="Nothing bookmarked yet"
              description="Hit ❤️ Save on the Discover page and it'll appear here."
              action={
                <Link
                  href="/discover"
                  className="inline-flex items-center rounded-md bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
                >
                  Browse companies
                </Link>
              }
            />
          }
        >
          {savedCompanies.map((c) => (
            <PipelineRow
              key={c.id}
              company={c}
              status={null}
              actionLabel="Remove"
              onAction={() => {
                unsave(c.id);
                toast(`Removed ${c.name} from bookmarks`);
              }}
            />
          ))}
        </Column>

        <Column
          title="Intro requested"
          subtitle="Routed to portfolio team for outreach"
          icon={<Flame className="h-3.5 w-3.5" aria-hidden="true" />}
          count={requestedCompanies.length}
          accent="amber"
          empty={
            <EmptyState
              icon={<Inbox className="h-5 w-5" aria-hidden="true" />}
              title="No intros requested yet"
              description="Hit 🔥 Request Intro on a card to send it to the portfolio team."
            />
          }
        >
          {requestedCompanies.map((c) => (
            <PipelineRow
              key={c.id}
              company={c}
              status={{
                label: "Routing to portfolio team",
                tone: "amber",
              }}
              actionLabel="Cancel"
              onAction={() => {
                cancelIntro(c.id);
                toast(`Cancelled intro · ${c.name}`);
              }}
            />
          ))}
        </Column>
      </div>
    </div>
  );
}

interface ColumnProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  count: number;
  accent: "rose" | "amber";
  empty: React.ReactNode;
  children: React.ReactNode;
}

function Column({ title, subtitle, icon, count, accent, empty, children }: ColumnProps) {
  const hasItems = count > 0;
  const accentClass =
    accent === "rose"
      ? "bg-rose-50 text-rose-700 ring-rose-200"
      : "bg-amber-50 text-amber-800 ring-amber-200";
  return (
    <section className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <h2 className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900">
            <span
              className={cn(
                "grid h-6 w-6 place-items-center rounded-md ring-1 ring-inset",
                accentClass,
              )}
            >
              {icon}
            </span>
            {title}
          </h2>
          {subtitle ? (
            <p className="pl-8 text-xs text-neutral-500">{subtitle}</p>
          ) : null}
        </div>
        <span className="mt-1 text-xs tabular-nums text-neutral-500">{count}</span>
      </div>
      {hasItems ? <div className="space-y-2">{children}</div> : empty}
    </section>
  );
}

interface RowProps {
  company: (typeof ALL_COMPANIES)[number];
  actionLabel: string;
  onAction: () => void;
  status: { label: string; tone: "amber" | "rose" } | null;
}

function PipelineRow({ company, actionLabel, onAction, status }: RowProps) {
  const accent = themeAccent(company.themes[0]);
  return (
    <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 transition-all hover:border-neutral-300 hover:shadow-sm">
      <Link
        href={`/company/${company.id}`}
        className="flex flex-1 items-start gap-3 min-w-0"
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
          {status ? (
            <div className="mt-1.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset",
                  status.tone === "amber"
                    ? "bg-amber-50 text-amber-800 ring-amber-200"
                    : "bg-rose-50 text-rose-700 ring-rose-200",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-1.5 w-1.5 animate-pulse rounded-full",
                    status.tone === "amber" ? "bg-amber-500" : "bg-rose-500",
                  )}
                  aria-hidden="true"
                />
                {status.label}
              </span>
            </div>
          ) : null}
        </div>
      </Link>
      <button
        type="button"
        onClick={onAction}
        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
      >
        <X className="h-3 w-3" aria-hidden="true" />
        {actionLabel}
      </button>
    </div>
  );
}

function PipelineSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-40 animate-pulse rounded-md bg-neutral-200/60" />
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="h-40 animate-pulse rounded-2xl border border-dashed border-neutral-200"
          />
        ))}
      </div>
    </div>
  );
}
