import { Category } from '../types';

export const EDITORIAL_IMAGES = {
  creatorStudio: '/src/assets/images/lpk_creator_studio_1797074468254.jpg',
  videoDirector: '/src/assets/images/lpk_video_director_1797074469430.jpg',
  brandArchitecture: '/src/assets/images/lpk_brand_architecture_1797074469772.jpg',
  websiteSpatial: '/src/assets/images/lpk_website_spatial_1797074470459.jpg',
  instagramEditorial: '/src/assets/images/lpk_instagram_editorial_1797074470584.jpg',
  automationMatrix: '/src/assets/images/lpk_automation_matrix_1797074471211.jpg',
} as const;

/**
 * Complete 17-Category LPK Taxonomy.
 * Designed as a clean local data source ready to swap onto Supabase in Phase 2.
 */
export const CATEGORIES: Category[] = [
  {
    id: 'cat-lpk-special',
    slug: 'lpk-special',
    title: 'LPK Special',
    shortLabel: 'LPK Special',
    indexLabel: '00',
    description:
      'Our signature flagship collection — multi-stage creative systems, studio frameworks, and high-leverage master prompts hand-built by LPK.',
    coverImage: EDITORIAL_IMAGES.creatorStudio,
    posterMotif: 'stepped-frame',
    featured: true,
    displayOrder: 0,
  },
  {
    id: 'cat-ai-technology',
    slug: 'ai-technology',
    title: 'AI & Technology',
    shortLabel: 'AI & Tech',
    indexLabel: '01',
    description:
      'Break down complex emerging technologies, benchmark model architectures, and map practical AI adoption roadmaps.',
    coverImage: EDITORIAL_IMAGES.automationMatrix,
    posterMotif: 'crosshair-axis',
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'cat-ai-image',
    slug: 'ai-image-generation',
    title: 'AI Image Generation',
    shortLabel: 'AI Image',
    indexLabel: '02',
    description:
      'Art direction blueprints for editorial photography, product stills, lighting ratios, lens optics, and tactile visual worlds.',
    coverImage: EDITORIAL_IMAGES.instagramEditorial,
    posterMotif: 'concentric-rings',
    featured: true,
    displayOrder: 2,
  },
  {
    id: 'cat-ai-video',
    slug: 'ai-video-creation',
    title: 'AI Video Creation',
    shortLabel: 'AI Video',
    indexLabel: '03',
    description:
      'Shot lists, camera movement choreography, pacing sheets, and storyboard systems for cinematic AI video models.',
    coverImage: EDITORIAL_IMAGES.videoDirector,
    posterMotif: 'diagonal-slash',
    featured: true,
    displayOrder: 3,
  },
  {
    id: 'cat-carousel',
    slug: 'carousel-prompts',
    title: 'Carousel Prompts',
    shortLabel: 'Carousels',
    indexLabel: '04',
    description:
      'Slide-by-slide narrative arcs, visual hierarchy cues, and high-retention hook frameworks for Instagram and LinkedIn carousels.',
    posterMotif: 'monolith-bars',
    featured: false,
    displayOrder: 4,
  },
  {
    id: 'cat-social-media',
    slug: 'social-media',
    title: 'Social Media',
    shortLabel: 'Social Media',
    indexLabel: '05',
    description:
      'Short-form hooks, multi-platform content engines, audience positioning, and organic distribution systems.',
    posterMotif: 'stepped-frame',
    featured: true,
    displayOrder: 5,
  },
  {
    id: 'cat-finance-facts',
    slug: 'finance-facts',
    title: 'Finance & Facts',
    shortLabel: 'Finance & Facts',
    indexLabel: '06',
    description:
      'Sharp economic explainers, unit-economics breakdowns, personal finance clarity frameworks, and fact-checked storytelling.',
    posterMotif: 'grid-lines',
    featured: false,
    displayOrder: 6,
  },
  {
    id: 'cat-branding-design',
    slug: 'branding-design',
    title: 'Branding & Design',
    shortLabel: 'Branding',
    indexLabel: '07',
    description:
      'Visual identity systems, typography direction, creative briefs, packaging concepts, and design critique protocols.',
    coverImage: EDITORIAL_IMAGES.brandArchitecture,
    posterMotif: 'grid-lines',
    featured: true,
    displayOrder: 7,
  },
  {
    id: 'cat-coding-dev',
    slug: 'coding-development',
    title: 'Coding & Development',
    shortLabel: 'Coding',
    indexLabel: '08',
    description:
      'Architecture specs, debugging diagnostics, refactoring playbooks, API design reviews, and clean full-stack workflows.',
    posterMotif: 'crosshair-axis',
    featured: true,
    displayOrder: 8,
  },
  {
    id: 'cat-website-creation',
    slug: 'website-creation',
    title: 'Website Creation',
    shortLabel: 'Websites',
    indexLabel: '09',
    description:
      'Conversion-focused landing page blueprints, interactive portfolio concepts, design system tokens, and responsive layout specs.',
    coverImage: EDITORIAL_IMAGES.websiteSpatial,
    posterMotif: 'stepped-frame',
    featured: true,
    displayOrder: 9,
  },
  {
    id: 'cat-ai-agents',
    slug: 'ai-agents',
    title: 'AI Agents',
    shortLabel: 'AI Agents',
    indexLabel: '10',
    description:
      'Tool-calling agent prompts, multi-agent orchestration loops, memory rules, evaluation rubrics, and guardrail design.',
    posterMotif: 'concentric-rings',
    featured: true,
    displayOrder: 10,
  },
  {
    id: 'cat-automation',
    slug: 'automation',
    title: 'Automation',
    shortLabel: 'Automation',
    indexLabel: '11',
    description:
      'No-code and hybrid workflow blueprints connecting triggers, webhooks, structured JSON outputs, and operational handoffs.',
    posterMotif: 'diagonal-slash',
    featured: false,
    displayOrder: 11,
  },
  {
    id: 'cat-business-marketing',
    slug: 'business-marketing',
    title: 'Business & Marketing',
    shortLabel: 'Business',
    indexLabel: '12',
    description:
      'Go-to-market positioning, offer design, campaign strategy, competitive tear-downs, and founder decision memos.',
    posterMotif: 'monolith-bars',
    featured: false,
    displayOrder: 12,
  },
  {
    id: 'cat-productivity',
    slug: 'productivity',
    title: 'Productivity',
    shortLabel: 'Productivity',
    indexLabel: '13',
    description:
      'Weekly operating systems, deep-work planners, meeting synthesizers, and cognitive offloading workflows.',
    posterMotif: 'grid-lines',
    featured: false,
    displayOrder: 13,
  },
  {
    id: 'cat-research-learning',
    slug: 'research-learning',
    title: 'Research & Learning',
    shortLabel: 'Research',
    indexLabel: '14',
    description:
      'Literature synthesis, Feynman mental models, structured study tracks, and first-principles concept deconstruction.',
    posterMotif: 'concentric-rings',
    featured: false,
    displayOrder: 14,
  },
  {
    id: 'cat-photography',
    slug: 'photography',
    title: 'Photography',
    shortLabel: 'Photography',
    indexLabel: '15',
    description:
      'Lighting diagrams, pre-shoot moodboard briefs, color-grading recipes, and documentary storytelling treatments.',
    posterMotif: 'crosshair-axis',
    featured: false,
    displayOrder: 15,
  },
  {
    id: 'cat-writing-copywriting',
    slug: 'writing-copywriting',
    title: 'Writing & Copywriting',
    shortLabel: 'Writing',
    indexLabel: '16',
    description:
      'Editorial voice engineering, landing page copy systems, crisp newsletter essays, and rhythm-focused line editing.',
    posterMotif: 'diagonal-slash',
    featured: false,
    displayOrder: 16,
  },
];

export const CATEGORY_BY_ID: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);

export const CATEGORY_BY_SLUG: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
);
