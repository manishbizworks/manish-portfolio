import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Finance' | 'Space Tech' | 'Business' | 'Leadership';
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string; // Used as the "Pillar" title
  period: string; // Used for "Focus Area" or similar
  description: string;
  highlights?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  stats?: string; // e.g., "₹130 Cr Investment"
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface BlogPost {
  id: string;
  title: string;
  readTime: string;
  category: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}