/**
 * Completed corporate career timeline prior to independent consulting.
 * Verified logos are attached exclusively where authentic logo files are provided.
 */
export interface CareerLogo {
  src: string;
  alt: string;
  name: string;
}

export interface CareerEntry {
  wordmarkBadge: string;
  organization: string;
  roleLabel: string;
  note?: string;
  logos?: CareerLogo[];
  summary: string;
}

export const careerHistory: CareerEntry[] = [
  {
    wordmarkBadge: "T / ML",
    organization: "Toluna & MetrixLab",
    roleLabel: "Operations Manager (Past)",
    logos: [
      {
        src: "/images/logos/toluna.png",
        alt: "Toluna logo",
        name: "Toluna",
      },
      {
        src: "/images/logos/metrixlab.png",
        alt: "MetrixLab logo",
        name: "MetrixLab",
      },
    ],
    summary:
      "Led end-to-end market research data operations, multi-market project delivery, and quality assurance workflows.",
  },
  {
    wordmarkBadge: "WNS",
    organization: "WNS Global Services",
    roleLabel: "Prior Corporate Tenure",
    logos: [
      {
        src: "/images/logos/wns.png",
        alt: "WNS Global Services logo",
        name: "WNS",
      },
    ],
    summary:
      "Managed global analytics delivery, structured data processing pipelines, and international stakeholder coordination.",
  },
  {
    wordmarkBadge: "MarketTools",
    organization: "MarketTools Research Pvt Ltd",
    roleLabel: "Prior Corporate Tenure",
    logos: [
      {
        src: "/images/logos/markettools.png",
        alt: "MarketTools Research logo",
        name: "MarketTools",
      },
    ],
    summary:
      "Oversaw survey data processing, statistical tabulation routines, and multi-market quality control protocols.",
  },
  {
    wordmarkBadge: "IMRB",
    organization: "IMRB International / Kantar",
    roleLabel: "Senior Executive (Past)",
    note: "IMRB International, a Kantar company",
    logos: [
      {
        src: "/images/logos/kantar.png",
        alt: "Kantar logo",
        name: "Kantar",
      },
    ],
    summary:
      "Performed foundational market research data processing, coding, validation, and quantitative tabulation.",
  },
];

export const careerNote =
  "Completed corporate tenures spanning 18+ years prior to transitioning into full-time independent consulting.";
