export interface ServiceItem {
  num: string;
  name: string;
  desc: string;
}

export interface ProjectImages {
  col1_1: string;
  col1_2: string;
  col2: string;
}

export interface ProjectData {
  num: string;
  category: string;
  name: string;
  images: ProjectImages;
}

export interface PriceTier {
  service: string;
  price: string;
  timeframe: string;
  features: string[];
}

export interface HeroData {
  title: string;
  portraitImage: string;
  portraitSize: string;
  description: string;
  titleFontSize: string;
  titleFontFamily: string;
}

export interface AboutData {
  title: string;
  bio: string;
  moonImage: string;
  shapeImage: string;
  legoImage: string;
  groupImage: string;
}

export interface ContactData {
  title: string;
  bio: string;
  email: string;
  emailLabel: string;
  twitterUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
}

export interface PortfolioData {
  hero: HeroData;
  about: AboutData;
  services: ServiceItem[];
  projects: ProjectData[];
  pricing: PriceTier[];
  contact: ContactData;
}

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  hero: {
    title: "Hi, i'm Fatemeh",
    portraitImage: "/src/assets/fatemeh-transparent.png",
    portraitSize: "",
    description: "a 3d creator driven by crafting striking and unforgettable projects",
    titleFontSize: "",
    titleFontFamily: "inherit",
  },
  about: {
    title: "About me",
    bio: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!",
    moonImage: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png",
    shapeImage: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png",
    legoImage: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png",
    groupImage: "https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png",
  },
  services: [
    {
      num: '01',
      name: '3D Modeling',
      desc: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
    },
    {
      num: '02',
      name: 'Rendering',
      desc: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
    },
    {
      num: '03',
      name: 'Motion Design',
      desc: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
    },
    {
      num: '04',
      name: 'Branding',
      desc: 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
    },
    {
      num: '05',
      name: 'Web Design',
      desc: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
    },
  ],
  projects: [
    {
      num: '01',
      category: 'Client',
      name: 'Nextlevel Studio',
      images: {
        col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
        col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
        col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
      },
    },
    {
      num: '02',
      category: 'Personal',
      name: 'Aura Brand Identity',
      images: {
        col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
        col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
        col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
      },
    },
    {
      num: '03',
      category: 'Client',
      name: 'Solaris Digital',
      images: {
        col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
        col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
        col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
      },
    },
  ],
  pricing: [
    {
      service: '3D Modeling & Rendering',
      price: '$1,200+',
      timeframe: '5-7 business days',
      features: ['High-fidelity mesh creation', 'Photorealistic materials', '3 lighting directions', '3 revisions'],
    },
    {
      service: 'Motion Design & Animation',
      price: '$2,500+',
      timeframe: '10-14 business days',
      features: ['Dynamic motion storyboards', 'Full simulation (cloth/fluid)', 'Sound effects integration', 'Source files included'],
    },
    {
      service: 'Full Identity & Interactive Web',
      price: '$5,000+',
      timeframe: '3-4 weeks',
      features: ['Interactive 3D web structure', 'Branding & custom guidelines', 'Vite/Tailwind dev package', 'Priority support'],
    },
  ],
  contact: {
    title: "Let's Connect",
    bio: "fatemeh",
    email: "[EMAIL_ADDRESS]",
    emailLabel: "[EMAIL_ADDRESS]",
    twitterUrl: 'https://twitter.com',
    linkedinUrl: 'https://linkedin.com',
    instagramUrl: 'https://instagram.com',
  },
};

const STORAGE_KEY = 'portfolio_data_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to load portfolio data from localStorage:', e);
  }
  return INITIAL_PORTFOLIO_DATA;
}

export function savePortfolioData(data: PortfolioData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save portfolio data to localStorage:', e);
  }
}

export function resetPortfolioData(): PortfolioData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Failed to reset portfolio data:', e);
  }
  return INITIAL_PORTFOLIO_DATA;
}
