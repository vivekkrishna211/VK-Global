/**
 * siteConfig.ts: Single source of truth for Mohana Krishnan's personal portfolio
 * contact details, credentials, verified organization logos, and asset paths.
 */

export const contact = {
  /** Primary email address. */
  email: "mohan_pisharody@gmail.com",
  emailHref: "mailto:mohan_pisharody@gmail.com",

  /** Direct phone & WhatsApp number. */
  phone: "+91 78381 85356",
  phoneHref: "tel:+917838185356",

  /** WhatsApp click-to-chat with pre-filled inquiry message. */
  whatsapp: "+91 78381 85356",
  whatsappHref:
    "https://wa.me/917838185356?text=Hello%20Mohana%2C%20I%20would%20like%20to%20discuss%20a%20data%20processing%20%2F%20market%20research%20project.",

  /** LinkedIn profile URL. */
  linkedin: "https://www.linkedin.com/in/mohan-pisharody-0731782b9/",
  linkedinDisplay: "linkedin.com/in/mohan-pisharody-0731782b9",

  /** Current base location. */
  location: "Hyderabad, Telangana, India",
} as const;

export const profile = {
  name: "Mohana Krishnan",
  wordmark: "MOHANA KRISHNAN",
  initials: "MK",
  title: "Data Operations & Market Research Specialist",
  subtitle: "Independent Data Operations & Market Research Consultant",
  tagline: "Turning Complex Data Into Meaningful Insights.",
  supportingTagline: "Precision in Data. Confidence in Decisions.",
  positioning: "Data Processing · Market Research · Statistical Analysis",
  /** High-resolution portrait photograph (served from /public). */
  portraitSrc: "/images/founder-portrait.jpg",
  portraitAlt: "Mohana Krishnan | Data Operations & Market Research Specialist",
  education: [
    {
      degree: "Master's Degree, Information Science / Studies",
      institution: "Aptech",
      logoSrc: "/images/logos/aptech.png",
      logoAlt: "Aptech logo",
    },
    {
      degree: "Master of Business Administration (MBA), Marketing",
      institution: "Sikkim Manipal University",
      logoSrc: "/images/logos/smu.png",
      logoAlt: "Sikkim Manipal University logo",
    },
  ],
} as const;

export const verifiedLogos = [
  {
    id: "toluna",
    name: "Toluna",
    src: "/images/logos/toluna.png",
    alt: "Toluna logo",
  },
  {
    id: "metrixlab",
    name: "MetrixLab",
    src: "/images/logos/metrixlab.png",
    alt: "MetrixLab logo",
  },
  {
    id: "wns",
    name: "WNS Global Services",
    src: "/images/logos/wns.png",
    alt: "WNS Global Services logo",
  },
  {
    id: "markettools",
    name: "MarketTools",
    src: "/images/logos/markettools.png",
    alt: "MarketTools Research logo",
  },
  {
    id: "kantar",
    name: "Kantar",
    src: "/images/logos/kantar.png",
    alt: "Kantar logo",
  },
] as const;

export const navSections = [
  { label: "Home", id: "home", href: "#home" },
  { label: "About Me", id: "about", href: "#about" },
  { label: "Services", id: "services", href: "#services" },
  { label: "Expertise", id: "expertise", href: "#expertise" },
  { label: "Portfolio", id: "portfolio", href: "#portfolio" },
  { label: "Experience", id: "experience", href: "#experience" },
  { label: "Contact", id: "contact", href: "#contact" },
] as const;
