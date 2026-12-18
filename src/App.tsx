import {useCallback, useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {DestinationModal} from './components/DestinationModal';
import {DistrictSection} from './components/DistrictSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {HistorySection} from './components/HistorySection';
import {InteractiveMap} from './components/InteractiveMap';
import {Navbar} from './components/Navbar';
import {NatureSection} from './components/NatureSection';
import {TourismSection} from './components/TourismSection';
import {TravelGuideSection} from './components/TravelGuideSection';
import {DESTINATIONS} from './data/destinations';
import {TRANSLATIONS} from './data/translations';
import type {Destination, Language} from './types/portal';
import {resolveInitialLanguage} from './utils/portalLogic';

const LANG_STORAGE_KEY = 'kurunegala-portal-lang';
const SECTION_IDS = [
  'home',
  'about',
  'tourism',
  'history',
  'gallery',
  'nature',
  'district',
  'map',
  'guide',
  'contact',
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return resolveInitialLanguage(window.localStorage.getItem(LANG_STORAGE_KEY));
    } catch {
      return 'en';
    }
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [focusedMapId, setFocusedMapId] = useState<string | null>(null);
  const [focusNonce, setFocusNonce] = useState<number>(0);

  // Sync document language and title whenever language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [lang]);

  // Track active section deterministically across both short and tall sections
  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const offset = 150;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleLocateOnMap = useCallback((mapId: string) => {
    setFocusedMapId(mapId);
    setFocusNonce((prev) => prev + 1);
    const mapSection = document.getElementById('map');
    if (mapSection) {
      mapSection.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleOpenDestinationById = useCallback((destinationId: string) => {
    const found = DESTINATIONS.find((d) => d.id === destinationId);
    if (found) {
      setSelectedDestination(found);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B1F3A] focus:text-white focus:text-sm focus:font-semibold"
      >
        {TRANSLATIONS[lang].skipToContent}
      </a>

      <Navbar lang={lang} activeSection={activeSection} onChangeLang={setLang} />

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <TourismSection
          lang={lang}
          onSelectDestination={setSelectedDestination}
          onLocateOnMap={handleLocateOnMap}
        />
        <HistorySection lang={lang} />
        <GallerySection lang={lang} />
        <NatureSection lang={lang} />
        <DistrictSection lang={lang} />
        <InteractiveMap
          lang={lang}
          focusedLocationId={focusedMapId}
          focusNonce={focusNonce}
          onOpenDestination={handleOpenDestinationById}
        />
        <TravelGuideSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        onOpenDestination={handleOpenDestinationById}
      />

      <DestinationModal
        destination={selectedDestination}
        lang={lang}
        onClose={() => setSelectedDestination(null)}
        onLocateOnMap={handleLocateOnMap}
      />
    </div>
  );
}
