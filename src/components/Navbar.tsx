import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {TRANSLATIONS} from '../data/translations';
import type {Language} from '../types/portal';
import {BrandMark} from './BrandMark';

interface NavbarProps {
  lang: Language;
  activeSection: string;
  onChangeLang: (lang: Language) => void;
}

export function Navbar({lang, activeSection, onChangeLang}: NavbarProps) {
  const t = TRANSLATIONS[lang];
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.body.classList.add('overflow-hidden');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const navLinks = [
    {id: 'home', href: '#home', label: t.nav.home},
    {id: 'about', href: '#about', label: t.nav.about},
    {id: 'tourism', href: '#tourism', label: t.nav.tourism},
    {id: 'history', href: '#history', label: t.nav.history},
    {id: 'attractions', href: '#attractions', label: t.nav.attractions},
    {id: 'gallery', href: '#gallery', label: t.nav.gallery},
    {id: 'nature', href: '#nature', label: t.nav.nature},
    {id: 'guide', href: '#guide', label: t.nav.guide},
    {id: 'contact', href: '#contact', label: t.nav.contact},
  ];

  const isSolid = scrolled || drawerOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          isSolid
            ? 'bg-white/95 backdrop-blur-md text-[#0B1F3A] border-b border-slate-200/90 shadow-xs'
            : 'bg-gradient-to-b from-[#061428]/80 to-transparent text-white border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line brand mark & wordmark */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-offset-4"
          >
            <BrandMark
              className={`w-7 h-7 transition-colors duration-200 ${
                isSolid ? 'text-[#0284C7]' : 'text-sky-300'
              }`}
            />
            <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
              {t.brand}
            </span>
          </a>

          {/* Zone 2: Single-line desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-5 min-w-0"
          >
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.id ||
                (activeSection === 'tourism' && link.id === 'tourism');
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSolid
                      ? isActive
                        ? 'text-[#0369A1]'
                        : 'text-slate-700 hover:text-[#0B1F3A]'
                      : isActive
                        ? 'text-sky-200'
                        : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full ${
                        isSolid ? 'bg-[#0284C7]' : 'bg-sky-300'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language switcher + mobile menu trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className={`inline-flex items-center p-0.5 rounded-lg border text-xs font-semibold shrink-0 transition-colors ${
                isSolid
                  ? 'bg-slate-100 border-slate-200'
                  : 'bg-[#061428]/45 border-white/20 backdrop-blur-xs'
              }`}
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  lang === 'en'
                    ? isSolid
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : 'bg-white text-[#0B1F3A]'
                    : isSolid
                      ? 'text-slate-600 hover:text-[#0B1F3A]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('si')}
                aria-pressed={lang === 'si'}
                className={`px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  lang === 'si'
                    ? isSolid
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : 'bg-white text-[#0B1F3A]'
                    : isSolid
                      ? 'text-slate-600 hover:text-[#0B1F3A]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                සිංහල
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={drawerOpen ? t.nav.menuClose : t.nav.menuOpen}
              className={`xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors cursor-pointer ${
                isSolid
                  ? 'text-[#0B1F3A] hover:bg-slate-100'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible mobile & tablet navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-30 xl:hidden">
          <div
            className="absolute inset-0 bg-[#061428]/55 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="absolute top-16 inset-x-0 bottom-0 bg-white overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <div className="divide-y divide-slate-100">
              {[
                ...navLinks.slice(0, 7),
                {id: 'district', href: '#district', label: t.nav.district},
                {id: 'map', href: '#map', label: t.nav.map},
                ...navLinks.slice(7),
              ].map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? 'text-[#0369A1]'
                      : 'text-[#0B1F3A] hover:text-[#0284C7]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <div className="pt-8 mt-8 border-t border-slate-200 flex items-center justify-between gap-4">
              <span className="text-sm text-slate-600">{t.footer.language}</span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('en');
                    setDrawerOpen(false);
                  }}
                  aria-pressed={lang === 'en'}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                    lang === 'en'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onChangeLang('si');
                    setDrawerOpen(false);
                  }}
                  aria-pressed={lang === 'si'}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                    lang === 'si'
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  සිංහල
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
