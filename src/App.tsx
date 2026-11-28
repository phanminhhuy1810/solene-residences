import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PreloaderArch } from './components/PreloaderArch';
import { Navbar, type NavTheme } from './components/Navbar';
import { FullscreenMenu } from './components/FullscreenMenu';
import { HeroSection } from './components/HeroSection';
import { EditorialRevealSection } from './components/EditorialRevealSection';
import { CollectionDeckSection } from './components/CollectionDeckSection';
import { SignatureShowcaseSection } from './components/SignatureShowcaseSection';
import { LivingPrivilegesSection } from './components/LivingPrivilegesSection';
import { CreationProcessSection } from './components/CreationProcessSection';
import { LegacyStatsSection } from './components/LegacyStatsSection';
import { ConsultationSection } from './components/ConsultationSection';
import { FooterCurtain } from './components/FooterCurtain';
import { ResidenceModal } from './components/ResidenceModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { type ResidenceItem } from './data/residences';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navTheme, setNavTheme] = useState<NavTheme>('hero');
  const [selectedResidence, setSelectedResidence] =
    useState<ResidenceItem | null>(null);
  const [preselectedUnitType, setPreselectedUnitType] = useState<string | null>(
    null
  );

  // Initialize Lenis smooth scroll synced 1:1 with GSAP ticker & ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Pause scroll briefly until Preloader Arch finishes opening
    lenis.stop();

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Resume Lenis once preloader finishes or modal/menu closes
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (!preloaderDone || menuOpen || selectedResidence) {
      lenis.stop();
    } else {
      lenis.start();
      ScrollTrigger.refresh();
    }
  }, [preloaderDone, menuOpen, selectedResidence]);

  // Adaptive Header Theme based on active viewport section
  useEffect(() => {
    const checkTheme = () => {
      const y = window.scrollY + 80;
      const hero = document.getElementById('hero');
      const showcase = document.getElementById('showcase');
      const process = document.getElementById('process');
      const footer = document.getElementById('footer');

      const inRange = (el: HTMLElement | null) =>
        el ? y >= el.offsetTop && y < el.offsetTop + el.offsetHeight : false;

      if (inRange(hero)) {
        setNavTheme('hero');
      } else if (inRange(showcase)) {
        setNavTheme('dark');
      } else if (inRange(process) || inRange(footer)) {
        setNavTheme('emerald');
      } else {
        setNavTheme('light');
      }
    };

    window.addEventListener('scroll', checkTheme, { passive: true });
    checkTheme();
    return () => window.removeEventListener('scroll', checkTheme);
  }, [preloaderDone]);

  const scrollToId = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(el, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToY = (targetY: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const scrollToElement = (el: HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -90, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookResidence = (shortTitle: string) => {
    setSelectedResidence(null);
    setPreselectedUnitType(shortTitle);
    setTimeout(() => scrollToId('consultation'), 260);
  };

  return (
    <div className="relative min-h-screen bg-[#F6F3EC] text-[#171B19]">
      {/* Subtle architectural paper grain */}
      <div className="architectural-grain" aria-hidden="true" />

      {/* Desktop luxury ring cursor */}
      <CustomCursor />

      {/* Vertical edge progress rail */}
      <ScrollProgressRail theme={navTheme} />

      {/* Opening Emerald Arch Preloader */}
      <PreloaderArch onComplete={() => setPreloaderDone(true)} />

      {/* Fixed Smart Header */}
      <Navbar
        ready={preloaderDone}
        theme={navTheme}
        onOpenMenu={() => setMenuOpen(true)}
        onScrollTo={scrollToId}
      />

      {/* Fullscreen Circular Emerald Menu */}
      <FullscreenMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToId}
      />

      {/* Main 12-Section Architectural Narrative */}
      <main>
        <HeroSection ready={preloaderDone} onScrollTo={scrollToId} />
        <EditorialRevealSection />
        <CollectionDeckSection onSelectResidence={setSelectedResidence} />
        <SignatureShowcaseSection
          onSelectResidence={setSelectedResidence}
          onScrollToProgress={scrollToY}
        />
        <LivingPrivilegesSection onScrollToEl={scrollToElement} />
        <CreationProcessSection onScrollToProgress={scrollToY} />
        <LegacyStatsSection />
        <ConsultationSection preselectedUnitType={preselectedUnitType} />
      </main>

      <FooterCurtain onScrollTo={scrollToId} />

      {/* Slide-over Residence Architectural Dossier */}
      <ResidenceModal
        residence={selectedResidence}
        onClose={() => setSelectedResidence(null)}
        onBookResidence={handleBookResidence}
      />
    </div>
  );
}

export default App;
