export type StudioRoute = 'home' | 'satyuga';

export const ROUTE_TITLES: Record<StudioRoute, string> = {
  home: 'Swarg Studios — Original Games',
  satyuga: "Satyuga — Swarg Studios · Experience Bharat's History Through Gaming",
};

export function parseStudioRoute(pathname: string, hash: string): StudioRoute {
  const cleanHash = hash.trim().toLowerCase();
  if (
    cleanHash === '#/satyuga' ||
    cleanHash.startsWith('#/satyuga/') ||
    cleanHash === '#satyuga-page'
  ) {
    return 'satyuga';
  }

  const cleanPath = pathname.trim().toLowerCase().replace(/\/+$/, '');
  if (cleanPath === '/satyuga' || cleanPath.endsWith('/satyuga')) {
    return 'satyuga';
  }

  return 'home';
}

export function getRouteHash(route: StudioRoute): string {
  return route === 'satyuga' ? '#/satyuga' : '#/';
}

export function getRouteTitle(route: StudioRoute): string {
  return ROUTE_TITLES[route];
}
