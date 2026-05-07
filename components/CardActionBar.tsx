"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface CardActionBarProps {
  companyId: string;
  onPass: () => void;
  onSave: () => void;
  onRequestIntro: () => void;
  isSaved: boolean;
  isRequested: boolean;
  disabled?: boolean;
}

// Emoji accents per spec — wrapped aria-hidden so the text label is what
// screen readers announce. Restraint: emoji is a left-side flourish, not the
// dominant element.
export function CardActionBar({
  companyId,
  onPass,
  onSave,
  onRequestIntro,
  isSaved,
  isRequested,
  disabled,
}: CardActionBarProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <ActionButton
        onClick={onPass}
        disabled={disabled}
        emoji="💅"
        label="Pass"
        kind="neutral"
      />
      <ActionButton
        onClick={onSave}
        disabled={disabled}
        emoji="❤️"
        label={isSaved ? "Saved" : "Save"}
        kind="save"
        active={isSaved}
      />
      <ActionButton
        onClick={onRequestIntro}
        disabled={disabled}
        emoji="🔥"
        label={isRequested ? "Requested" : "Request Intro"}
        kind="request"
        active={isRequested}
      />
      <Link
        href={`/company/${companyId}`}
        className={cn(
          "inline-flex items-center justify-center gap-1.5 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors",
          "hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20",
        )}
      >
        <span>View Profile</span>
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}

interface ActionButtonProps {
  emoji: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  kind: "neutral" | "save" | "request";
  active?: boolean;
}

function ActionButton({ emoji, label, onClick, disabled, kind, active }: ActionButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/20 disabled:pointer-events-none disabled:opacity-50";
  const styles =
    kind === "neutral"
      ? "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
      : kind === "save"
        ? active
          ? "bg-rose-100 text-rose-700 ring-1 ring-inset ring-rose-200 hover:bg-rose-200/60"
          : "border border-neutral-200 bg-white text-neutral-800 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
        : active
          ? "bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-200"
          : "bg-neutral-900 text-white hover:bg-neutral-800";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles)}
      aria-pressed={kind !== "neutral" ? !!active : undefined}
    >
      <span aria-hidden="true" className="text-base leading-none">
        {emoji}
      </span>
      <span>{label}</span>
    </button>
  );
}
