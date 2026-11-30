/**
 * Six core consulting service areas offered by VK Global, led and executed directly by Mohana Krishnan.
 */
export interface Service {
  slug: string;
  icon: string;
  title: string;
  cardDescription: string;
  bullets: string[];
  tools: string[];
}

export const services: Service[] = [
  {
    slug: "data-processing",
    icon: "Database",
    title: "Data Processing & Operations Management",
    cardDescription:
      "End-to-end processing, consolidation, and delivery of complex research and operational data through structured workflows.",
    bullets: [
      "Multi-source data consolidation & standardization",
      "Systematic cleaning, logic validation & syntax workflows",
      "Predictable file preparation & delivery coordination",
    ],
    tools: ["SPSS", "Quantum", "SOP Workflows"],
  },
  {
    slug: "market-research",
    icon: "Globe2",
    title: "Market Research Data Processing",
    cardDescription:
      "Dedicated survey data management, multi-market handling, and regional dataset consolidation for single and multi-country studies.",
    bullets: [
      "Ad-hoc, tracker wave & multi-market data handling",
      "Cross-border harmonization into unified master layouts",
      "Questionnaire logic checks & cross-team coordination",
    ],
    tools: ["SPSS", "Quantum", "Validation Checklists"],
  },
  {
    slug: "statistical-analysis",
    icon: "LineChart",
    title: "Statistical Analysis & Tabulation",
    cardDescription:
      "SPSS data processing, Quantum cross-tabulation, data weighting, and statistical testing to deliver decision-ready analytical outputs.",
    bullets: [
      "IBM SPSS Statistics syntax & Quantum tabulation",
      "Correlation, regression, factor analysis & sig testing",
      "Multi-market weighting & presentation-ready tables",
    ],
    tools: ["SPSS", "Quantum"],
  },
  {
    slug: "custom-reporting",
    icon: "BarChart3",
    title: "Custom Reporting & Executive Dashboards",
    cardDescription:
      "Turning raw Quantum and SPSS banner tables into formatted Excel deliverables, summary decks, and presentation-ready charts.",
    bullets: [
      "Formatted multi-tab Excel workbooks with clear cross-break summaries",
      "Executive summary decks and structured stakeholder reports",
      "Presentation-ready charts and visual trackers for decision-makers",
    ],
    tools: ["EXCEL DELIVERABLES", "VISUAL REPORTING"],
  },
  {
    slug: "project-management",
    icon: "ClipboardList",
    title: "Project & Operations Management",
    cardDescription:
      "Structured project planning, milestone coordination, workload balancing, and transparent delivery management across time zones.",
    bullets: [
      "Milestone scheduling & resource workload planning",
      "Seamless mid-project scope change management",
      "Direct international stakeholder communication",
    ],
    tools: ["Delivery Frameworks", "KPI Tracking"],
  },
  {
    slug: "process-improvement",
    icon: "Workflow",
    title: "Process Improvement & SOP Development",
    cardDescription:
      "Workflow standardization, automated script templating, standard operating procedures, and operational team coaching.",
    bullets: [
      "Workflow standardization & syntax automation",
      "Clear SOP documentation for recurring waves",
      "Structured quality monitoring & coaching frameworks",
    ],
    tools: ["SOP Templates", "Automation Scripts"],
  },
];
