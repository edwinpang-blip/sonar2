"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useSonarStore } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import { FilterBar } from "@/components/FilterBar";
import { CompanyCardStack } from "@/components/CompanyCardStack";
import type { Theme } from "@/lib/types";

export default function DiscoverPage() {
  return (
    <Suspense fallback={null}>
      <DiscoverInner />
    </Suspense>
  );
}

function DiscoverInner() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-8 space-y-8">
      <ApplyThemeFromQuery />
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          Discover
        </h1>
        <p className="text-sm text-neutral-500">
          Browse the deck. Pass on the misses, save the maybes, and request an
          intro when there&apos;s a fit.
        </p>
      </header>

      <FilterBar />
      <CompanyCardStack />
    </div>
  );
}

function ApplyThemeFromQuery() {
  const params = useSearchParams();
  const setTheme = useSonarStore((s) => s.setTheme);
  const hasHydrated = useSonarStore((s) => s.hasHydrated);

  useEffect(() => {
    if (!hasHydrated) return;
    const theme = params.get("theme");
    if (!theme) return;
    const valid = THEMES.find((t) => t.key === theme);
    if (valid) setTheme(valid.key as Theme);
  }, [params, setTheme, hasHydrated]);

  return null;
}
