"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Filters, Region, Theme } from "./types";

const STORAGE_KEY = "sonar-demo-v1";

const defaultFilters: Filters = {
  theme: "All",
  region: "All",
  search: "",
};

interface SonarState {
  saved: string[];
  requested: string[];
  filters: Filters;
  hasHydrated: boolean;

  save: (id: string) => void;
  unsave: (id: string) => void;
  toggleSave: (id: string) => void;

  requestIntro: (id: string) => void;
  cancelIntro: (id: string) => void;
  toggleIntro: (id: string) => void;

  setTheme: (theme: Theme | "All") => void;
  setRegion: (region: Region | "All") => void;
  setSearch: (search: string) => void;
  setFilters: (filters: Partial<Filters>) => void;

  resetDemo: () => void;
  setHasHydrated: (v: boolean) => void;
}

export const useSonarStore = create<SonarState>()(
  persist(
    (set, get) => ({
      saved: [],
      requested: [],
      filters: defaultFilters,
      hasHydrated: false,

      save: (id) => {
        if (get().saved.includes(id)) return;
        set({ saved: [...get().saved, id] });
      },
      unsave: (id) => set({ saved: get().saved.filter((x) => x !== id) }),
      toggleSave: (id) =>
        get().saved.includes(id) ? get().unsave(id) : get().save(id),

      requestIntro: (id) => {
        if (get().requested.includes(id)) return;
        set({ requested: [...get().requested, id] });
      },
      cancelIntro: (id) =>
        set({ requested: get().requested.filter((x) => x !== id) }),
      toggleIntro: (id) =>
        get().requested.includes(id)
          ? get().cancelIntro(id)
          : get().requestIntro(id),

      setTheme: (theme) => set({ filters: { ...get().filters, theme } }),
      setRegion: (region) => set({ filters: { ...get().filters, region } }),
      setSearch: (search) => set({ filters: { ...get().filters, search } }),
      setFilters: (next) => set({ filters: { ...get().filters, ...next } }),

      resetDemo: () =>
        set({ saved: [], requested: [], filters: { ...defaultFilters } }),

      setHasHydrated: (v) => set({ hasHydrated: v }),
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        saved: s.saved,
        requested: s.requested,
        filters: s.filters,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

// Lightweight hook so components can guard rendering until persist has rehydrated.
export function useHydrated() {
  return useSonarStore((s) => s.hasHydrated);
}
