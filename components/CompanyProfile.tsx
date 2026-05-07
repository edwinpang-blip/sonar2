"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, User } from "lucide-react";
import { useSonarStore, useHydrated } from "@/lib/store";
import { themeAccent, themeLabel } from "@/lib/themes";
import { cn } from "@/lib/utils";
import type { Company } from "@/lib/types";
import { RecentUpdateBadge } from "./RecentUpdateBadge";
import { toast } from "./ui/toaster";

interface CompanyProfileProps {
  company: Company;
}

export function CompanyProfile({ company }: CompanyProfileProps) {
  const hydrated = useHydrated();
  const isSaved = useSonarStore((s) =>
    hydrated ? s.saved.includes(company.id) : false,
  );
  const isRequested = useSonarStore((s) =>
    hydrated ? s.requested.includes(company.id) : false,
  );
  const toggleSave = useSonarStore((s) => s.toggleSave);
  const toggleIntro = useSonarStore((s) => s.toggleIntro);

  const handleSave = () => {
    toggleSave(company.id);
    toast(isSaved ? `Removed ${company.name}` : `Saved ${company.name}`, {
      variant: "success",
    });
  };
  const handleIntro = () => {
    toggleIntro(company.id);
    toast(
      isRequested
        ? `Cancelled intro · ${company.name}`
        : `Intro requested · ${company.name}`,
      { variant: "success" },
    );
  };

  return (
    <div className="space-y-6">
      <Link
        href="/discover"
        className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-neutral-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Discover
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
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
          {company.portfolioStatus ? (
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-neutral-600 ring-1 ring-inset ring-neutral-200">
              {company.portfolioStatus}
            </span>
          ) : null}
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            {company.name}
            {company.alias ? (
              <span className="ml-2 text-base font-normal text-neutral-400">
                {company.alias}
              </span>
            ) : null}
          </h1>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-neutral-500">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {company.country ? `${company.country} · ` : ""}
            {company.region}
          </p>
        </div>

        <p className="max-w-2xl text-base leading-relaxed text-neutral-700">
          {company.businessDescription}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={!hydrated}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50",
              isSaved
                ? "bg-rose-100 text-rose-700 ring-1 ring-inset ring-rose-200 hover:bg-rose-150"
                : "border border-neutral-200 bg-white text-neutral-800 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200",
            )}
            aria-pressed={isSaved}
          >
            <span aria-hidden="true">❤️</span>
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>
          <button
            type="button"
            onClick={handleIntro}
            disabled={!hydrated}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-medium transition-colors disabled:opacity-50",
              isRequested
                ? "bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-200"
                : "bg-neutral-900 text-white hover:bg-neutral-800",
            )}
            aria-pressed={isRequested}
          >
            <span aria-hidden="true">🔥</span>
            <span>{isRequested ? "Intro Requested" : "Request Intro"}</span>
          </button>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {company.whyThisMayMatter ? (
            <Section title="Why this may matter">
              <p className="text-sm leading-relaxed text-neutral-700">
                {company.whyThisMayMatter}
              </p>
            </Section>
          ) : null}

          {company.businessModel ? (
            <Section title="Business model">
              <p className="text-sm leading-relaxed text-neutral-700">
                {company.businessModel}
              </p>
            </Section>
          ) : null}

          {company.targetMarket ? (
            <Section title="Target market">
              <p className="text-sm leading-relaxed text-neutral-700">
                {company.targetMarket}
              </p>
            </Section>
          ) : null}

          {company.coreProducts && company.coreProducts.length > 0 ? (
            <Section title="Core products">
              <ul className="space-y-1.5 text-sm text-neutral-700">
                {company.coreProducts.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          {company.keyCapabilities && company.keyCapabilities.length > 0 ? (
            <Section title="Key capabilities">
              <ul className="space-y-1.5 text-sm text-neutral-700">
                {company.keyCapabilities.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}
        </div>

        <aside className="space-y-4">
          {company.recentUpdate ? (
            <Section title="Recent update">
              <div className="space-y-1">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-700">
                  {company.recentUpdate.date}
                </div>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {company.recentUpdate.summary}
                </p>
              </div>
            </Section>
          ) : null}

          {company.founder ? (
            <Section title="Founder">
              <p className="inline-flex items-center gap-2 text-sm text-neutral-700">
                <User className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
                {company.founder}
              </p>
            </Section>
          ) : null}

          {company.tags && company.tags.length > 0 ? (
            <Section title="Tags">
              <div className="flex flex-wrap gap-1.5">
                {company.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600 ring-1 ring-inset ring-neutral-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2 rounded-2xl border border-neutral-200 bg-white p-5">
      <h2 className="text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
