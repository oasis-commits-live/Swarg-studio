export type StudioRoute = 'home' | 'satyuga' | 'cms';

export interface StudioTarget {
  route: StudioRoute;
  sectionId: string | null;
}

export const ROUTE_TITLES: Record<StudioRoute, string> = {
  home: 'Swarg Studios — Original Games',
  satyuga: "Satyuga — Swarg Studios · Experience Bharat's History Through Gaming",
  cms: 'Site Links & CMS — Swarg Studios',
};

const SATYUGA_SECTION_IDS = new Set([
  'gateway',
  'satyuga',
  'satyuga-manifesto',
  'gameplay',
  'art-style',
  'satyuga-proof',
  'realms',
  'studio',
  'careers',
  'waitlist',
]);

export function parseStudioTarget(pathname: string, hash: string): StudioTarget {
  const rawHash = hash.trim();
  const lowerHash = rawHash.toLowerCase();

  if (
    lowerHash === '#/cms' ||
    lowerHash.startsWith('#/cms/') ||
    lowerHash === '#/links' ||
    lowerHash.startsWith('#/links/')
  ) {
    return { route: 'cms', sectionId: null };
  }

  if (lowerHash === '#/satyuga' || lowerHash === '#satyuga-page') {
    return { route: 'satyuga', sectionId: null };
  }

  if (lowerHash.startsWith('#/satyuga/')) {
    const slug = rawHash.slice('#/satyuga/'.length).split(/[?#]/)[0].trim();
    return { route: 'satyuga', sectionId: slug || null };
  }

  if (lowerHash === '#/home' || lowerHash === '#/') {
    return { route: 'home', sectionId: null };
  }

  if (lowerHash.startsWith('#/home/')) {
    const slug = rawHash.slice('#/home/'.length).split(/[?#]/)[0].trim();
    return { route: 'home', sectionId: slug || null };
  }

  const cleanPath = pathname.trim().toLowerCase().replace(/\/+$/, '');
  if (cleanPath === '/cms' || cleanPath.endsWith('/cms') || cleanPath === '/links') {
    return { route: 'cms', sectionId: null };
  }

  if (cleanPath === '/satyuga' || cleanPath.endsWith('/satyuga')) {
    const bare = rawHash.replace(/^#/, '').trim();
    return { route: 'satyuga', sectionId: bare || null };
  }

  // Legacy bare anchor support (e.g. #handle-with-care, #realms)
  if (rawHash.startsWith('#') && !rawHash.startsWith('#/')) {
    const bare = rawHash.slice(1).split(/[?#]/)[0].trim();
    if (bare) {
      if (SATYUGA_SECTION_IDS.has(bare.toLowerCase())) {
        return { route: 'satyuga', sectionId: bare };
      }
      return { route: 'home', sectionId: bare };
    }
  }

  return { route: 'home', sectionId: null };
}

export function parseStudioRoute(pathname: string, hash: string): StudioRoute {
  return parseStudioTarget(pathname, hash).route;
}

export function getRouteHash(route: StudioRoute, sectionId?: string | null): string {
  if (route === 'cms') return '#/cms';
  const cleanSection = sectionId?.trim();
  if (route === 'satyuga') {
    if (!cleanSection || cleanSection === 'gateway') return '#/satyuga';
    return `#/satyuga/${cleanSection}`;
  }
  if (!cleanSection || cleanSection === 'top') return '#/';
  return `#/home/${cleanSection}`;
}

export function getRouteTitle(route: StudioRoute): string {
  return ROUTE_TITLES[route];
}

export function buildShareableUrl(
  baseOriginAndPath: string,
  route: StudioRoute,
  sectionId?: string | null,
): string {
  const cleanBase = baseOriginAndPath.split('#')[0].split('?')[0].replace(/\/+$/, '');
  const hash = getRouteHash(route, sectionId);
  return `${cleanBase}/${hash}`;
}
