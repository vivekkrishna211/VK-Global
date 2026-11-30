import { brand, profile, navSections } from "../config/siteConfig";

/**
 * Global portfolio configuration aligned with siteConfig.ts.
 */
export const site = {
  name: brand.companyName,
  wordmark: brand.wordmark,
  ledBy: brand.ledBy,
  url: "",
  positioning: profile.positioning,
  primaryTagline: profile.tagline,
  supportingTagline: profile.supportingTagline,
  specialist: {
    name: profile.name,
    role: profile.title,
    initials: profile.initials,
  },
};

export const nav = navSections;

/** Uppercase keywords for the infinite capabilities ticker. */
export const tickerItems = [
  "Data Processing",
  "Market Research",
  "SPSS Data Processing",
  "Quantum Tabulation",
  "Correlation & Regression",
  "Significance Testing",
  "Factor Analysis",
  "Data Weighting",
  "Data Cleaning & Validation",
  "Quality Assurance",
  "Multi-Market Delivery",
  "SOP Development",
];
