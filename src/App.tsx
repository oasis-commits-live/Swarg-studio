import { useCallback, useEffect, useRef, useState } from 'react';
import { StudioMainNavbar } from './components/StudioMainNavbar';
import { StudioHero } from './components/StudioHero';
import { StudioArtworkBand } from './components/StudioArtworkBand';
import { StudioManifestoScroll } from './components/StudioManifestoScroll';
import { GamesCatalogSection } from './components/GamesCatalogSection';
import { StudioCraftSection } from './components/StudioCraftSection';
import { HandleWithCareSection } from './components/HandleWithCareSection';
import { StudioCorpFooter } from './components/StudioCorpFooter';
import { ScrollVideoHero } from './components/ScrollVideoHero';
import { StudioNavbar } from './components/StudioNavbar';
import { SatyugaShowcaseSection } from './components/SatyugaShowcaseSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ProductionNoticeSection } from './components/ProductionNoticeSection';
import { BharatArtStyleSection } from './components/BharatArtStyleSection';
import { StudioProofSection } from './components/StudioProofSection';
import { RealmsSection } from './components/RealmsSection';
import { StudioSection } from './components/StudioSection';
import { UpdatesSection } from './components/UpdatesSection';
import { StudioFooter } from './components/StudioFooter';
import { SiteCmsPage } from './components/SiteCmsPage';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CookiePreferencesModal } from './components/CookiePreferencesModal';
import { ArrowRouteTransition } from './components/ArrowRouteTransition';
import {
  createCookieConsent,
  readCookieConsent,
  saveCookieConsent,
  type CookieConsent,
} from './utils/cookies';
import type { TransitionDirection } from './utils/arrowTransition';
import {
  getRouteHash,
  getRouteTitle,
  parseStudioTarget,
  type StudioRoute,
  type StudioTarget,
} from './utils/studioRouter';

function readCurrentTarget(): StudioTarget {
  if (typeof window === 'undefined') return { route: 'home', sectionId: null };
  return parseStudioTarget(window.location.pathname, window.location.hash);
}

interface ActiveTransition {
  triggerId: number;
  direction: TransitionDirection;
  targetRoute: StudioRoute;
  targetSectionId: string | null;
}

export default function App() {
  const initialTarget = readCurrentTarget();
  const [route, setRoute] = useState<StudioRoute>(initialTarget.route);
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(
    initialTarget.sectionId,
  );
  const [gateOpened, setGateOpened] = useState(
    initialTarget.route === 'satyuga' && Boolean(initialTarget.sectionId),
  );
  const [waitlistEmail, setWaitlistEmail] = useState<string | null>(null);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(
    readCookieConsent,
  );
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [transition, setTransition] = useState<ActiveTransition | null>(null);
  const transitionRef = useRef<ActiveTransition | null>(null);
  const triggerCounterRef = useRef(0);

  const applyCookieConsent = useCallback(
    (preferences: boolean, analytics: boolean) => {
      const next = createCookieConsent(preferences, analytics);
      saveCookieConsent(next);
      setCookieConsent(next);
      setCookieModalOpen(false);
    },
    [],
  );

  const openCookieSettings = useCallback(() => {
    setCookieModalOpen(true);
  }, []);

  // Sync route and optional deep-link section whenever hash/history changes
  useEffect(() => {
    const syncRoute = () => {
      const next = readCurrentTarget();
      transitionRef.current = null;
      setTransition(null);
      setRoute(next.route);
      setPendingSectionId(next.sectionId);
      setGateOpened(next.route === 'satyuga' && Boolean(next.sectionId));
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Scroll cleanly to any pending deep-linked section after route renders
  useEffect(() => {
    if (!pendingSectionId || route === 'cms') return;
    if (pendingSectionId === 'top' || pendingSectionId === 'gateway') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      setPendingSectionId(null);
      return;
    }

    let rafId = 0;
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(pendingSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
        setPendingSectionId(null);
        return;
      }
      attempts += 1;
      if (attempts < 12) {
        rafId = requestAnimationFrame(tryScroll);
      } else {
        setPendingSectionId(null);
      }
    };
    rafId = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(rafId);
  }, [route, pendingSectionId]);

  useEffect(() => {
    document.title = getRouteTitle(route);
    const isSatyuga = route === 'satyuga';
    const bg = isSatyuga ? '#090705' : '#F5F4EF';
    const fg = isSatyuga ? '#F6E9CE' : '#141413';
    document.documentElement.style.backgroundColor = bg;
    document.documentElement.style.colorScheme = isSatyuga ? 'dark' : 'light';
    document.body.style.backgroundColor = bg;
    document.body.style.color = fg;
  }, [route]);

  const commitRoute = useCallback(
    (nextRoute: StudioRoute, nextSectionId: string | null = null) => {
      const nextHash = getRouteHash(nextRoute, nextSectionId);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      setRoute(nextRoute);
      setPendingSectionId(nextSectionId);
      setGateOpened(nextRoute === 'satyuga' && Boolean(nextSectionId));
      if (!nextSectionId || nextSectionId === 'top' || nextSectionId === 'gateway') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [],
  );

  const navigateWithArrow = useCallback(
    (nextRoute: StudioRoute, nextSectionId: string | null = null) => {
      if (transitionRef.current) return;
      if (nextRoute === route) {
        const nextHash = getRouteHash(nextRoute, nextSectionId);
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
        if (!nextSectionId || nextSectionId === 'top' || nextSectionId === 'gateway') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(nextSectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      // Skip full arrow transition when visiting/leaving the lightweight CMS page
      if (nextRoute === 'cms' || route === 'cms') {
        commitRoute(nextRoute, nextSectionId);
        return;
      }

      const direction: TransitionDirection = nextRoute === 'satyuga' ? 'up' : 'down';
      const nextTransition: ActiveTransition = {
        triggerId: ++triggerCounterRef.current,
        direction,
        targetRoute: nextRoute,
        targetSectionId: nextSectionId,
      };
      transitionRef.current = nextTransition;
      setTransition(nextTransition);
    },
    [route, commitRoute],
  );

  const handleTransitionSwap = useCallback(() => {
    const current = transitionRef.current;
    if (!current) return;
    commitRoute(current.targetRoute, current.targetSectionId);
  }, [commitRoute]);

  const handleTransitionComplete = useCallback(() => {
    transitionRef.current = null;
    setTransition(null);
  }, []);

  const openSatyuga = useCallback(
    () => navigateWithArrow('satyuga', null),
    [navigateWithArrow],
  );
  const openStudioHome = useCallback(
    () => navigateWithArrow('home', null),
    [navigateWithArrow],
  );
  const openCms = useCallback(
    () => navigateWithArrow('cms', null),
    [navigateWithArrow],
  );
  const openDirectoryTarget = useCallback(
    (targetRoute: StudioRoute, targetSectionId: string | null) =>
      navigateWithArrow(targetRoute, targetSectionId),
    [navigateWithArrow],
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const nextHash = getRouteHash(route, sectionId);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      if (sectionId === 'gateway' || sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [route],
  );

  return (
    <>
      {route === 'cms' ? (
        <SiteCmsPage
          onOpenTarget={openDirectoryTarget}
          onBackHome={openStudioHome}
          onOpenCookieSettings={openCookieSettings}
        />
      ) : route === 'satyuga' ? (
        <div className="satyuga-theme min-h-screen bg-[#090705] text-[#F6E9CE] font-[family-name:var(--font-serif)]">
          <StudioNavbar
            visible={gateOpened}
            onNavigateSection={scrollToSection}
            onBackToStudio={openStudioHome}
          />

          <main>
            <ScrollVideoHero onGateProgressChange={setGateOpened} />
            <SatyugaShowcaseSection />
            <ManifestoSection />
            <ProductionNoticeSection />
            <BharatArtStyleSection />
            <StudioProofSection />
            <RealmsSection />
            <StudioSection />
            <UpdatesSection
              syncedWaitlistEmail={waitlistEmail}
              onWaitlistJoined={setWaitlistEmail}
            />
          </main>

          <StudioFooter
            onNavigateSection={scrollToSection}
            onBackToStudio={openStudioHome}
            onOpenCms={openCms}
            onOpenCookieSettings={openCookieSettings}
          />
        </div>
      ) : (
        <div className="min-h-screen bg-[#F5F4EF] text-[#141413] font-[family-name:var(--font-studio)]">
          <StudioMainNavbar
            onNavigateSection={scrollToSection}
            onOpenSatyuga={openSatyuga}
          />

          <main>
            <StudioHero
              onNavigateSection={scrollToSection}
              onOpenSatyuga={openSatyuga}
            />
            <StudioArtworkBand />
            <StudioManifestoScroll />
            <GamesCatalogSection
              onNavigateSection={scrollToSection}
              onOpenSatyuga={openSatyuga}
            />
            <StudioCraftSection />
            <HandleWithCareSection />
          </main>

          <StudioCorpFooter
            onNavigateSection={scrollToSection}
            onOpenSatyuga={openSatyuga}
            onOpenCms={openCms}
            onOpenCookieSettings={openCookieSettings}
          />
        </div>
      )}

      {cookieConsent === null && !cookieModalOpen && (
        <CookieConsentBanner
          tone={route === 'satyuga' ? 'satyuga' : 'studio'}
          onAcceptAll={() => applyCookieConsent(true, true)}
          onEssentialOnly={() => applyCookieConsent(false, false)}
          onManage={openCookieSettings}
        />
      )}

      <CookiePreferencesModal
        open={cookieModalOpen}
        tone={route === 'satyuga' ? 'satyuga' : 'studio'}
        initialConsent={cookieConsent}
        onSave={applyCookieConsent}
        onClose={() => setCookieModalOpen(false)}
      />

      {transition && (
        <ArrowRouteTransition
          triggerId={transition.triggerId}
          direction={transition.direction}
          onSwap={handleTransitionSwap}
          onComplete={handleTransitionComplete}
        />
      )}
    </>
  );
}
