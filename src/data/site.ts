/**
 * Global site configuration.
 * Values marked "CONFIGURE" must be replaced before production launch.
 */
export const site = {
  name: "V K Global",
  wordmark: "V K GLOBAL",
  /** CONFIGURE: production URL, e.g. "https://www.vkglobal.in" — used for canonical/OG URLs. */
  url: "",
  positioning: "Data Processing · Market Research · Analytics",
  primaryTagline: "Turning Complex Data Into Meaningful Insights.",
  supportingTagline: "Precision in Data. Confidence in Decisions.",
  founder: {
    name: "Mohana Krishnan",
    role: "Founder & Lead Consultant",
    initials: "MK",
  },
};

/** Primary navigation. `mega` marks the item that opens the services dropdown. */
export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", mega: true },
  { label: "Expertise", to: "/expertise" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
] as const;

/** Uppercase keywords for the infinite capabilities ticker. */
export const tickerItems = [
  "Data Processing",
  "Market Research",
  "SPSS Data Processing",
  "Quantum Tabulation",
  "Data Weighting",
  "Data Validation",
  "Quality Control",
  "Multi-Market Delivery",
  "Statistical Analysis",
  "SOP Development",
  "Project Coordination",
  "Global Research Programs",
];
