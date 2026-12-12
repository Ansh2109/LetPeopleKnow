import { SiteConfig } from '../types';

/**
 * Centralized LPK Brand & Community Configuration.
 *
 * Replace the placeholder values below with LPK's official Instagram URL,
 * WhatsApp Community invitation link, and contact email once finalized.
 * All UI surfaces (Footer, Contact, About, and Community blocks) read from
 * this single source of truth.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: 'LET PEOPLE KNOW®',
  brandMark: 'LPK®',
  tagline: 'Making technology easier to understand, explore and use.',
  vision: 'Discover ideas. Explore possibilities. Create something extraordinary.',
  introVideoUrl: '/assets/aistudio/VID-20261212-WA0005_8f2be853.mp4',
  logoUrl: '/assets/aistudio/image_021930da.png',
  links: {
    instagram: {
      url: 'https://instagram.com/',
      handleDisplay: 'Official Instagram (Configure URL in site config)',
      isPlaceholder: true,
    },
    whatsapp: {
      url: 'https://chat.whatsapp.com/',
      label: 'Official WhatsApp Community (Configure invite link)',
      isPlaceholder: true,
    },
    email: {
      address: 'hello@letpeopleknow.in',
      isPlaceholder: true,
    },
  },
};
