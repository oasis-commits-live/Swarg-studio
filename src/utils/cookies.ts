export type CookieCategory = 'necessary' | 'preferences' | 'analytics';

export interface CookieConsent {
  version: number;
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

export interface CookieCatalogItem {
  name: string;
  category: CookieCategory;
  duration: string;
  purpose: string;
}

export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days
export const PREF_MAX_AGE_SECONDS = 60 * 60 * 24 * 90; // 90 days
export const CONSENT_CHANGE_EVENT = 'swarg:cookie-consent-change';

export const COOKIE_NAMES = {
  consent: 'swarg_cookie_consent',
  hwcAutoplay: 'swarg_hwc_autoplay',
  cmsFilter: 'swarg_cms_filter',
} as const;

export const COOKIE_CATALOG: readonly CookieCatalogItem[] = [
  {
    name: COOKIE_NAMES.consent,
    category: 'necessary',
    duration: '180 days',
    purpose: 'Remembers your cookie consent choice so the banner is not repeated.',
  },
  {
    name: COOKIE_NAMES.hwcAutoplay,
    category: 'preferences',
    duration: '90 days',
    purpose: 'Remembers whether you paused or played the Handle With Care gameplay reel.',
  },
  {
    name: COOKIE_NAMES.cmsFilter,
    category: 'preferences',
    duration: '90 days',
    purpose: 'Remembers your last selected site filter on the Site Links & CMS page.',
  },
];

export function createCookieConsent(
  preferences: boolean,
  analytics: boolean,
  nowIso: string = new Date().toISOString(),
): CookieConsent {
  return {
    version: CONSENT_VERSION,
    necessary: true,
    preferences: Boolean(preferences),
    analytics: Boolean(analytics),
    updatedAt: nowIso,
  };
}

export function parseCookieString(cookieHeader: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = part.slice(0, eqIndex).trim();
    const rawValue = part.slice(eqIndex + 1).trim();
    if (!key) continue;
    try {
      result[key] = decodeURIComponent(rawValue);
    } catch {
      result[key] = rawValue;
    }
  }
  return result;
}

export function serializeCookie(
  name: string,
  value: string,
  options: {
    maxAgeSeconds?: number;
    path?: string;
    sameSite?: 'Lax' | 'Strict' | 'None';
    secure?: boolean;
  } = {},
): string {
  const parts = [`${name}=${encodeURIComponent(value)}`];
  parts.push(`Path=${options.path ?? '/'}`);
  if (typeof options.maxAgeSeconds === 'number') {
    parts.push(`Max-Age=${Math.max(0, Math.floor(options.maxAgeSeconds))}`);
  }
  parts.push(`SameSite=${options.sameSite ?? 'Lax'}`);
  if (options.secure) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export function parseCookieConsent(rawValue: string | undefined): CookieConsent | null {
  if (!rawValue) return null;
  try {
    const parsed = JSON.parse(rawValue) as Partial<CookieConsent> | null;
    if (!parsed || typeof parsed !== 'object') return null;
    if (parsed.version !== CONSENT_VERSION) return null;
    if (typeof parsed.preferences !== 'boolean' || typeof parsed.analytics !== 'boolean') {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      necessary: true,
      preferences: parsed.preferences,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === 'string' && parsed.updatedAt.trim()
          ? parsed.updatedAt
          : new Date(0).toISOString(),
    };
  } catch {
    return null;
  }
}

export function hasConsentFor(
  consent: CookieConsent | null,
  category: CookieCategory,
): boolean {
  if (category === 'necessary') return true;
  if (!consent) return false;
  return Boolean(consent[category]);
}

function isHttpsContext(): boolean {
  return typeof window !== 'undefined' && window.location.protocol === 'https:';
}

export function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  return parseCookieString(document.cookie)[name];
}

export function writeCookie(
  name: string,
  value: string,
  maxAgeSeconds: number = PREF_MAX_AGE_SECONDS,
): void {
  if (typeof document === 'undefined') return;
  document.cookie = serializeCookie(name, value, {
    maxAgeSeconds,
    path: '/',
    sameSite: 'Lax',
    secure: isHttpsContext(),
  });
}

export function deleteCookie(name: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = serializeCookie(name, '', {
    maxAgeSeconds: 0,
    path: '/',
    sameSite: 'Lax',
    secure: isHttpsContext(),
  });
}

export function readCookieConsent(): CookieConsent | null {
  return parseCookieConsent(readCookie(COOKIE_NAMES.consent));
}

export function clearPreferenceCookies(): void {
  deleteCookie(COOKIE_NAMES.hwcAutoplay);
  deleteCookie(COOKIE_NAMES.cmsFilter);
}

export function saveCookieConsent(consent: CookieConsent): void {
  writeCookie(COOKIE_NAMES.consent, JSON.stringify(consent), CONSENT_MAX_AGE_SECONDS);
  if (!consent.preferences) {
    clearPreferenceCookies();
  }
  if (typeof window !== 'undefined') {
    (
      window as Window & {
        swargCookieConsent?: CookieConsent;
      }
    ).swargCookieConsent = consent;
    window.dispatchEvent(
      new CustomEvent<CookieConsent>(CONSENT_CHANGE_EVENT, { detail: consent }),
    );
  }
}

export function readPreferenceCookie(name: string): string | undefined {
  const consent = readCookieConsent();
  if (!hasConsentFor(consent, 'preferences')) return undefined;
  return readCookie(name);
}

export function writePreferenceCookie(name: string, value: string): boolean {
  const consent = readCookieConsent();
  if (!hasConsentFor(consent, 'preferences')) return false;
  writeCookie(name, value, PREF_MAX_AGE_SECONDS);
  return true;
}

export function listActiveCookieNames(): string[] {
  if (typeof document === 'undefined') return [];
  return Object.keys(parseCookieString(document.cookie));
}
