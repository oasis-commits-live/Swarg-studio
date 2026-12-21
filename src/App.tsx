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
import { ArrowRouteTransition } from './components/ArrowRouteTransition';
import type { TransitionDirection } from './utils/arrowTransition';
import {
  getRouteHash,
  getRouteTitle,
  parseStudioRoute,
  type StudioRoute,
} from './utils/studioRouter';

function readCurrentRoute(): StudioRoute {
  if (typeof window === 'undefined') return 'home';
  return parseStudioRoute(window.location.pathname, window.location.hash);
}

interface ActiveTransition {
  triggerId: number;
  direction: TransitionDirection;
  targetRoute: StudioRoute;
}

export default function App() {
  const [route, setRoute] = useState<StudioRoute>(readCurrentRoute);
  const [gateOpened, setGateOpened] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState<string | null>(null);
  const [transition, setTransition] = useState<ActiveTransition | null>(null);
  const transitionRef = useRef<ActiveTransition | null>(null);
  const triggerCounterRef = useRef(0);

  useEffect(() => {
    const syncRoute = () => {
      const next = readCurrentRoute();
      transitionRef.current = null;
      setTransition(null);
      setRoute(next);
      setGateOpened(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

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

  const commitRoute = useCallback((nextRoute: StudioRoute) => {
    const nextHash = getRouteHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setRoute(nextRoute);
    setGateOpened(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateWithArrow = useCallback(
    (nextRoute: StudioRoute) => {
      if (transitionRef.current) return;
      if (nextRoute === route) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const direction: TransitionDirection = nextRoute === 'satyuga' ? 'up' : 'down';
      const nextTransition: ActiveTransition = {
        triggerId: ++triggerCounterRef.current,
        direction,
        targetRoute: nextRoute,
      };
      transitionRef.current = nextTransition;
      setTransition(nextTransition);
    },
    [route],
  );

  const handleTransitionSwap = useCallback(() => {
    const current = transitionRef.current;
    if (!current) return;
    commitRoute(current.targetRoute);
  }, [commitRoute]);

  const handleTransitionComplete = useCallback(() => {
    transitionRef.current = null;
    setTransition(null);
  }, []);

  const openSatyuga = useCallback(
    () => navigateWithArrow('satyuga'),
    [navigateWithArrow],
  );
  const openStudioHome = useCallback(
    () => navigateWithArrow('home'),
    [navigateWithArrow],
  );

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'gateway' || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      {route === 'satyuga' ? (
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
          />
        </div>
      )}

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
