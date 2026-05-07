"use client";

import * as React from "react";
import { create } from "zustand";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "info";

interface ToastItem {
  id: number;
  message: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastStore {
  items: ToastItem[];
  push: (t: Omit<ToastItem, "id">) => void;
  dismiss: (id: number) => void;
}

const useToastStore = create<ToastStore>((set, get) => ({
  items: [],
  push: (t) => {
    const id = Date.now() + Math.random();
    set({ items: [...get().items, { id, ...t }] });
    setTimeout(() => get().dismiss(id), 2800);
  },
  dismiss: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
}));

export function toast(message: string, opts?: { description?: string; variant?: ToastVariant }) {
  useToastStore.getState().push({
    message,
    description: opts?.description,
    variant: opts?.variant ?? "info",
  });
}

export function Toaster() {
  const items = useToastStore((s) => s.items);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2"
    >
      <AnimatePresence initial={false}>
        {items.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-xl border bg-white p-3 pr-2 shadow-lg",
              t.variant === "success"
                ? "border-emerald-200"
                : "border-neutral-200",
            )}
          >
            <div
              className={cn(
                "mt-0.5",
                t.variant === "success" ? "text-emerald-600" : "text-neutral-500",
              )}
            >
              {t.variant === "success" ? (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Info className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-neutral-900">{t.message}</div>
              {t.description ? (
                <div className="text-xs text-neutral-500">{t.description}</div>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              className="rounded-md p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
