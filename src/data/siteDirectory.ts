import type { StudioRoute } from '../utils/studioRouter';

export type DirectorySiteKey = 'home' | 'satyuga' | 'cms';

export interface SiteDirectoryEntry {
  id: string;
  index: string;
  site: DirectorySiteKey;
  siteLabel: string;
  route: StudioRoute;
  sectionId: string | null;
  kind: 'page' | 'section';
  title: string;
  description: string;
}

export const SITE_DIRECTORY: readonly SiteDirectoryEntry[] = [
  // Swarg Studios — Pages & Sections
  {
    id: 'page-home',
    index: '01',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: null,
    kind: 'page',
    title: 'Swarg Studios Home',
    description: 'Main studio website featuring games, craft philosophy, and contact.',
  },
  {
    id: 'home-top',
    index: '02',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'top',
    kind: 'section',
    title: 'Hero & Masthead',
    description: 'Full-screen Celestial Palace opening with quick jumps to both titles.',
  },
  {
    id: 'home-artwork',
    index: '03',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'artwork',
    kind: 'section',
    title: 'Featured Artwork',
    description: 'Vishnu Beneath Shesha’s Radiant Halo full-frame illustration band.',
  },
  {
    id: 'home-manifesto',
    index: '04',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'manifesto',
    kind: 'section',
    title: 'Studio Statement',
    description: 'Scroll-revealed statement on crafting original games from India.',
  },
  {
    id: 'home-products',
    index: '05',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'products',
    kind: 'section',
    title: 'Our Games Catalog',
    description: 'Overview of Handle With Care and Satyuga side by side.',
  },
  {
    id: 'home-craft',
    index: '06',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'how-we-build',
    kind: 'section',
    title: 'Craft & Process',
    description: 'Visual research photography and scroll-stacked craft principle cards.',
  },
  {
    id: 'home-production-flow',
    index: '07',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'production-flow',
    kind: 'section',
    title: 'Production Flow',
    description: 'Interactive five-stage accordion from Research to Refinement.',
  },
  {
    id: 'home-hwc',
    index: '08',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'handle-with-care',
    kind: 'section',
    title: 'Handle With Care Showcase',
    description: 'Release overview, gameplay capture reel, and key game specifications.',
  },
  {
    id: 'home-hwc-gallery',
    index: '09',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'hwc-gallery',
    kind: 'section',
    title: 'Handle With Care Screenshots',
    description: 'Interactive five-frame in-game screenshot gallery and viewer.',
  },
  {
    id: 'home-contact',
    index: '10',
    site: 'home',
    siteLabel: 'Swarg Studios',
    route: 'home',
    sectionId: 'contact',
    kind: 'section',
    title: 'Footer & Contact',
    description: 'Global globe visual, studioswarg@gmail.com email, and studio links.',
  },

  // Satyuga — Pages & Sections
  {
    id: 'page-satyuga',
    index: '01',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: null,
    kind: 'page',
    title: 'Satyuga | Yug I Website',
    description: 'Dedicated official site for Satyuga with animated gateway opening.',
  },
  {
    id: 'satyuga-gateway',
    index: '02',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'gateway',
    kind: 'section',
    title: 'Scroll Gateway',
    description: 'Opening gate reveal with Satyuga | Yug I inscription and loops.',
  },
  {
    id: 'satyuga-showcase',
    index: '03',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'satyuga',
    kind: 'section',
    title: 'Satyuga Overview',
    description: 'World introduction and core premise for the mythic action-RPG.',
  },
  {
    id: 'satyuga-manifesto',
    index: '04',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'satyuga-manifesto',
    kind: 'section',
    title: 'Shloka & Vision',
    description: 'Sanskrit verse and translation reveal introducing the theme.',
  },
  {
    id: 'satyuga-gameplay',
    index: '05',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'gameplay',
    kind: 'section',
    title: 'Production Status',
    description: 'Development milestone highlights and gameplay notice.',
  },
  {
    id: 'satyuga-art-style',
    index: '06',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'art-style',
    kind: 'section',
    title: 'Art Style for Bharat',
    description: 'Original brushwork and architectural visual direction showcase.',
  },
  {
    id: 'satyuga-proof',
    index: '07',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'satyuga-proof',
    kind: 'section',
    title: 'Built in India Proof',
    description: 'Studio pillars and key metrics supporting Satyuga production.',
  },
  {
    id: 'satyuga-realms',
    index: '08',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'realms',
    kind: 'section',
    title: 'Realms',
    description: 'Explore the mythic regions and environments across ancient Bharat.',
  },
  {
    id: 'satyuga-studio',
    index: '09',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'studio',
    kind: 'section',
    title: 'About Studio',
    description: 'Independent Indian studio profile and creative philosophy.',
  },
  {
    id: 'satyuga-careers',
    index: '10',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'careers',
    kind: 'section',
    title: 'Careers & Open Roles',
    description: 'Filterable role listings and in-page application modal.',
  },
  {
    id: 'satyuga-waitlist',
    index: '11',
    site: 'satyuga',
    siteLabel: 'Satyuga',
    route: 'satyuga',
    sectionId: 'waitlist',
    kind: 'section',
    title: 'Join Waitlist',
    description: 'Email signup for Satyuga development updates and playtest invites.',
  },

  // Utility page
  {
    id: 'page-cms',
    index: '01',
    site: 'cms',
    siteLabel: 'Tools',
    route: 'cms',
    sectionId: null,
    kind: 'page',
    title: 'Site Links & CMS Directory',
    description: 'Central index to search, copy, and share links to any section or page.',
  },
];

export function filterDirectoryEntries(
  entries: readonly SiteDirectoryEntry[],
  siteFilter: 'all' | 'home' | 'satyuga',
  query: string,
): SiteDirectoryEntry[] {
  const cleanQuery = query.trim().toLowerCase();
  return entries.filter((entry) => {
    if (siteFilter !== 'all' && entry.site !== siteFilter) {
      return false;
    }
    if (!cleanQuery) return true;
    return (
      entry.title.toLowerCase().includes(cleanQuery) ||
      entry.description.toLowerCase().includes(cleanQuery) ||
      entry.siteLabel.toLowerCase().includes(cleanQuery) ||
      (entry.sectionId ?? '').toLowerCase().includes(cleanQuery)
    );
  });
}
