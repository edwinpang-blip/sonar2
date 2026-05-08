"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, RotateCcw } from "lucide-react";
import { useSonarStore, useHydrated } from "@/lib/store";
import { companies as ALL_COMPANIES } from "@/lib/data/companies";
import type { Company } from "@/lib/types";
import { CompanyCard } from "./CompanyCard";
import { CardActionBar } from "./CardActionBar";
import { EmptyState } from "./EmptyState";
import { MatchCount } from "./MatchCount";
import { Button } from "./ui/button";
import { toast } from "./ui/toaster";

function applyFilters(
  list: Company[],
  filters: { theme: string; region: string; search: string },
): Company[] {
  const q = filters.search.trim().toLowerCase();
  return list.filter((c) => {
    if (
      filters.theme !== "All" &&
      !c.themes.includes(filters.theme as Company["themes"][number])
    ) {
      return false;
    }
    if (filters.region !== "All" && c.region !== filters.region) return false;
    if (q) {
      const hay = [
        c.name,
        c.alias ?? "",
        c.businessDescription,
        c.founder ?? "",
        ...(c.keyCapabilities ?? []),
        ...(c.coreProducts ?? []),
        ...(c.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function CompanyCardStack() {
  const hydrated = useHydrated();
  const filters = useSonarStore((s) => s.filters);
  const saved = useSonarStore((s) => s.saved);
  const requested = useSonarStore((s) => s.requested);
  const save = useSonarStore((s) => s.save);
  const requestIntro = useSonarStore((s) => s.requestIntro);

  const [index, setIndex] = useState(0);
  const [outcome, setOutcome] = useState<
    | { kind: "save" | "request"; name: string }
    | null
  >(null);

  const filtered = useMemo(
    () =>
      hydrated
        ? applyFilters(ALL_COMPANIES, filters)
        : applyFilters(ALL_COMPANIES, { theme: "All", region: "All", search: "" }),
    [hydrated, filters],
  );

  const filterKey = `${filters.theme}|${filters.region}|${filters.search}`;
  const lastKey = useRef(filterKey);
  useEffect(() => {
    if (lastKey.current !== filterKey) {
      lastKey.current = filterKey;
      setIndex(0);
    }
  }, [filterKey]);

  const current = filtered[index];
  const upcoming = filtered.slice(index + 1, index + 4);

  const advance = () => setIndex((i) => Math.min(i + 1, filtered.length));
  const restart = () => setIndex(0);

  const flashOutcome = (kind: "save" | "request", name: string) => {
    setOutcome({ kind, name });
    setTimeout(() => setOutcome(null), 1400);
  };

  const handlePass = () => advance();

  const handleSave = () => {
    if (!current) return;
    if (!saved.includes(current.id)) {
      save(current.id);
      flashOutcome("save", current.name);
      toast(`Saved · ${current.name}`, {
        description: "Bookmarked to your shortlist.",
        variant: "success",
      });
    }
    advance();
  };

  const handleRequestIntro = () => {
    if (!current) return;
    if (!requested.includes(current.id)) {
      requestIntro(current.id);
      flashOutcome("request", current.name);
      toast(`Intro requested · ${current.name}`, {
        description: "Routing to the portfolio team for outreach.",
        variant: "success",
      });
    }
    advance();
  };

  const jumpTo = (id: string) => {
    const newIndex = filtered.findIndex((x) => x.id === id);
    if (newIndex >= 0) setIndex(newIndex);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <MatchCount count={filtered.length} total={ALL_COMPANIES.length} />
        {filtered.length > 0 && index < filtered.length ? (
          <span className="text-xs text-neutral-500">
            Card{" "}
            <span className="tabular-nums text-neutral-900">{index + 1}</span> of{" "}
            <span className="tabular-nums">{filtered.length}</span>
          </span>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Compass className="h-5 w-5" aria-hidden="true" />}
          title="No companies match your filters"
          description="Try a different theme or region, or clear the search."
        />
      ) : index >= filtered.length ? (
        <EmptyState
          icon={<RotateCcw className="h-5 w-5" aria-hidden="true" />}
          title="That's the end of the deck"
          description="You've reviewed every company in this filter."
          action={
            <Button variant="outline" onClick={restart}>
              Start over
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {/* The "stage" — card + action bar fused into one elevated surface.
              A subtle dark vignette sits behind so the white surface reads
              brighter than its surroundings, framed by a clear border. */}
          <div className="relative isolate">
            {/* Vignette backdrop — soft darker halo around the stage so white pops. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10"
              style={{
                background:
                  "radial-gradient(55% 50% at 50% 45%, rgba(15, 23, 42, 0.07), rgba(15, 23, 42, 0) 72%)",
              }}
            />

            {/* The stage itself: clear border, two-layer shadow for floating feel. */}
            <div
              className="overflow-hidden rounded-2xl border border-neutral-300 bg-white"
              style={{
                boxShadow:
                  "0 1px 2px rgba(15, 23, 42, 0.05), 0 28px 56px -16px rgba(15, 23, 42, 0.18)",
              }}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current!.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                >
                  <CompanyCard company={current!} />
                </motion.div>
              </AnimatePresence>

              {/* Pedestal: subtly different surface tone + hairline divider so the
                  action bar reads as the "footer" of the card, not a separate row. */}
              <div className="border-t border-neutral-200/80 bg-neutral-50/70 px-4 py-3">
                <div className="mb-2 text-[10px] font-medium uppercase tracking-wide text-neutral-400">
                  Your move
                </div>
                <CardActionBar
                  companyId={current!.id}
                  onPass={handlePass}
                  onSave={handleSave}
                  onRequestIntro={handleRequestIntro}
                  isSaved={saved.includes(current!.id)}
                  isRequested={requested.includes(current!.id)}
                  disabled={!hydrated}
                />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {outcome ? (
              <motion.div
                key={`${outcome.kind}-${outcome.name}`}
                initial={{ opacity: 0, y: -4, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -4, height: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="overflow-hidden"
              >
                {outcome.kind === "save" ? (
                  <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                    <span aria-hidden="true">❤️</span>
                    <span className="font-medium">Bookmarked</span>
                    <span className="text-rose-700/80">
                      · {outcome.name} added to your shortlist for later review.
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    <span aria-hidden="true">🔥</span>
                    <span className="font-medium">Intro requested</span>
                    <span className="text-amber-800/90">
                      · Routing to the portfolio team to set up outreach with{" "}
                      {outcome.name}.
                    </span>
                  </div>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>

          {upcoming.length > 0 ? (
            <div className="space-y-2 pt-2">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
                Next up
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jumpTo(c.id)}
                    className="group flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 text-left transition-all hover:border-neutral-300 hover:shadow-sm"
                  >
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-neutral-100 text-[10px] font-semibold text-neutral-600">
                      {c.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-neutral-900">
                        {c.name}
                      </div>
                      <div className="line-clamp-1 text-xs text-neutral-500">
                        {c.businessDescription}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
