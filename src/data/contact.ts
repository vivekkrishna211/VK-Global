/**
 * Enquiry form options and validation constants.
 */

export const serviceOptions = [
  "Data Processing & Operations Management",
  "Market Research Data Processing",
  "Statistical Analysis & Tabulation",
  "Custom Reporting & Executive Dashboards",
  "Project & Operations Management",
  "Process Improvement & SOP Development",
  "General Consultation / Freelance Support",
];

export const timelineOptions = [
  "Immediate / Rush (24-48 hrs)",
  "Within 1 week",
  "Within 1 month",
  "Ongoing retainer / Flexible",
];

export const attachmentRules = {
  maxBytes: 10 * 1024 * 1024,
  extensions: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv", ".txt", ".png", ".jpg", ".jpeg"],
  label: "PDF, DOC(X), XLS(X), CSV, TXT or images · up to 10 MB",
};
