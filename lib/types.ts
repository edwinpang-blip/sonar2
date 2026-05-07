// Sonar — type definitions
//
// Two-tier shape:
//   CompanyBase       — primary base dataset (data mapping list).
//   CompanyEnrichment — IC-memo-derived details + monthly-report freshness.
//
// Themes and regions match the strings used in the data mapping list
// CSV verbatim, so the auto-generated seed (scripts/build-seed.mjs) plugs
// in cleanly.

export type Theme =
  | "India"
  | "AI (Life Assistant)"
  | "AI (Digital workforce)"
  | "AI (Others)"
  | "AI for e-commerce"
  | "E-commerce and Services"
  | "SaaS & Cyber"
  | "Logistics/Mobility"
  | "Fintech/Blockchain"
  | "Sustainability/synbio"
  | "Frontier Tech";

export type Region =
  | "India"
  | "EU"
  | "SE Asia"
  | "Australia"
  | "US"
  | "MENA"
  | "LatAm"
  | "Other";

export interface CompanyBase {
  id: string;
  name: string;
  alias?: string;
  businessDescription: string;
  themes: Theme[];
  region: Region;
}

export interface RecentUpdate {
  date: string;
  summary: string;
}

export interface CompanyEnrichment {
  founder?: string;
  businessModel?: string;
  targetMarket?: string;
  coreProducts?: string[];
  keyCapabilities?: string[];
  whyThisMayMatter?: string;
  recentUpdate?: RecentUpdate;
  tags?: string[];
  portfolioStatus?: "Active" | "Exited" | "Observed";
  country?: string;
}

export type Company = CompanyBase & CompanyEnrichment;

export type Filters = {
  theme: Theme | "All";
  region: Region | "All";
  search: string;
};
