import { 
  Lightbulb, 
  TrendingUp, 
  Sun, 
  Users, 
  Mic, 
  Target, 
  Linkedin, 
  Instagram, 
  Mail,
  Rocket,
  Globe,
  Briefcase,
  Zap,
  BarChart3,
  Search,
  Cpu
} from 'lucide-react';
import { NavItem, Skill, ExperienceItem, ProjectItem, AchievementItem, SocialLink, ServiceItem, BlogPost } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: 'hero' },
  { label: 'About', href: 'about' },
  { label: 'Journey', href: 'experience' },
  { label: 'Services', href: 'services' },
  { label: 'Projects', href: 'projects' },
  { label: 'Contact', href: 'contact' },
];

export const SKILLS: Skill[] = [
  { 
    name: 'Financial Analysis', 
    level: 95, 
    category: 'Finance',
    description: 'Advanced market modeling and risk assessment.'
  },
  { 
    name: 'Options Trading', 
    level: 90, 
    category: 'Finance',
    description: 'Proprietary strategies and volatility management.'
  },
  { 
    name: 'Business Strategy', 
    level: 88, 
    category: 'Business',
    description: 'Scalable venture planning and execution.'
  },
  { 
    name: 'Space Technology', 
    level: 85, 
    category: 'Space Tech',
    description: 'Asteroid mining logistics and satellite infrastructure.'
  },
  { 
    name: 'Project Management', 
    level: 92, 
    category: 'Leadership',
    description: 'Large-scale infrastructure and tech implementation.'
  },
  { 
    name: 'Leadership', 
    level: 89, 
    category: 'Leadership',
    description: 'Guiding cross-functional teams towards visionary goals.'
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'journey-1',
    role: 'NSS Member & Visionary',
    company: 'Space Technology Passion',
    period: 'Exploration & Research',
    description: 'Active participant in NASA projects and member of the National Space Society (NSS). Deeply focused on the commercialization of space, specifically asteroid mining supply chains and satellite infrastructure.',
    highlights: [
      'NASA Project Participant',
      'Researching Asteroid Mining logistics',
      'Developing Space Commerce frameworks'
    ]
  },
  {
    id: 'journey-2',
    role: 'Trading Expert',
    company: 'Financial Markets',
    period: '7+ Years Experience',
    description: 'Over seven years of consistent profitability in financial markets. Specialized in options trading, utilizing proprietary strategies for risk management and portfolio optimization in volatile conditions.',
    highlights: [
      '7+ Years in Options Trading',
      'Proprietary Risk Management Systems',
      'Consistent Market Alpha Generation'
    ]
  },
  {
    id: 'journey-3',
    role: 'Founder & Builder',
    company: 'Entrepreneurial Vision',
    period: 'Innovation & Scale',
    description: 'Building scalable ventures that solve real-world problems. From sustainable energy solutions to space tech logistics, the focus is on driving positive change through strategic business execution.',
    highlights: [
      'Junior MBA in Finance',
      'Founder of Renew Ring',
      'Ethanol Plant Development'
    ]
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Space Tech Consulting',
    description: 'Strategic advisory for aerospace ventures, mission planning, regulatory guidance, and investment analysis for the new space economy.',
    icon: Rocket
  },
  {
    id: 'srv-2',
    title: 'Sustainable Energy',
    description: 'End-to-end planning for renewable energy and ethanol projects, including plant design, efficiency assessment, and implementation.',
    icon: Sun
  },
  {
    id: 'srv-3',
    title: 'Financial Analysis',
    description: 'Expert options trading strategies, portfolio risk management, and deep-dive market research for high-net-worth growth.',
    icon: BarChart3
  },
  {
    id: 'srv-4',
    title: 'Venture Development',
    description: 'Comprehensive startup creation support: business modeling, scaling strategies, funding roadmaps, and team architecture.',
    icon: Lightbulb
  },
  {
    id: 'srv-5',
    title: 'Strategic Partnerships',
    description: 'Forging high-value connections across technology, energy, and finance sectors to accelerate business growth.',
    icon: Users
  },
  {
    id: 'srv-6',
    title: 'Innovation Consulting',
    description: 'Digital transformation frameworks and future-planning strategies to keep enterprises ahead of technological disruptions.',
    icon: Cpu
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Ethanol Production Plant',
    category: 'Sustainable Energy',
    description: 'A massive 50 KLPD production facility utilizing advanced technology for process monitoring and efficiency systems.',
    imageUrl: 'https://picsum.photos/seed/ethanol/800/600',
    tags: ['Industrial Infrastructure', 'Green Energy'],
    stats: '₹130 Cr Investment'
  },
  {
    id: 'proj-2',
    title: 'Asteroid Mining Logistics',
    category: 'Space Technology',
    description: 'Developing supply chain management systems and AI-powered resource allocation models for future space logistics.',
    imageUrl: 'https://picsum.photos/seed/asteroid/800/600',
    tags: ['Deep Tech', 'AI', 'Supply Chain'],
    stats: 'Future Tech'
  },
  {
    id: 'proj-3',
    title: 'Renew Ring',
    category: 'Solar Tech',
    description: 'A comprehensive solar EPC platform providing asset monitoring, subsidy assistance, and 24/7 support for residential adoption.',
    imageUrl: 'https://picsum.photos/seed/solarpanel/800/600',
    tags: ['B2C Platform', 'Solar EPC'],
    stats: '30% Cost Reduction'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  { id: 'b1', title: 'Future of Space Technology', readTime: '8 min read', category: 'Space Tech' },
  { id: 'b2', title: 'Sustainable Energy Revolution', readTime: '6 min read', category: 'Energy' },
  { id: 'b3', title: 'Options Trading Strategies', readTime: '10 min read', category: 'Finance' },
  { id: 'b4', title: 'NASA Projects & Innovation', readTime: '9 min read', category: 'Space Tech' },
  { id: 'b5', title: 'Ethanol Industry Investment', readTime: '8 min read', category: 'Energy' },
  { id: 'b6', title: 'Psychology of Options Trading', readTime: '7 min read', category: 'Finance' },
  { id: 'b7', title: 'New Space Economy', readTime: '10 min read', category: 'Space Tech' },
  { id: 'b8', title: 'Renewable Energy Trends', readTime: '8 min read', category: 'Energy' },
  { id: 'b9', title: 'Startup Funding Strategies', readTime: '9 min read', category: 'Business' },
  { id: 'b10', title: 'Navigating Market Volatility', readTime: '7 min read', category: 'Finance' },
  { id: 'b11', title: 'Innovation Mindset', readTime: '6 min read', category: 'Business' },
  { id: 'b12', title: 'Future of Energy', readTime: '8 min read', category: 'Energy' },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'NASA Project',
    description: 'Selected for elite space tech initiatives.',
    icon: Rocket
  },
  {
    id: 'ach-2',
    title: 'Business Leader',
    description: 'Managing multi-crore industrial ventures.',
    icon: Briefcase
  },
  {
    id: 'ach-3',
    title: 'Global Vision',
    description: 'Pioneering international space commerce.',
    icon: Globe
  },
  {
    id: 'ach-4',
    title: 'Social Impact',
    description: 'Employment via sustainable energy projects.',
    icon: Users
  }
];

export const SOCIALS: SocialLink[] = [
  { platform: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
  { platform: 'Instagram', url: 'https://instagram.com', icon: Instagram },
  { platform: 'Email', url: 'mailto:manishbizworks@gmail.com', icon: Mail },
];