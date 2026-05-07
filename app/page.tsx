import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { THEMES } from "@/lib/themes";
import { companies as ALL_COMPANIES } from "@/lib/data/companies";
import { ThemeTile } from "@/components/ThemeTile";
import { CompanyCard } from "@/components/CompanyCard";

export default function HomePage() {
  const themeCounts = THEMES.map((t) => ({
    ...t,
    count: ALL_COMPANIES.filter((c) => c.themes.includes(t.key)).length,
  })).filter((t) => t.count > 0);

  const featured = ALL_COMPANIES.filter((c) => c.recentUpdate).slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <section className="sonar-rays relative -mx-4 mt-2 overflow-hidden rounded-3xl border border-neutral-200 bg-white px-4 py-12 sm:-mx-6 sm:px-12 sm:py-16">
        <div className="max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-1 rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Internal · Phase 1 prototype
          </span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            Find the right portfolio company,
            <br className="hidden sm:block" /> in under a minute.
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-neutral-600">
            Pick a theme. Browse a curated deck. Save the ones worth a closer
            look and request an intro when you&apos;re ready. Sonar is a
            discovery tool for internal teams looking to put the portfolio to
            work.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/discover"
              className="inline-flex items-center gap-1.5 rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-neutral-800"
            >
              Start browsing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/pipeline"
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
            >
              View pipeline
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-12 space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Browse by theme
            </h2>
            <p className="text-sm text-neutral-500">
              Start from a business need and explore companies that fit.
            </p>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 hover:text-neutral-900"
          >
            See all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {themeCounts.map((t) => (
            <ThemeTile key={t.key} theme={t} count={t.count} />
          ))}
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="mt-12 mb-12 space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
                Featured this week
              </h2>
              <p className="text-sm text-neutral-500">
                Companies with fresh updates worth a quick scan.
              </p>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {featured.map((c) => (
              <CompanyCard key={c.id} company={c} variant="featured" />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
