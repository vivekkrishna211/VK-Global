/**
 * Contact channels and enquiry form options.
 *
 * IMPORTANT: no phone numbers, email addresses, social accounts or physical
 * addresses have been invented. Every channel with `value: null` renders a
 * clearly marked "To be added" badge. Fill in `value` (and `href` where a
 * link applies) to activate the channel before launch.
 */
export interface ContactChannel {
  key: string;
  label: string;
  icon: string;
  value: string | null;
  href?: string;
  note?: string;
}

export const contactChannels: ContactChannel[] = [
  {
    key: "email",
    label: "Email",
    icon: "Mail",
    value: null,
    href: "mailto:",
    note: "For project enquiries and proposals",
  },
  {
    key: "phone",
    label: "Phone",
    icon: "Phone",
    value: null,
    href: "tel:",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: "MessageCircle",
    value: null,
    href: "https://wa.me/",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: "ExternalLink",
    value: null,
    href: "https://www.linkedin.com/",
  },
  {
    key: "location",
    label: "Location",
    icon: "MapPin",
    value: null,
    note: "Serving clients across markets and time zones",
  },
];

export const serviceOptions = [
  "Data Processing & Operations Management",
  "Market Research Data Processing",
  "Statistical Analysis & Tabulation",
  "Data Quality Assurance",
  "Project & Operations Management",
  "Process Improvement & SOP Development",
  "General enquiry",
];

export const timelineOptions = [
  "Immediate",
  "Within 1 month",
  "1–3 months",
  "Flexible / not sure",
];

export const attachmentRules = {
  maxBytes: 10 * 1024 * 1024,
  extensions: [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv", ".txt", ".png", ".jpg", ".jpeg"],
  label: "PDF, DOC(X), XLS(X), CSV, TXT or images · up to 10 MB",
};

export const formNotConfiguredNote =
  "Form delivery is not yet connected on this site. Your enquiry details are validated and ready — send them through your email client or copy them to the clipboard. Once a form backend (e.g. Formspree, Netlify Forms or your own API) is configured, submissions will be delivered automatically.";
