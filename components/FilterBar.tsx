"use client";

import { Search, X } from "lucide-react";
import { useSonarStore, useHydrated } from "@/lib/store";
import { THEMES } from "@/lib/themes";
import { cn } from "@/lib/utils";
import type { Region, Theme } from "@/lib/types";

const REGIONS: Array<Region | "All"> = [
  "All",
  "India",
  "SE Asia",
  "EU",
  "US",
  "LatAm",
  "MENA",
  "Australia",
  "Other",
];

export function FilterBar() {
  const hydrated = useHydrated();
  const filters = useSonarStore((s) => s.filters);
  const setTheme = useSonarStore((s) => s.setTheme);
  const setRegion = useSonarStore((s) => s.setRegion);
  const setSearch = useSonarStore((s) => s.setSearch);

  // Pre-hydration: render the chips in their default state but disabled, so
  // server and client render the same DOM and there's no layout flash.
  const activeTheme: Theme | "All" = hydrated ? filters.theme : "All";
  const activeRegion: Region | "All" = hydrated ? filters.region : "All";
  const search = hydrated ? filters.search : "";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <ThemeChip
          label="All themes"
          active={activeTheme === "All"}
          onClick={() => setTheme("All")}
          disabled={!hydrated}
        />
        {THEMES.map((t) => (
          <ThemeChip
            key={t.key}
            label={t.label}
            active={activeTheme === t.key}
            onClick={() => setTheme(t.key)}
            disabled={!hydrated}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search companies, capabilities, founders…"
            disabled={!hydrated}
            className="h-10 w-full rounded-md border border-neutral-200 bg-white pl-9 pr-9 text-sm placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 disabled:opacity-60"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <select
          value={activeRegion}
          onChange={(e) => setRegion(e.target.value as Region | "All")}
          disabled={!hydrated}
          className="h-10 rounded-md border border-neutral-200 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 disabled:opacity-60"
          aria-label="Filter by region"
        >
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r === "All" ? "All regions" : r}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
}

function ThemeChip({ label, active, onClick, disabled }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "bg-neutral-900 text-white"
          : "bg-white text-neutral-600 ring-1 ring-inset ring-neutral-200 hover:bg-neutral-50 hover:text-neutral-900",
        "disabled:cursor-not-allowed disabled:opacity-60",
      )}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
