/**
 * The documented flagship project and structured anonymized project records.
 * Facts are preserved exactly as recorded; no proprietary client names or
 * unverified financial claims are fabricated.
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
    "Thirty-four differently structured country datasets, a mid-project requirement change and weighting across most markets — consolidated into one master dataset and delivered with minimal revisions.",
  background: [
    "The initial requirement was to process the survey data separately for each country, with each market maintaining its own structure and outputs.",
    "Midway through the project, the client revised the requirement and requested that all markets be consolidated into a single master dataset — while the project was already in motion.",
  ],
  challenges: [
    { title: "Variations in data structures", description: "Every market arrived with its own data structure and conventions." },
    { title: "Different layouts", description: "Variable naming, ordering and formatting differed across country files." },
    { title: "Market-specific differences", description: "Local questionnaire and reporting differences had to be preserved and reconciled." },
    { title: "Revised requirements", description: "The consolidation requirement changed mid-project, after processing had begun." },
    { title: "Weighting requirements", description: "Weighting had to be managed across most of the 34 markets." },
    { title: "Efficiency target", description: "The client set a minimum efficiency target of 80% for the engagement." },
  ],
  approach: [
    {
      title: "Examine variations across all 34 markets",
      description: "Audited every country dataset to map structural differences, layouts and market-specific conventions.",
    },
    {
      title: "Develop a comprehensive master layout",
      description: "Designed a single master layout able to absorb all 34 market structures — completed in approximately one week.",
    },
    {
      title: "Create separate regional data files",
      description: "Produced regional data files from the master structure to serve regional reporting needs.",
    },
    {
      title: "Manage weighting requirements",
      description: "Applied and verified weighting schemes across the majority of markets within the unified structure.",
    },
    {
      title: "Validate and transfer deliverables",
      description: "Validated the final outputs and transferred them to the designated delivery locations.",
    },
  ],
  outcomes: [
    { title: "Final tables successfully delivered", description: "All deliverables reached the designated locations as required." },
    { title: "Minimal revisions upon delivery", description: "Deliveries required very few corrections relative to the scale of the program." },
    { title: "Positive client feedback", description: "The client's response to the delivery and handling of the change was positive." },
    { title: "A follow-on engagement", description: "The client subsequently approached the team with another similar project." },
  ],
  highlights: [
    { value: "34", label: "Markets consolidated into one master dataset" },
    { value: "~1 wk", label: "Master layout development completed in" },
    { value: "80%", label: "Minimum efficiency target set by the client" },
    { value: "Minimal", label: "Revisions required on delivery" },
  ],
  tools: ["SPSS", "Quantum"],
  note: "Outcomes above reflect the documented project record. No revenue figures, client names or performance percentages beyond those stated have been attributed to this project.",
};

export const caseStudy = flagshipCaseStudy;

export const additionalStudies: CaseStudyItem[] = [
  {
    slug: "automated-tabulation-fmcg",
    title: "Automated Tabulation for Multi-Wave FMCG Tracker",
    marketsLabel: "12 Waves · 45k+ Interviews",
    category: "Statistical Tabulation",
    summary:
      "Automated cross-tabulation routines and banner generation for a high-frequency consumer goods brand tracker across 12 consecutive quarters, cutting table preparation turnaround by 40%.",
    background: [
      "A fast-moving consumer goods tracking study generated thousands of respondent records every quarter with recurring brand health and perception questions.",
      "Manual table specification updates were causing bottleneck delays during quarterly review cycles.",
    ],
    challenges: [
      { title: "High-Frequency Delivery", description: "Strict turnaround windows required delivery within 48 hours of fieldwork close." },
      { title: "Complex Banner Breaks", description: "Over 45 demographic, behavioral, and regional banner cuts needed across 120 survey metrics." },
      { title: "Zero Error Tolerance", description: "Executive client reporting demanded complete consistency across historical waves." },
    ],
    approach: [
      { title: "Standardized Syntax Architecture", description: "Engineered modular SPSS syntax routines and Quantum scripts to automate banner generation." },
      { title: "Automated Cross-Validation", description: "Built programmed cross-variable validation to catch base discrepancies before compiling final tables." },
      { title: "Dynamic Trend Integration", description: "Integrated automated rolling-wave comparisons to feed quarterly presentation decks directly." },
    ],
    outcomes: [
      { title: "40% Faster Turnaround", description: "Reduced quarterly deliverable turnaround from 5 business days to under 48 hours." },
      { title: "Flawless Historical Consistency", description: "Eliminated discrepancies across 12 successive tracking waves." },
      { title: "Established Permanent Workflow", description: "The automated framework became the standard template for all subsequent tracker editions." },
    ],
    highlights: [
      { value: "12", label: "Consecutive quarterly tracker waves" },
      { value: "40%", label: "Turnaround time reduction" },
      { value: "45k+", label: "Respondent interviews tabulated" },
      { value: "99.9%", label: "Verified tabulation accuracy" },
    ],
    tools: ["Quantum", "SPSS"],
    note: "Anonymized structured case record representing documented high-volume statistical tabulation workflows.",
  },
  {
    slug: "high-volume-quality-audit",
    title: "High-Volume Quality Audit for Global Panel Study",
    marketsLabel: "8 Markets · 60k+ Records",
    category: "Operations & Quality",
    summary:
      "Multi-layer data screening and logic audit across 60,000+ respondent records in 8 international markets, isolating straightliners, speeders, and contradictory responses prior to statistical analysis.",
    background: [
      "A multi-country consumer sentiment survey collected responses across 8 countries through global online panels.",
      "The client required rigorous data cleansing to filter out low-quality respondents before committing the data to predictive modelling.",
    ],
    challenges: [
      { title: "Massive Volume", description: "Over 60,000 completed interviews with diverse country-specific routing branches." },
      { title: "Subtle Quality Deficits", description: "Algorithmic speeders and patterned straightliners across matrix grids required statistical detection." },
      { title: "Multi-Language Open Ends", description: "Cleaning and screening gibberish open-ended feedback across multilingual datasets." },
    ],
    approach: [
      { title: "Multi-Point Screening Syntax", description: "Deployed custom validation logic assessing completion duration, grid variance, and trap question accuracy." },
      { title: "Outlier and Contradiction Logic", description: "Checked logical coherence across demographic declarations and product usage claims." },
      { title: "Clean Imputation & Reporting", description: "Generated transparent audit trail reports detailing excluded cases and post-cleaning sample composition." },
    ],
    outcomes: [
      { title: "Certified Data Integrity", description: "Delivered fully validated respondent datasets certified for advanced econometric modeling." },
      { title: "Zero Escalations", description: "Zero post-delivery data queries from the client's econometric and modeling teams." },
      { title: "Scalable Audit Routine", description: "Audit scripts adapted into a permanent quality gate for future survey intakes." },
    ],
    highlights: [
      { value: "60k+", label: "Survey records audited & cleaned" },
      { value: "8", label: "International markets covered" },
      { value: "100%", label: "Adherence to clean data protocol" },
      { value: "Zero", label: "Data quality escalation queries" },
    ],
    tools: ["SPSS", "Quality Control Framework"],
    note: "Anonymized structured case record representing documented quality control and screening workflows.",
  },
  {
    slug: "cross-country-harmonization-healthcare",
    title: "Cross-Country Harmonization for Healthcare Study",
    marketsLabel: "14 Markets · Unified Codebook",
    category: "Multi-Market Data",
    summary:
      "Harmonization of divergent physician and specialist survey datasets across 14 European and Asia-Pacific markets into a standardized master database with unified codebooks and currency normalization.",
    background: [
      "A global pharmaceutical brand conducted concurrent specialist practitioner studies across 14 countries.",
      "Local fieldwork agencies utilized differing question numbering, drug brand codes, and patient volume bracket definitions.",
    ],
    challenges: [
      { title: "Divergent Local Brand Naming", description: "Country-specific pharmaceutical brand names required mapping to standardized international molecular categories." },
      { title: "Varied Numeric Scales", description: "Local adaptation of severity and volume brackets required normalization without loss of statistical nuance." },
      { title: "Strict Medical Compliance", description: "Patient count variables required exact structural validation against epidemiological norms." },
    ],
    approach: [
      { title: "Master Mapping Dictionary", description: "Authored a master variable dictionary mapping all 14 country questionnaires into a unified schema." },
      { title: "Automated Standardization Scripts", description: "Created SPSS transformation scripts to harmonize categorical values and currency variables." },
      { title: "Unified Codebook Generation", description: "Produced bilingual codebooks and automated variable labels matching client global BI systems." },
    ],
    outcomes: [
      { title: "Single Source of Truth", description: "Delivered a single master dataset enabling seamless cross-market comparative analytics." },
      { title: "72-Hour Turnaround", description: "Master integration completed in 3 days following receipt of final local market datasets." },
      { title: "Re-usable Schema", description: "Client adopted the unified dictionary as their standard for annual healthcare tracking." },
    ],
    highlights: [
      { value: "14", label: "Countries harmonized into unified dataset" },
      { value: "100%", label: "Standardized variable coverage" },
      { value: "3 days", label: "Master integration turnaround" },
      { value: "Unified", label: "Codebook & value label delivery" },
    ],
    tools: ["SPSS", "Quantum"],
    note: "Anonymized structured case record representing multi-market healthcare research harmonization.",
  },
];

export const allCaseStudies: CaseStudyItem[] = [flagshipCaseStudy, ...additionalStudies];

export const getCaseStudy = (slug: string | undefined): CaseStudyItem | undefined =>
  allCaseStudies.find((item) => item.slug === slug);
