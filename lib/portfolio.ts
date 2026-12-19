export const siteUrl = 'https://elalimy.vercel.app';
export const profile = {
  name: 'Mohammed Mostafa Elalimy',
  title: 'Full-Stack Software Engineer',
  email: 'mohammed.m.elalimy@gmail.com',
  github: 'https://github.com/mohammedmelalimy',
  linkedin: 'https://www.linkedin.com/in/mohammed-elalimy-aa2556287/',
  cv: '/mohamedelalimy.pdf',
} as const;

export type ClientProject = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  screenshot: string;
  screenshotMobile: string;
  liveUrl: string;
  contributions: string[];
};

export const clientProjects: ClientProject[] = [
  {
    id: 'sapihive', index: '01', title: 'SapiHive',
    category: 'Corporate website · Workforce services',
    description: 'A bilingual website bringing five specialist workforce services together under one brand.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP'],
    screenshot: '/projects/sapihive-desktop.webp', screenshotMobile: '/projects/sapihive-mobile.webp',
    liveUrl: 'https://www.sapihive.com/en',
    contributions: ['Arabic and English service pages', 'Reusable components and responsive navigation', 'SEO metadata and scroll-driven motion'],
  },
  {
    id: 'aplus', index: '02', title: 'A Plus',
    category: 'E-commerce · Shopify',
    description: 'Custom storefront functionality for product discovery and a smoother shopping experience.',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    screenshot: '/projects/aplus-desktop.webp', screenshotMobile: '/projects/aplus-mobile.webp',
    liveUrl: 'https://aplusonlineshop.com/',
    contributions: ['Custom wishlist and cart interactions', 'Product and collection interfaces', 'Responsive storefront customization'],
  },
  {
    id: 'dermalyze', index: '03', title: 'Dermalyze',
    category: 'Healthcare technology · Corporate website',
    description: 'A product website connecting skin analysis technology, device discovery and business partnerships.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    screenshot: '/projects/dermalyze-desktop.webp', screenshotMobile: '/projects/dermalyze-mobile.webp',
    liveUrl: 'https://dermlyze.com/',
    contributions: ['Skin Analyzer product showcase', 'Partnership models and business inquiry form', 'Responsive Next.js website'],
  },
  {
    id: 'decoviamaison', index: '04', title: 'Decovia Maison',
    category: 'Luxury interiors · Shopify',
    description: 'An e-commerce experience showcasing curated furniture, Murano lighting and decorative art.',
    stack: ['Shopify', 'Liquid', 'JavaScript'],
    screenshot: '/projects/decoviamaison-desktop.webp', screenshotMobile: '/projects/decoviamaison-mobile.webp',
    liveUrl: 'https://decoviamaison.com/',
    contributions: ['Shopify storefront development and customization'],
  },
];

export const additionalClients = [
  { title: 'STRIVE', liveUrl: 'https://strive-realestate.com/' },
  { title: 'InMark', liveUrl: 'https://inmark-eg.com/' },
  { title: 'NutraMaxx', liveUrl: 'https://nutramaxxstore.com/' },
] as const;

export const stockflow = {
  title: 'StockFlow',
  category: 'Inventory Management SaaS',
  description: 'An inventory SaaS in development, starting with a deployed authentication and session-management foundation.',
  stack: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'TanStack Query'],
  liveUrl: 'https://stock-flow-iota-two.vercel.app/',
  github: 'https://github.com/mohammedmelalimy/StockFlow',
  caseStudy: '/projects/stockflow',
  implemented: [
    'Company registration, login and protected routes',
    'JWT sessions using HttpOnly cookies',
    'Refresh-token rotation, reuse detection and idempotent handling of concurrent refresh requests',
    'Session revocation, logout, OTP-based password recovery and password changes',
  ],
  planned: ['Inventory management features', 'Tenant-level resource authorization'],
} as const;

export const engineeringProjects = [
  {
    id: 'courses',
    title: 'Courses Management Platform',
    category: 'Backend project',
    description: 'An MVC backend for managing courses, lessons and enrollments.',
    details: ['REST API with JWT authentication', 'Request validation and pagination'],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/mohammedmelalimy/NTI-E-Learning',
    liveUrl: null,
  },
  {
    id: 'moshtari',
    title: 'Moshtari',
    category: 'E-commerce web application',
    description: 'A React storefront that consumes product APIs and implements a shopping journey.',
    details: ['JWT authentication and wishlist', 'Stripe test payments and React Query data fetching'],
    stack: ['React', 'Redux', 'React Query', 'Tailwind CSS', 'REST APIs'],
    github: null,
    liveUrl: 'https://moshtari.vercel.app',
  },
] as const;
