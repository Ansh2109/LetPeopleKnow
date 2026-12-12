import { CommunityNiche } from '../types';
import { SITE_CONFIG } from '../config/site';
import { EDITORIAL_IMAGES } from './categories';

/**
 * The 6 Official LPK Community Niches — WhatsApp Community Groups & Instagram Drops.
 * Update individual `whatsappGroupUrl` and `instagramUrl` values once official invite URLs are ready.
 */
export const LPK_NICHES: CommunityNiche[] = [
  {
    id: 'niche-ai-tech',
    slug: 'ai-and-tech',
    indexLabel: '01',
    title: 'AI & Tech',
    subtitle: 'Models, Agents & Future Tools',
    description:
      'Breakdowns of emerging AI releases, developer workflows, automation pipelines, and practical technology explainers curated without hype.',
    highlights: ['Weekly AI Tool Drops', 'Agent & Prompt Breakdowns', 'Tech Architecture Notes'],
    posterMotif: 'crosshair-axis',
    coverImage: EDITORIAL_IMAGES.automationMatrix,
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'ai-technology',
  },
  {
    id: 'niche-finance',
    slug: 'finance',
    indexLabel: '02',
    title: 'Finance',
    subtitle: 'Markets, Economics & Money Clarity',
    description:
      'Clear, grounded explanations of financial systems, unit economics, personal capital decisions, and global market shifts.',
    highlights: ['Unit Economics Teardowns', 'Market Shift Explainers', 'Financial Mental Models'],
    posterMotif: 'grid-lines',
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'finance-facts',
  },
  {
    id: 'niche-facts-awareness',
    slug: 'facts-and-awareness',
    indexLabel: '03',
    title: 'Facts & Awareness',
    subtitle: 'Verified Signal & Everyday Insight',
    description:
      'High-signal facts, digital literacy, consumer awareness, and sharp myth-busting stories built to keep curious minds ahead.',
    highlights: ['Verified Signal Briefs', 'Digital & Tech Awareness', 'Visual Fact Carousels'],
    posterMotif: 'concentric-rings',
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'research-learning',
  },
  {
    id: 'niche-case-studies',
    slug: 'case-studies',
    indexLabel: '04',
    title: 'Case Studies',
    subtitle: 'Deep Deconstructions of What Works',
    description:
      'Step-by-step analyses of standout products, viral campaigns, turnaround stories, and design decisions worth studying.',
    highlights: ['Product Growth Dissections', 'Failure & Turnaround Lessons', 'Campaign Forensics'],
    posterMotif: 'stepped-frame',
    coverImage: EDITORIAL_IMAGES.websiteSpatial,
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'carousel-prompts',
  },
  {
    id: 'niche-game-glossary',
    slug: 'game-glossary',
    indexLabel: '05',
    title: 'Game Glossary',
    subtitle: 'Gaming Worlds, Lore & Industry Craft',
    description:
      'Interactive terminology, game design mechanics, studio craft, esports culture, and visual storytelling inside modern gaming.',
    highlights: ['Game Design Mechanics', 'Studio & Engine Craft', 'Interactive Glossary Drops'],
    posterMotif: 'diagonal-slash',
    coverImage: EDITORIAL_IMAGES.videoDirector,
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'ai-video-creation',
  },
  {
    id: 'niche-brand-strategies',
    slug: 'brand-and-strategies',
    indexLabel: '06',
    title: 'Brand & Strategies',
    subtitle: 'Positioning, Identity & Creative Edge',
    description:
      'How category-defining brands command attention — visual systems, narrative positioning, pricing psychology, and cultural relevance.',
    highlights: ['Positioning Playbooks', 'Visual Identity Reviews', 'Go-To-Market Moves'],
    posterMotif: 'monolith-bars',
    coverImage: EDITORIAL_IMAGES.brandArchitecture,
    whatsappGroupUrl: SITE_CONFIG.links.whatsapp.url,
    instagramUrl: SITE_CONFIG.links.instagram.url,
    linkedCategorySlug: 'branding-design',
  },
];
