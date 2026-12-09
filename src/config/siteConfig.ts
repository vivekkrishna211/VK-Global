/**
 * siteConfig.ts: Single source of truth for VK Global (led by Mohana Krishnan)
 * brand details, contact channels, credentials, verified logos, and asset paths.
 */

export const brand = {
  companyName: "VK Global",
  wordmark: "VK GLOBAL",
  ledBy: "Led by Mohana Krishnan",
  runBy: "Run by Mohana Krishnan",
  logoSrc: "/images/vk-global-logo.png",
  logoAlt: "VK Global logo",
  positioningStatement:
    "VK Global is a specialized data operations, market research, and analytics consultancy founded and run by Mohana Krishnan, bringing 18+ years of high-caliber corporate expertise directly to clients.",
} as const;

export const contact = {
  /** Primary email address. */
  email: "mohanparli123@gmail.com",
  emailHref: "mailto:mohanparli123@gmail.com",
  gmailComposeHref:
    "https://mail.google.com/mail/?view=inbox&compose=new&to=mohanparli123@gmail.com&su=Project%20Enquiry%20-%20VK%20Global&body=Hello%20Mohana%20Krishnan%2C%0A%0A",

  /** Direct phone & WhatsApp number. */
  phone: "+91 78381 85356",
  phoneHref: "tel:+917838185356",

  /** WhatsApp click-to-chat with pre-filled inquiry message. */
  whatsapp: "+91 78381 85356",
  whatsappHref:
    "https://wa.me/917838185356?text=Hello%20Mohana%2C%20I%20would%20like%20to%20discuss%20a%20data%20processing%20%2F%20market%20research%20project%20with%20VK%20Global.",

  /** LinkedIn profile URL. */
  linkedin: "https://www.linkedin.com/in/mohan-pisharody-0731782b9/",
  linkedinDisplay: "linkedin.com/in/mohan-pisharody-0731782b9",

  /** Current base location. */
  location: "Hyderabad, Telangana, India",
} as const;

export const profile = {
  name: "Mohana Krishnan",
  alternateName: "Mohan Pisharody",
  fullNameWithAlias: "Mohana Krishnan (Mohan Pisharody)",
  wordmark: "MOHANA KRISHNAN",
  initials: "VK",
  title: "Founder & Principal Consultant | Data Operations & Market Research Specialist",
  captionTitle: "Founder & Lead Consultant, VK Global",
  tagline: "Turning Complex Data Into Meaningful Insights.",
  supportingTagline: "Precision in Data. Confidence in Decisions.",
  positioning: "Data Processing · Market Research · Statistical Analysis",
  /** High-resolution portrait photograph (served from /public). */
  portraitSrc: "/images/founder-portrait.png",
  portraitAlt: "Mohana Krishnan, Founder & Lead Consultant, VK Global",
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
