export const company = {
  name: "Insight Buzz",
  url: "https://www.insightbuzz.ai",
  copyrightYear: 2026,
  email: "support@insightbuzz.in",
  phone: "+91 9971933677",
  // Used in tel: links, so no spaces.
  telephone: "+919971933677",
  locations: "Delhi, Mumbai",
  tagline: "Enterprise AI, communication and adtech, under one roof.",
  about:
    "Driven by insight and energized by the buzz of the digital world, we are a diverse team passionate about all things digital. We help organizations define their goals and bring our expertise in Media, Communication, and Technology to life.",
};

/** Shown in the footer and listed as the company's profiles for search engines. */
export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/insightbuzz/" },
  { name: "Instagram", href: "https://www.instagram.com/insight.buzzz/" },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61591454266873" },
  { name: "X", href: "https://x.com/Insightbuzzz" },
] as const;

export const navigation = [
  ["About", "#about"],
  ["Why us", "#why-us"],
  ["Solutions", "#solutions"],
  ["Contact", "#contact"],
] as const;

export const policies = [
  ["Cookies Policy", "https://www.insightbuzz.in/cookies.html"],
  ["Privacy Policy", "https://www.insightbuzz.in/privacy.html"],
  ["Terms & Conditions", "https://www.insightbuzz.in/termsCondition.html"],
] as const;

export const solutions = [
  {
    id: "enterprise-ai",
    /** The discipline from the About copy ("Media, Communication, and Technology") this platform carries. */
    discipline: "Technology",
    category: "Enterprise AI Solutions",
    pillar: "Intelligence",
    product: "EnterpriseAI",
    status: "In development",
    headline: "Transform enterprise data into intelligence.",
    short: "Bring clarity to complexity.",
    description:
      "Connect your business data with AI to uncover insights, generate clear reports and make informed decisions.",
    image: "/media/new-enterprise.png",
    alt: "EnterpriseAI: enterprise data, conversational insights and AI illustration",
    showcase: {
      title: "Enterprise AI",
      subtitle: "Transform enterprise data into intelligence.",
      body: "Now talk to your data and bring clarity to complexity. Make every decision count.",
      // Right-hand crop that keeps the artwork but leaves out the baked-in copy.
      crop: "4 / 5",
    },
    offerings: [
      "AI Agents",
      "Enterprise Chatbots",
      "Business Intelligence",
      "Knowledge & RAG",
      "Workflow Automation",
      "Document Intelligence",
    ],
    href: null,
    // Shown in the "in development" dialog while there is no live product to link to.
    preview: { title: "Intelligence in the making.", need: "enterprise AI" },
  },
  {
    id: "communication",
    discipline: "Communication",
    category: "Communication Solutions",
    pillar: "Conversation",
    product: "BuzzConnect",
    status: "In development",
    headline: "One platform. Every conversation.",
    short: "Make every conversation count.",
    description:
      "Plan, launch and manage multichannel campaigns through one connected platform, from setup to reporting.",
    image: "/media/new-communication.png",
    alt: "BuzzConnect communication technology with messaging, voice and RCS illustration",
    showcase: {
      title: "Communication Tech",
      subtitle: "One platform. Every conversation.",
      body: "Manage messaging, voice and AI-powered communication through BuzzConnect.",
      crop: "4 / 5",
    },
    offerings: [
      "SMS / Voice",
      "Cloud Telephony",
      "WhatsApp Business",
      "TTS / STT",
      "RCS",
      "AI Chatbot / Agents",
    ],
    href: null,
    preview: { title: "Conversations in the making.", need: "messaging and voice" },
  },
  {
    id: "adtech",
    discipline: "Media",
    category: "Adtech Solutions",
    pillar: "Reach",
    product: "BuzzServe",
    status: "Live",
    headline: "Technology that connects brands with audiences.",
    short: "Reach the right audience.",
    description:
      "Bring media planning and campaign data together to track performance, refine targeting and guide your next move.",
    image: "/media/new-ad-tech.png",
    alt: "Adtech illustration bringing digital advertising, connected TV and transit media together",
    showcase: {
      title: "Adtech",
      subtitle: "Technology that connects brands with audiences.",
      body: "Manage campaigns across programmatic, OTT, CTV, digital marketing, transit media, DOOH, OOH and more.",
      crop: "11 / 12",
    },
    offerings: [
      "OTT & CTV",
      "Programmatic",
      "TV / Radio",
      "Digital Advertising",
      "DOOH & OOH",
      "Transit Media",
    ],
    href: "https://buzzserve.ai/",
    preview: null,
  },
] as const;

/** Differentiators are drawn only from facts already on the site. */
export const differentiators = [
  {
    icon: "layers",
    title: "Three disciplines, one team",
    text: "AI, communication and advertising planned together, so data, conversations and reach inform each other.",
  },
  {
    icon: "build",
    title: "Products we build and run",
    text: "BuzzConnect and BuzzServe are our own platforms, so you work with the people who maintain the technology.",
  },
  {
    icon: "target",
    title: "Goals first, tools second",
    text: "We start from your business objectives and bring in the channels and technology that serve them.",
  },
] as const;

/** `scale` optically balances logos whose mark sits in a different amount of whitespace.
 *  `dark` marks logos with a dark-mode variant in /partners/dark: no white
 *  backdrop, with dark ink lightened to read on the dark background. */
export const partners = [
  { name: "Microsoft", file: "microsoft", scale: 1.05, dark: true },
  { name: "Jio" , file: "jio-2", scale: 1.15 },
  { name: "Meta", file: "meta-2", scale: 1.5, dark: true },
  { name: "Amazon Prime", file: "amazon-prime-2", scale: 0.93 },
  { name: "JioHotstar", file: "jio-hotstar-3", scale: 1.15 },
  { name: "RailTel", file: "railtel-4", scale: 1.25, dark: true },
  { name: "IRCTC", file: "irctc-3", scale: 1.3, dark: true },
  { name: "Paytm", file: "paytm-3", scale: 2.0 , dark: true },
  { name: "AWS", file: "aws", scale: 1.10, dark: true },
  { name: "Google", file: "google", scale: 1.1 },
] as const;

export const statistics = [
  ["4.9", "Ratings Achieved"],
  ["100+", "Solutions Delivered"],
  ["50+", "Satisfied Clients"],
  ["10+", "Countries Served"],
] as const;

/** Add real, approved case studies here; the section renders only when non-empty. */
export const caseStudies: readonly {
  client: string;
  title: string;
  summary: string;
  href?: string;
}[] = [];

export const interests = [
  "Enterprise AI",
  "Communication (BuzzConnect)",
  "Adtech (BuzzServe)",
  "Something else",
] as const;
