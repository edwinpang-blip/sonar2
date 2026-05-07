import type { Theme } from "./types";
import {
  Brain,
  MessageCircle,
  Bot,
  ShoppingBag,
  Store,
  Shield,
  Truck,
  Banknote,
  Leaf,
  Rocket,
  MapPinned,
  type LucideIcon,
} from "lucide-react";

export interface ThemeMeta {
  key: Theme;
  label: string;
  blurb: string;
  icon: LucideIcon;
  // Tailwind tokens used inline by badges, tiles, and accent strips.
  accent: {
    bg: string;
    text: string;
    ring: string;
  };
}

export const THEMES: ThemeMeta[] = [
  {
    key: "AI (Life Assistant)",
    label: "AI · Life Assistant",
    blurb: "Personal AI agents and conversational assistants.",
    icon: MessageCircle,
    accent: { bg: "bg-rose-50", text: "text-rose-700", ring: "ring-rose-200" },
  },
  {
    key: "AI (Digital workforce)",
    label: "AI · Digital Workforce",
    blurb: "Agents and copilots automating knowledge work.",
    icon: Bot,
    accent: { bg: "bg-violet-50", text: "text-violet-700", ring: "ring-violet-200" },
  },
  {
    key: "AI (Others)",
    label: "AI · Others",
    blurb: "Applied AI across verticals — infra, models, tools.",
    icon: Brain,
    accent: { bg: "bg-indigo-50", text: "text-indigo-700", ring: "ring-indigo-200" },
  },
  {
    key: "AI for e-commerce",
    label: "AI for E-commerce",
    blurb: "AI applied to commerce: search, content, ops.",
    icon: ShoppingBag,
    accent: { bg: "bg-sky-50", text: "text-sky-700", ring: "ring-sky-200" },
  },
  {
    key: "E-commerce and Services",
    label: "E-commerce & Services",
    blurb: "Marketplaces, D2C platforms, and service plays.",
    icon: Store,
    accent: { bg: "bg-cyan-50", text: "text-cyan-700", ring: "ring-cyan-200" },
  },
  {
    key: "SaaS & Cyber",
    label: "SaaS & Cyber",
    blurb: "Vertical SaaS and cybersecurity infrastructure.",
    icon: Shield,
    accent: { bg: "bg-slate-100", text: "text-slate-700", ring: "ring-slate-300" },
  },
  {
    key: "Logistics/Mobility",
    label: "Logistics & Mobility",
    blurb: "Movement of goods and people, last-mile and beyond.",
    icon: Truck,
    accent: { bg: "bg-orange-50", text: "text-orange-700", ring: "ring-orange-200" },
  },
  {
    key: "Fintech/Blockchain",
    label: "Fintech & Blockchain",
    blurb: "Payments, lending, banking infra, and Web3.",
    icon: Banknote,
    accent: { bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200" },
  },
  {
    key: "Sustainability/synbio",
    label: "Sustainability & SynBio",
    blurb: "Climate, food, and synthetic biology platforms.",
    icon: Leaf,
    accent: { bg: "bg-lime-50", text: "text-lime-700", ring: "ring-lime-200" },
  },
  {
    key: "Frontier Tech",
    label: "Frontier Tech",
    blurb: "Deep tech: robotics, BCI, launch, climate hardware.",
    icon: Rocket,
    accent: { bg: "bg-fuchsia-50", text: "text-fuchsia-700", ring: "ring-fuchsia-200" },
  },
  {
    key: "India",
    label: "India",
    blurb: "India-focused portfolio plays across sectors.",
    icon: MapPinned,
    accent: { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-200" },
  },
];

export const themeMap: Record<Theme, ThemeMeta> = THEMES.reduce(
  (acc, t) => ({ ...acc, [t.key]: t }),
  {} as Record<Theme, ThemeMeta>,
);

export function themeAccent(theme: Theme) {
  return (
    themeMap[theme]?.accent ?? {
      bg: "bg-neutral-50",
      text: "text-neutral-700",
      ring: "ring-neutral-200",
    }
  );
}

export function themeLabel(theme: Theme) {
  return themeMap[theme]?.label ?? theme;
}
