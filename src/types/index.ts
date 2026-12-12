export type AITool =
  | 'ChatGPT'
  | 'Claude'
  | 'Gemini'
  | 'Midjourney'
  | 'Runway'
  | 'Perplexity'
  | 'Cursor'
  | 'Make / Zapier';

export type ReferenceMediaType = 'image' | 'video' | 'link' | 'output';

export interface ReferenceMedia {
  id: string;
  type: ReferenceMediaType;
  title: string;
  caption: string;
  url: string;
  posterUrl?: string;
}

export type PosterMotif =
  | 'grid-lines'
  | 'concentric-rings'
  | 'diagonal-slash'
  | 'monolith-bars'
  | 'crosshair-axis'
  | 'stepped-frame';

export interface Category {
  id: string;
  slug: string;
  title: string;
  shortLabel: string;
  indexLabel: string;
  description: string;
  coverImage?: string;
  posterMotif: PosterMotif;
  featured: boolean;
  displayOrder: number;
}

export interface CommunityNiche {
  id: string;
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  posterMotif: PosterMotif;
  coverImage?: string;
  whatsappGroupUrl: string;
  instagramUrl: string;
  linkedCategorySlug: string;
}

export interface Prompt {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  categoryId: string;
  promptText: string;
  previewImage?: string;
  visualStyle: 'editorial-photo' | 'typographic-poster';
  posterMotif: PosterMotif;
  featured: boolean;
  isSpecial: boolean;
  recommendedTools: AITool[];
  referenceMedia: ReferenceMedia[];
  exampleOutput: string;
  author: {
    name: string;
    role: string;
  };
  keywords: string[];
  /** Visual framing hints for the floating spatial universe */
  cardSize: 'tall' | 'wide' | 'square' | 'editorial';
  rotationDeg: number;
  verticalOffsetPx: number;
  depthFactor: number;
}

export interface SiteConfig {
  brandName: string;
  brandMark: string;
  tagline: string;
  vision: string;
  introVideoUrl: string;
  logoUrl: string;
  links: {
    instagram: {
      url: string;
      handleDisplay: string;
      isPlaceholder: boolean;
    };
    whatsapp: {
      url: string;
      label: string;
      isPlaceholder: boolean;
    };
    email: {
      address: string;
      isPlaceholder: boolean;
    };
  };
}

export type AppRoute =
  | {
      page: 'universe';
      mode: 'special' | 'all-categories' | 'category';
      categorySlug?: string;
      promptSlug?: string;
    }
  | { page: 'niches' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'not-found'; path: string };

export type AnalyticsEventName =
  | 'page_view'
  | 'category_view'
  | 'prompt_view'
  | 'prompt_copy'
  | 'share_chatgpt'
  | 'share_claude'
  | 'outbound_instagram'
  | 'outbound_whatsapp'
  | 'niche_click'
  | 'search_query';

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  timestamp: number;
  payload?: Record<string, string | boolean | number>;
}
