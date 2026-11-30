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
    label: "Completed Industry Experience",
    context:
      "Years of completed corporate leadership track record by Mohana Krishnan, now backing VK Global.",
  },
  {
    value: 20,
    suffix: "+",
    label: "Professionals Previously Led",
    context:
      "Cross-functional data operations and statistical specialists trained and supervised across global teams.",
  },
  {
    value: 34,
    suffix: "",
    label: "Countries in a Single Project",
    context:
      "International country datasets handled and unified into one master file in a flagship integration project.",
  },
  {
    value: 80,
    suffix: "%+",
    label: "Output Efficiency Benchmarks",
    context:
      "Minimum team and operational efficiency benchmarks achieved on multi-market integration deliverables.",
  },
];
