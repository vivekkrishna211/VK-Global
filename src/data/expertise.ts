/**
 * Technical and operational expertise, organized into categories.
 * Only capabilities supported by the founder's profile are listed —
 * no unverified tools, certifications or proficiency ratings.
 */
export interface ExpertiseCategory {
  title: string;
  icon: string;
  items: string[];
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    title: "Data Operations",
    icon: "Database",
    items: [
      "Data Processing & Operations Management",
      "Market Research Data Processing",
    ],
  },
  {
    title: "Statistical Tools",
    icon: "LineChart",
    items: [
      "SPSS Data Processing",
      "Quantum Tabulation",
      "Weighting & Statistical Analysis",
    ],
  },
  {
    title: "Data Quality",
    icon: "ShieldCheck",
    items: ["Data Cleaning & Validation", "Data Quality Control & Assurance"],
  },
  {
    title: "Project Management",
    icon: "ClipboardList",
    items: [
      "Project Planning & Delivery Management",
      "Workload Planning",
      "Resource Allocation",
    ],
  },
  {
    title: "Leadership",
    icon: "Users",
    items: ["Team Management", "Training & Coaching", "Performance Management"],
  },
  {
    title: "Client Management",
    icon: "Globe2",
    items: [
      "International Stakeholder Management",
      "Client Communication",
      "Cross-functional Coordination",
    ],
  },
  {
    title: "Process Improvement",
    icon: "Workflow",
    items: [
      "Root Cause Analysis",
      "Process Improvement",
      "SOP Development",
      "Quality Monitoring & KPI Management",
    ],
  },
];

/** Ten capability highlights presented on the homepage (editorial list). */
export const expertiseHighlights = [
  "SPSS Data Processing",
  "Quantum Tabulation",
  "Data Cleaning",
  "Data Validation",
  "Data Weighting",
  "Statistical Analysis",
  "Quality Control",
  "Project Delivery",
  "Resource Allocation",
  "Team Management",
];
