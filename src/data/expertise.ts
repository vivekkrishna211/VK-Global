/**
 * Technical and operational expertise organized into categorized disciplines.
 */
export interface ExpertiseCategory {
  title: string;
  icon: string;
  items: string[];
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    title: "Statistical Tools & Tabulation",
    icon: "LineChart",
    items: [
      "IBM SPSS Statistics Processing",
      "Quantum Cross-Tabulation",
      "Banner Cuts & Multi-Wave Trackers",
      "ASCII / Column-Binary / SAV / CSV",
    ],
  },
  {
    title: "Statistical Techniques",
    icon: "Sigma",
    items: [
      "Correlation & Regression Analysis",
      "Significance Testing (z-test / t-test)",
      "Factor Analysis",
      "Data Weighting & Rim Weighting",
    ],
  },
  {
    title: "Data Quality & Cleaning",
    icon: "ShieldCheck",
    items: [
      "Data Cleaning & Logic Validation",
      "Speeder & Straightliner Screening",
      "Routing & Consistency Audits",
      "Multi-Stage Quality Assurance",
    ],
  },
  {
    title: "Data Operations & Scale",
    icon: "Database",
    items: [
      "Multi-Country Master Harmonization",
      "Codebook & Variable Alignment",
      "Regional Dataset Consolidation",
      "SOP Development & Automation",
    ],
  },
  {
    title: "Project & Delivery Management",
    icon: "ClipboardList",
    items: [
      "End-to-End Delivery Ownership",
      "Workload & Milestone Planning",
      "International Client Coordination",
      "Rush / Overnight Turnaround",
    ],
  },
  {
    title: "Prior Team Management",
    icon: "Users",
    items: [
      "Managed Teams of 20+ Specialists",
      "Training & Technical Coaching",
      "KPI & Performance Monitoring",
      "Cross-Functional Alignment",
    ],
  },
];

export const statisticalTools = [
  "IBM SPSS Statistics",
  "Quantum",
  "Correlation & Regression",
  "Significance Testing (z / t)",
  "Factor Analysis",
  "Data Weighting",
  "Data Cleaning",
  "Quality Validation",
];
