export type ProductDesign = {
  slug: string;
  name: string;
  niche: string;
  description: string;
  image: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
  features: string[];
  tech: string[];
  ctaUrl: string;
  ctaLabel: string;
  /** Google Play listing, when the product has an Android app. */
  playStoreUrl?: string;
  image: string;
  ogImage: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  designs?: ProductDesign[];
};

export type ClientDeliverable = {
  name: string;
  description: string;
  url: string;
  image: string;
  /** The client we built it for, when it differs from the site's own brand. */
  client?: string;
  /** Google Play listing for the companion Android app. */
  playStoreUrl?: string;
};

export const SITE_URL = 'https://dedicinfotech.com';

/** Owned products and platforms by Dedic Infotech */
export const PRODUCTS: Product[] = [
  {
    slug: 'bookmyfestive',
    name: 'BookMyFestive',
    tagline: 'Book trusted wedding vendors in Tamil Nadu',
    description:
      'Festive event booking marketplace — get vendor quotes on WhatsApp and onboard suppliers digitally within minutes.',
    longDescription:
      'BookMyFestive is Dedic Infotech’s festive and wedding vendor booking platform. Couples and families discover trusted vendors across Tamil Nadu, request WhatsApp quotes fast, and vendors get a digital channel to win more bookings without heavy sales ops.',
    category: 'Marketplace',
    features: [
      'Vendor discovery for weddings and festive events',
      'WhatsApp quote requests in minutes',
      'Digital onboarding for vendors',
      'Lead and inquiry workflows built for Tamil Nadu',
      'Android app on Google Play',
    ],
    tech: ['React', 'Node.js', 'SQL', 'WhatsApp integrations'],
    ctaUrl: 'https://bookmyfestive.com/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dedicinfotech.bookmyfestivemobile',
    ctaLabel: 'Open BookMyFestive',
    image: '/bookmyfestive.webp',
    ogImage: '/bookmyfestive.webp',
    seoTitle: 'BookMyFestive — Wedding Vendor Booking Platform | Dedic Infotech',
    seoDescription:
      'BookMyFestive helps couples book trusted wedding and festive vendors in Tamil Nadu with fast WhatsApp quotes — a Dedic Infotech product.',
    keywords: [
      'BookMyFestive',
      'wedding vendor booking Tamil Nadu',
      'festive event marketplace',
      'WhatsApp vendor quotes',
    ],
  },
  {
    slug: 'ddesk',
    name: 'DDesk',
    tagline: 'AI software delivery desk',
    description:
      'AI software delivery desk with specialized employees, human gates, and isolated sandboxes for reliable product delivery.',
    longDescription:
      'DDesk coordinates specialized AI employees and pluggable coding engines behind human approval gates. Teams get a delivery desk for issues, guided setup, analytics, and production-oriented workflows — without losing control.',
    category: 'AI',
    features: [
      'Specialized AI employees for delivery tasks',
      'Human gates before risky actions',
      'Isolated sandboxes for safe execution',
      'Org settings, machine API keys, and support pipeline',
      'Dashboard, docs, pricing, and analytics',
    ],
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Turbo monorepo'],
    ctaUrl: 'https://ddeskai.com',
    ctaLabel: 'Open DDesk',
    image: '/products/ddesk.svg',
    ogImage: '/products/ddesk.svg',
    seoTitle: 'DDesk — AI Software Delivery Desk | Dedic Infotech',
    seoDescription:
      'DDesk is Dedic Infotech’s AI software delivery desk: specialized employees, human gates, and isolated sandboxes for shipping software.',
    keywords: [
      'DDesk',
      'AI software delivery',
      'AI employees',
      'software delivery desk',
    ],
  },
  {
    slug: 'dflow',
    name: 'DFlow',
    tagline: 'Create once. Publish everywhere.',
    description:
      'AI-powered social publishing — write, schedule, and publish to LinkedIn, YouTube, Instagram, Facebook, Threads, and X.',
    longDescription:
      'DFlow is Dedic Infotech’s social publishing product: a private dashboard to create content with AI assistance, schedule in IST-aware calendars, and publish through official platform APIs with retries and history.',
    category: 'SaaS',
    features: [
      'Multi-platform publishing (LinkedIn, YouTube, Instagram, Facebook, Threads, X)',
      'AI content generation with Gemini',
      'Calendar scheduling with UTC storage and IST display',
      'Media uploads and publish history',
      'Google sign-in and private workspaces',
    ],
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ'],
    ctaUrl: 'https://dflow.dsitesai.com',
    ctaLabel: 'Open DFlow',
    image: '/products/dflow.svg',
    ogImage: '/products/dflow.svg',
    seoTitle: 'DFlow — Social Media Scheduler & Publisher | Dedic Infotech',
    seoDescription:
      'DFlow lets you create once and publish everywhere — AI-assisted social scheduling for LinkedIn, YouTube, Instagram, Facebook, Threads, and X.',
    keywords: [
      'DFlow',
      'social media scheduler',
      'multi platform publishing',
      'AI content automation',
    ],
  },
  {
    slug: 'dsitesai',
    name: 'DSitesAI',
    tagline: 'AI website builder for Indian businesses',
    description:
      'Get online in minutes, not months — AI site generation, visual editing, e-commerce, and templates for shops, clinics, and schools.',
    longDescription:
      'DSitesAI is Dedic Infotech’s AI website builder built for Indian businesses. Describe your business, generate a multi-page site, customize visually, publish on a subdomain or custom domain, and grow with payments, WhatsApp, SEO, and marketing tools.',
    category: 'Website Builder',
    features: [
      'AI website generation from a plain-language brief',
      'Visual page editor and theme customizer',
      'E-commerce with GST-aware Indian workflows',
      'SEO tools, analytics, and email marketing',
      'Industry templates for schools, clinics, shops, and more',
    ],
    tech: ['PHP', 'MySQL', 'AI generation', 'Static site output'],
    ctaUrl: 'https://dsitesai.com',
    ctaLabel: 'Open DSitesAI',
    image: '/products/dsitesai.svg',
    ogImage: '/products/dsitesai.svg',
    seoTitle: 'DSitesAI — AI Website Builder for Indian Businesses | Dedic Infotech',
    seoDescription:
      'DSitesAI helps Indian shops, clinics, schools, and startups launch real websites with AI — then grow with payments, WhatsApp, and custom domains.',
    keywords: [
      'DSitesAI',
      'AI website builder India',
      'website builder for shops',
      'school website builder',
      'clinic website India',
    ],
    designs: [
      {
        slug: 'kinder',
        name: 'Kinder School',
        niche: 'Education',
        description: 'Warm early-learning school site with admissions-focused layout.',
        image: '/products/dsitesai/kinder.svg',
      },
      {
        slug: 'hospital',
        name: 'Care Hospital',
        niche: 'Healthcare',
        description: 'Clinic and hospital presence with services and contact clarity.',
        image: '/products/dsitesai/hospital.svg',
      },
      {
        slug: 'wedding-planner',
        name: 'Wedding Planner',
        niche: 'Events',
        description: 'Event and wedding planner showcase with enquiry CTAs.',
        image: '/products/dsitesai/wedding-planner.svg',
      },
      {
        slug: 'catalyst-studio',
        name: 'Catalyst Studio',
        niche: 'Creative',
        description: 'Creative studio portfolio with bold visual hierarchy.',
        image: '/products/dsitesai/catalyst-studio.svg',
      },
      {
        slug: 'hopebridge-ngo',
        name: 'Hopebridge NGO',
        niche: 'Nonprofit',
        description: 'Mission-led NGO site for stories, programs, and donations.',
        image: '/products/dsitesai/hopebridge-ngo.svg',
      },
      {
        slug: 'botique',
        name: 'Boutique Store',
        niche: 'Fashion',
        description: 'Fashion and lifestyle storefront template for product discovery.',
        image: '/products/dsitesai/botique.svg',
      },
      {
        slug: 'e-commerce',
        name: 'Modern Shop',
        niche: 'E-Commerce',
        description: 'General e-commerce template for catalog, cart, and checkout flows.',
        image: '/products/dsitesai/e-commerce.svg',
      },
      {
        slug: 'artistry-creative',
        name: 'Artistry Creative',
        niche: 'Agency',
        description: 'Agency and creative services template with case-study sections.',
        image: '/products/dsitesai/artistry-creative.svg',
      },
      {
        slug: 'my-school',
        name: 'School Campus',
        niche: 'Education',
        description: 'School overview, gallery, and admissions-ready information architecture.',
        image: '/products/dsitesai/my-school.svg',
      },
    ],
  },
  {
    slug: 'mugavaree',
    name: 'Mugavaree',
    tagline: 'Connect tech startups with creators',
    description:
      'Matches tech startups with creators for product reviews, launch briefs, and bilingual Tamil–English introductions.',
    longDescription:
      'Mugavaree (முகவரி, also Mugavari) is Dedic Infotech’s startup–creator platform. Startups list their product and get matched with creators for reviews, launch briefs, and bilingual introductions in Tamil and English, while creators find products worth covering.',
    category: 'Platform',
    features: [
      'Startup and creator matching',
      'Product reviews and launch briefs',
      'Bilingual Tamil and English introductions',
      'Startup listings and creator sign-up',
    ],
    tech: ['Next.js', 'React', 'Node.js'],
    ctaUrl: 'https://mugavaree.com/en',
    ctaLabel: 'Open Mugavaree',
    image: '/products/mugavaree.svg',
    ogImage: '/products/mugavaree.svg',
    seoTitle: 'Mugavaree — Connect Startups with Creators | Dedic Infotech',
    seoDescription:
      'Mugavaree matches tech startups with creators for product reviews, launch briefs, and bilingual Tamil–English introductions — a Dedic Infotech product.',
    keywords: ['Mugavaree', 'Mugavari', 'முகவரி', 'startup creator platform', 'product launch creators Tamil'],
  },
];

/** Client websites and platforms we delivered (not Dedic-owned products) */
export const CLIENT_DELIVERABLES: ClientDeliverable[] = [
  {
    name: 'Customine',
    description:
      'B2B inquiry-to-quote platform we built for a client to streamline acquisition and cut manual sales effort.',
    url: 'http://customine.in/',
    image: '/customine.webp',
  },
  {
    name: 'QuickSchool',
    description:
      'Cloud-based school management system for admissions, academics, fee collection, transport, and parent communication — built for Technosolve.',
    url: 'https://quickschool.in',
    image: '/products/quickschool.svg',
    client: 'Technosolve',
  },
  {
    name: 'QuickIDCards',
    description:
      'Website and Android app for smart ID cards and ID-based automation for schools and colleges — QR transport tracking, RFID attendance, and library barcodes — built for Technosolve.',
    url: 'https://www.quickidcards.in/',
    image: '/products/quickidcards.svg',
    client: 'Technosolve',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.quickidcards.quickidapp',
  },
  {
    name: 'Beetle TechWorks',
    description:
      'Enterprise AI accelerator site and delivery foundations we built for an AI consulting brand.',
    url: 'https://beetletechworks.com',
    image: '/products/beetle-techworks.svg',
  },
  {
    name: 'Chettinad Creation',
    description:
      'Heritage jewelry e-commerce storefront and operations dashboard delivered for the brand.',
    url: 'https://www.chettinadcreations.com',
    image: '/products/chettinad-creation.svg',
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
