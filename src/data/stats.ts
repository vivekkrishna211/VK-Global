/**
 * Homepage statistics — represented accurately.
 * Each stat carries the verified context required by the source profile.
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
    label: "Years of Professional Experience",
    context:
      "Mohana Krishnan's career in data operations and market research — not the age of V K Global.",
  },
  {
    value: 20,
    suffix: "+",
    label: "Professionals Led",
    context:
      "Documented team leadership experience — not the current headcount of V K Global.",
  },
  {
    value: 34,
    suffix: "",
    label: "Markets in a Documented Program",
    context:
      "Countries handled within one multi-country integration project — not total markets served to date.",
  },
  {
    value: 80,
    suffix: "%",
    label: "Minimum Efficiency Target",
    context:
      "Set by the client for the documented project — not a guaranteed performance metric.",
  },
];
