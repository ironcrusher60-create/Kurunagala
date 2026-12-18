import {DESTINATIONS} from '../data/destinations';
import {TRANSLATIONS} from '../data/translations';
import type {Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';
import {BrandMark} from './BrandMark';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenDestination: (destinationId: string) => void;
}

export function Footer({lang, onChangeLang, onOpenDestination}: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#061428] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-white whitespace-nowrap"
            >
              <BrandMark className="w-7 h-7 text-sky-300" />
              <span className="font-display text-lg font-semibold tracking-tight">
                {t.brand}
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              {t.footer.independentNote}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">{t.footer.quickLinks}</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                {href: '#home', label: t.nav.home},
                {href: '#about', label: t.nav.about},
                {href: '#history', label: t.nav.history},
                {href: '#gallery', label: t.nav.gallery},
                {href: '#nature', label: t.nav.nature},
                {href: '#district', label: t.nav.district},
                {href: '#map', label: t.nav.map},
                {href: '#guide', label: t.nav.guide},
                {href: '#contact', label: t.nav.contact},
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-sky-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tourism links */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-white mb-4">{t.footer.tourismLinks}</h2>
            <ul className="space-y-2.5 text-sm">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <button
                    type="button"
                    onClick={() => onOpenDestination(dest.id)}
                    className="text-left text-slate-300 hover:text-sky-300 transition-colors cursor-pointer"
                  >
                    {getLocalized(dest.name, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Language options & social */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-white mb-3">{t.footer.language}</h2>
              <div className="flex flex-col items-start gap-2 text-sm">
                <button
                  type="button"
                  onClick={() => onChangeLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`cursor-pointer transition-colors ${
                    lang === 'en' ? 'text-sky-300 font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLang('si')}
                  aria-pressed={lang === 'si'}
                  className={`cursor-pointer transition-colors ${
                    lang === 'si' ? 'text-sky-300 font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  සිංහල (Sinhala)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <p>{t.hero.kicker}</p>
        </div>
      </div>
    </footer>
  );
}
