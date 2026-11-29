/**
 * Career metrics, represented accurately with complete context.
 */
export interface Stat {
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const stats: Stat[] = [
  {
    value: 18,
    suffix: "+",
    label: "Years Industry Experience",
    context:
      "Completed corporate track record managing market research data operations and statistical delivery.",
  },
  {
    value: 20,
    suffix: "+",
    label: "Teams Managed",
    context:
      "Cross-functional data operations and tabulation specialists previously trained and supervised.",
  },
  {
    value: 34,
    suffix: "",
    label: "Documented Multi-Country Project",
    context:
      "International markets consolidated into one unified master dataset in a single assignment.",
  },
  {
    value: 80,
    suffix: "%+",
    label: "Efficiency Benchmark",
    context:
      "Minimum operational efficiency target achieved on multi-market integration deliverables.",
  },
];
