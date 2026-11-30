/**
 * VK Global Delivery Framework: six-stage workflow led directly by Mohana Krishnan.
 */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand Requirements",
    description:
      "Clarify objectives, survey logic, data structures, output specs, and timelines before processing begins.",
  },
  {
    number: "02",
    title: "Plan & Structure",
    description:
      "Define the processing sequence, master variable mapping, and milestone checkpoints directly with you.",
  },
  {
    number: "03",
    title: "Process & Tabulate",
    description:
      "Clean, standardize, weight, and tabulate datasets using structured SPSS and Quantum workflows.",
  },
  {
    number: "04",
    title: "Validate Quality",
    description:
      "Run multi-point checks, reconcile base counts, resolve anomalies, and confirm accuracy against tab plans.",
  },
  {
    number: "05",
    title: "Deliver Results",
    description:
      "Compile final validated datasets, cross-tabs, and codebooks for seamless transfer in your format.",
  },
  {
    number: "06",
    title: "Delivery & Support",
    description:
      "Stay directly available for revisions, follow-up cuts, clarifications, and post-delivery assistance.",
  },
];
