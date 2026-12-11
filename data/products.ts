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
  image: string;
  ogImage: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  designs?: ProductDesign[];
};

export const SITE_URL = 'https://dedicinfotech.com';

export const PRODUCTS: Product[] = [
  {
    slug: 'bookmyfestive',
    name: 'BookMyFestive',
    tagline: 'Book trusted wedding vendors in Tamil Nadu',
    description:
      'Festive event booking marketplace — get vendor quotes on WhatsApp and onboard suppliers digitally within minutes.',
    longDescription:
      'BookMyFestive is a full-stack festive and wedding vendor booking platform built by Dedic Infotech. Couples and families discover trusted vendors across Tamil Nadu, request WhatsApp quotes fast, and vendors get a digital channel to win more bookings without heavy sales ops.',
    category: 'Marketplace',
    features: [
      'Vendor discovery for weddings and festive events',
      'WhatsApp quote requests in minutes',
      'Digital onboarding for vendors',
      'Lead and inquiry workflows built for Tamil Nadu',
      'Mobile-friendly booking experience',
    ],
    tech: ['React', 'Node.js', 'SQL', 'WhatsApp integrations'],
    ctaUrl: 'https://bookmyfestive.com/',
    ctaLabel: 'Open BookMyFestive',
    image: '/bookmyfestive.webp',
    ogImage: '/bookmyfestive.webp',
    seoTitle: 'BookMyFestive — Wedding Vendor Booking Platform | Dedic Infotech',
    seoDescription:
      'BookMyFestive helps couples book trusted wedding and festive vendors in Tamil Nadu with fast WhatsApp quotes — built by Dedic Infotech.',
    keywords: [
      'BookMyFestive',
      'wedding vendor booking Tamil Nadu',
      'festive event marketplace',
      'WhatsApp vendor quotes',
    ],
  },
  {
    slug: 'customine',
    name: 'Customine',
    tagline: 'B2B inquiry-to-quote automation',
    description:
      'Custom B2B platform that streamlines client acquisition and reduces manual sales effort by automating the inquiry-to-quote flow.',
    longDescription:
      'Customine is a custom B2B solutions platform Dedic Infotech built to help teams win more inquiries with less manual sales work — from first contact to structured quotes.',
    category: 'B2B Platform',
    features: [
      'Inquiry capture and qualification',
      'Automated quote workflows',
      'Reduced manual sales follow-up',
      'Client-facing digital experience',
      'Built for B2B acquisition teams',
    ],
    tech: ['React', 'Node.js', 'Cloud'],
    ctaUrl: 'http://customine.in/',
    ctaLabel: 'Open Customine',
    image: '/customine.webp',
    ogImage: '/customine.webp',
    seoTitle: 'Customine — B2B Inquiry Platform | Dedic Infotech',
    seoDescription:
      'Customine is a B2B inquiry-to-quote platform built by Dedic Infotech to streamline client acquisition and cut manual sales effort.',
    keywords: ['Customine', 'B2B quote software', 'inquiry automation', 'Dedic Infotech'],
  },
  {
    slug: 'mugavaree',
    name: 'Mugavaree',
    tagline: 'Connect startups with creators',
    description:
      'Bilingual launch pad that introduces new tech products to the world — with creators who speak your customers’ language.',
    longDescription:
      'Mugavaree (also searched as Mugavari / முகவரி) is a Dedic Infotech initiative that connects tech startups with creators for product introductions, review videos, and launch briefs. Founders list products and briefs; approved creators publish introductions in Tamil and English.',
    category: 'Marketplace',
    features: [
      'Google sign-in for founders and creators',
      'Manual review before go-live',
      'Collaboration requests and published review videos',
      'Tamil + English first-class experience',
      'Public startup and creator profiles',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'next-intl'],
    ctaUrl: 'https://mugavaree.com/en',
    ctaLabel: 'Open Mugavaree',
    image: '/products/mugavaree.svg',
    ogImage: '/products/mugavaree.svg',
    seoTitle: 'Mugavaree — Connect Startups with Creators | Dedic Infotech',
    seoDescription:
      'Mugavaree (Mugavari) connects tech startups with creators for Tamil and English product introductions, briefs, and review videos.',
    keywords: [
      'Mugavaree',
      'Mugavari',
      'startup creator platform',
      'Tamil startup marketing',
      'product launch creators',
    ],
  },
  {
    slug: 'beetle-techworks',
    name: 'Beetle TechWorks',
    tagline: 'Enterprise AI accelerators',
    description:
      'Production-ready AI and automation foundations that help enterprises move from manual operations to autonomous digital workflows.',
    longDescription:
      'Beetle TechWorks is an enterprise AI accelerator brand built with Dedic Infotech engineering. It packages strategy-to-implementation accelerators for autonomous operations, secure cloud patterns, and measurable business outcomes.',
    category: 'Enterprise AI',
    features: [
      'Business-first AI implementations tied to KPIs',
      'Fixed-scope accelerator packages',
      'Enterprise-grade security and compliance patterns',
      'Automation and intelligent digital solutions',
      'Architecture partnership from strategy to delivery',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind', 'Cloud AI'],
    ctaUrl: 'https://beetletechworks.com',
    ctaLabel: 'Visit Beetle TechWorks',
    image: '/products/beetle-techworks.svg',
    ogImage: '/products/beetle-techworks.svg',
    seoTitle: 'Beetle TechWorks — Enterprise AI Accelerators | Dedic Infotech',
    seoDescription:
      'Beetle TechWorks delivers enterprise AI accelerators and autonomous-operations architectures built by Dedic Infotech.',
    keywords: [
      'Beetle TechWorks',
      'enterprise AI',
      'AI accelerators',
      'automation architecture',
    ],
  },
  {
    slug: 'chettinad-creation',
    name: 'Chettinad Creation',
    tagline: 'Heritage jewelry commerce & ops',
    description:
      'Full e-commerce storefront and operations dashboard for Chettinad Creations — catalog, orders, shipping, and brand experience.',
    longDescription:
      'Chettinad Creation is a custom commerce platform Dedic Infotech built for a heritage jewelry brand: customer-facing storefront, admin dashboard, payments, shipping workflows, and content for policies and product storytelling.',
    category: 'E-Commerce',
    features: [
      'Customer storefront with product catalog',
      'Admin dashboard for inventory and orders',
      'Shipping, returns, and policy workflows',
      'Payment-ready checkout experience',
      'Brand-aligned visual design',
    ],
    tech: ['React', 'AWS Amplify', 'AppSync', 'S3'],
    ctaUrl: 'https://www.chettinadcreations.com',
    ctaLabel: 'Visit Chettinad Creations',
    image: '/products/chettinad-creation.svg',
    ogImage: '/products/chettinad-creation.svg',
    seoTitle: 'Chettinad Creation — Jewelry E-Commerce Platform | Dedic Infotech',
    seoDescription:
      'Custom e-commerce and operations platform Dedic Infotech built for Chettinad Creations — catalog, checkout, and admin workflows.',
    keywords: [
      'Chettinad Creations',
      'jewelry ecommerce',
      'custom ecommerce platform',
      'Dedic Infotech portfolio',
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
    ctaUrl: 'https://dedicinfotech.tech',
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
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
