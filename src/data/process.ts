/**
 * The consultancy's proposed working approach — six structured stages.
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
      "Clarify objectives, data structures, output formats and timelines before any work begins.",
  },
  {
    number: "02",
    title: "Plan the Project",
    description:
      "Define the processing workflow, allocate resources and agree checkpoints with the client.",
  },
  {
    number: "03",
    title: "Process and Analyze Data",
    description:
      "Clean, standardize, weight and tabulate data using SPSS and Quantum-based workflows.",
  },
  {
    number: "04",
    title: "Validate Quality",
    description:
      "Run structured checks, resolve discrepancies and confirm accuracy against specifications.",
  },
  {
    number: "05",
    title: "Deliver Results",
    description:
      "Prepare final tables and files, and transfer deliverables to the designated locations.",
  },
  {
    number: "06",
    title: "Coordinate and Support",
    description:
      "Remain available for revisions, queries and post-delivery coordination with research teams.",
  },
];
