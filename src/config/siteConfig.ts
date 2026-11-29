/**
 * siteConfig.ts — Single source of truth for all V K Global contact details,
 * founder information, and asset paths.
 *
 * To update contact details before launch, edit ONLY this file.
 * All components import from here, so changes propagate automatically.
 */

export const contact = {
  /** Primary business email. */
  email: "mohan_pisharody@gmail.com",
  emailHref: "mailto:mohan_pisharody@gmail.com",

  /** Direct phone (Indian mobile). */
  phone: "+91 78381 85356",
  phoneHref: "tel:+917838185356",

  /** WhatsApp click-to-chat with pre-filled inquiry message. */
  whatsapp: "+91 78381 85356",
  whatsappHref:
    "https://wa.me/917838185356?text=Hello%20Mohana%2C%20I%20would%20like%20to%20discuss%20a%20data%20processing%20%2F%20market%20research%20project%20with%20V%20K%20Global.",

  /** LinkedIn — to be confirmed and added. */
  linkedin: null as string | null,

  /** Office location — to be confirmed. */
  location: null as string | null,
} as const;

export const founder = {
  name: "Mohana Krishnan",
  role: "Founder & Lead Consultant",
  initials: "MK",
  /** High-resolution portrait photograph (served from /public). */
  portraitSrc: "/images/founder-portrait.jpg",
  portraitAlt: "Mohana Krishnan — Founder & Lead Consultant, V K Global",
} as const;

export const brand = {
  name: "V K Global",
  wordmark: "V K GLOBAL",
  tagline: "Turning Complex Data Into Meaningful Insights.",
  positioning: "Data Processing · Market Research · Analytics",
} as const;
