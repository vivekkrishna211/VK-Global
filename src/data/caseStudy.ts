/**
 * Flagship project experience and anonymized case study records.
 */

export interface CaseStudyItem {
  slug: string;
  title: string;
  marketsLabel: string;
  category: "Multi-Market Data" | "Statistical Tabulation" | "Operations & Quality";
  summary: string;
  background: string[];
  challenges: { title: string; description: string }[];
  approach: { title: string; description: string }[];
  outcomes: { title: string; description: string }[];
  highlights: { value: string; label: string }[];
  tools: string[];
  note: string;
}

export const flagshipCaseStudy: CaseStudyItem = {
  slug: "multi-country-data-integration",
  title: "Multi-Country Data Integration & Analysis",
  marketsLabel: "34 Markets",
  category: "Multi-Market Data",
  summary:
    "Thirty-four differently structured country datasets, a mid-project requirement change, and weighting across most markets, consolidated into one master dataset and delivered with minimal revisions.",
  background: [
    "The initial project brief required processing survey data separately for each country, with each market maintaining its own structure and outputs.",
    "Midway through execution, the client revised the scope and requested all 34 country files be consolidated into a single unified master dataset while the study was already underway.",
  ],
  challenges: [
    { title: "Variations in data structures", description: "Every market arrived with its own data structure and local conventions." },
    { title: "Different layouts", description: "Variable naming, ordering, and formatting differed across country files." },
    { title: "Market-specific differences", description: "Local questionnaire adaptations and reporting rules had to be reconciled." },
    { title: "Mid-project scope shift", description: "Consolidation requirements changed after country-level processing had started." },
    { title: "Weighting complexity", description: "Weighting schemes had to be applied accurately across the majority of the 34 markets." },
    { title: "Efficiency target", description: "A minimum operational efficiency target of 80% was set for the engagement." },
  ],
  approach: [
    {
      title: "Audited variations across all 34 markets",
      description: "Mapped structural differences, variable conventions, and market-specific coding across every country file.",
    },
    {
      title: "Built a unified master layout",
      description: "Engineered a comprehensive master data architecture able to absorb all 34 market structures, completed in roughly one week.",
    },
    {
      title: "Generated regional data slices",
      description: "Derived standardized regional datasets directly from the unified master structure for regional reporting.",
    },
    {
      title: "Managed multi-market weighting",
      description: "Applied and verified market-level weighting schemes inside the consolidated structure.",
    },
    {
      title: "Validated and transferred deliverables",
      description: "Completed multi-point verification checks before delivering final files and tables.",
    },
  ],
  outcomes: [
    { title: "Final tables delivered on schedule", description: "All consolidated outputs reached the client's designated delivery points cleanly." },
    { title: "Minimal revisions upon delivery", description: "Required virtually no post-delivery corrections given the 34-market scale." },
    { title: "Positive stakeholder feedback", description: "Recognized for resolving the mid-project scope shift smoothly and reliably." },
    { title: "Follow-on engagement", description: "The client subsequently returned with another multi-country engagement." },
  ],
  highlights: [
    { value: "34", label: "Markets consolidated into one master dataset" },
    { value: "~1 wk", label: "Master layout development completed in" },
    { value: "80%+", label: "Efficiency benchmark achieved" },
    { value: "Minimal", label: "Revisions required on delivery" },
  ],
  tools: ["SPSS", "Quantum"],
  note: "Outcomes reflect a documented multi-country engagement record. Proprietary brand and client details remain strictly confidential.",
};

export const caseStudy = flagshipCaseStudy;

export const additionalStudies: CaseStudyItem[] = [
  {
    slug: "automated-tabulation-fmcg",
    title: "Automated Tabulation for Multi-Wave FMCG Tracker",
    marketsLabel: "12 Waves · 45k+ Interviews",
    category: "Statistical Tabulation",
    summary:
      "Automated cross-tabulation routines and banner generation for a high-frequency consumer goods brand tracker across 12 consecutive quarters, cutting table turnaround by 40%.",
    background: [
      "A quarterly consumer goods tracker generated thousands of respondent records per wave with recurring brand perception metrics.",
      "Manual table script updates previously created delivery bottlenecks during tight quarterly review cycles.",
    ],
    challenges: [
      { title: "High-frequency turnaround", description: "Strict reporting windows required final tables within 48 hours of fieldwork close." },
      { title: "Complex banner cuts", description: "Over 45 demographic, behavioral, and regional banner breaks across 120 survey metrics." },
      { title: "Historical wave parity", description: "Executive reporting demanded exact comparability across all tracking waves." },
    ],
    approach: [
      { title: "Standardized syntax architecture", description: "Built modular SPSS syntax routines and Quantum scripts to automate banner tables." },
      { title: "Programmed base validation", description: "Integrated automated cross-variable checks to detect base discrepancies prior to release." },
      { title: "Rolling-wave trend integration", description: "Structured table outputs to populate quarterly tracking comparisons seamlessly." },
    ],
    outcomes: [
      { title: "40% faster turnaround", description: "Cut quarterly table preparation from 5 business days to under 48 hours." },
      { title: "Zero wave-over-wave breaks", description: "Maintained complete historical alignment across 12 consecutive tracking waves." },
      { title: "Repeatable standard framework", description: "Adopted as the permanent processing template for subsequent tracker waves." },
    ],
    highlights: [
      { value: "12", label: "Quarterly tracker waves delivered" },
      { value: "40%", label: "Turnaround time reduction" },
      { value: "45k+", label: "Respondent interviews tabulated" },
      { value: "99.9%", label: "Verified tabulation accuracy" },
    ],
    tools: ["Quantum", "SPSS"],
    note: "Anonymized summary of documented high-volume statistical tabulation work.",
  },
  {
    slug: "high-volume-quality-audit",
    title: "High-Volume Quality Audit for Global Panel Study",
    marketsLabel: "8 Markets · 60k+ Records",
    category: "Operations & Quality",
    summary:
      "Multi-layer data screening and logic audit across 60,000+ respondent records in 8 markets, isolating straightliners, speeders, and contradictory responses prior to modeling.",
    background: [
      "A multi-country consumer study fielded through online panels required rigorous data cleansing before statistical modeling.",
      "Automated survey checks alone failed to catch patterned straightlining and subtle logical inconsistencies.",
    ],
    challenges: [
      { title: "High record volume", description: "Over 60,000 interviews with intricate country-specific questionnaire routing." },
      { title: "Subtle quality issues", description: "Required statistical detection of grid variance anomalies and speeder patterns." },
      { title: "Multilingual open ends", description: "Screening non-meaningful open-ended text across 8 market languages." },
    ],
    approach: [
      { title: "Multi-point screening syntax", description: "Developed validation scripts assessing interview timing, matrix variance, and trap items." },
      { title: "Cross-variable logic audit", description: "Verified logical consistency between demographic quotas and behavioral claims." },
      { title: "Transparent exclusion reporting", description: "Provided clean audit logs detailing flagged cases and post-cleaning sample counts." },
    ],
    outcomes: [
      { title: "Certified clean dataset", description: "Delivered fully validated respondent files ready for downstream statistical modeling." },
      { title: "Zero follow-up queries", description: "Passed analytical team intake checks with zero post-handoff escalations." },
      { title: "Reusable QC gate", description: "Screening syntax became the client's ongoing intake quality standard." },
    ],
    highlights: [
      { value: "60k+", label: "Survey records audited & cleaned" },
      { value: "8", label: "International markets covered" },
      { value: "100%", label: "Compliance with data quality specs" },
      { value: "Zero", label: "Post-delivery data queries" },
    ],
    tools: ["SPSS", "Quality Validation"],
    note: "Anonymized summary of documented data quality auditing work.",
  },
  {
    slug: "cross-country-harmonization-healthcare",
    title: "Cross-Country Harmonization for Healthcare Study",
    marketsLabel: "14 Markets · Unified Codebook",
    category: "Multi-Market Data",
    summary:
      "Harmonized divergent specialist survey datasets across 14 European and APAC markets into a single master database with standardized value labels and unified codebooks.",
    background: [
      "A global healthcare study collected physician data across 14 countries through regional fieldwork partners.",
      "Local agencies delivered varying question numbering, local drug classifications, and bracket definitions.",
    ],
    challenges: [
      { title: "Local classification variance", description: "Regional product names needed mapping to unified international categories." },
      { title: "Divergent numeric brackets", description: "Local volume scales required harmonization without losing statistical resolution." },
      { title: "Strict data accuracy", description: "Patient caseload metrics demanded precise validation checks." },
    ],
    approach: [
      { title: "Master mapping dictionary", description: "Created a unified variable schema mapping all 14 country questionnaires." },
      { title: "Standardization scripts", description: "Wrote SPSS transformation routines to align scales, labels, and derived metrics." },
      { title: "Unified codebook generation", description: "Delivered clean bilingual codebooks structured for global BI consumption." },
    ],
    outcomes: [
      { title: "Unified master dataset", description: "Enabled immediate cross-country comparative analysis across all 14 markets." },
      { title: "72-hour turnaround", description: "Completed full harmonization within 3 days of receiving final local market data." },
      { title: "Reusable tracking schema", description: "Client retained the master dictionary for subsequent annual study waves." },
    ],
    highlights: [
      { value: "14", label: "Markets harmonized cleanly" },
      { value: "100%", label: "Standardized variable alignment" },
      { value: "3 days", label: "Master harmonization turnaround" },
      { value: "Unified", label: "Master dataset & codebook" },
    ],
    tools: ["SPSS", "Quantum"],
    note: "Anonymized summary of multi-market healthcare data harmonization work.",
  },
];

export const allCaseStudies: CaseStudyItem[] = [flagshipCaseStudy, ...additionalStudies];
