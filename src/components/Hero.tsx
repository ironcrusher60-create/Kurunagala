import {ArrowDown, ArrowRight} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {IMAGES} from '../data/destinations';
import {TRANSLATIONS} from '../data/translations';
import type {Language} from '../types/portal';

interface HeroProps {
  lang: Language;
}

export function Hero({lang}: HeroProps) {
  const t = TRANSLATIONS[lang];
  const bgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = bgRef.current;
    if (
      !img ||
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 900);
      img.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.06)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[680px] h-svh max-h-[960px] w-full overflow-hidden bg-[#061428] flex flex-col justify-end"
    >
      {/* Full-bleed Athugala & Kurunegala Lake photograph with compositor parallax */}
      <img
        ref={bgRef}
        src={IMAGES.lakeAndAthugala}
        alt={
          lang === 'si'
            ? 'කුරුණෑගල වැවට ඉහළින් නැගී සිටින ඇතුගල පර්වතය සහ සමාධි බුද්ධ ප්‍රතිමාව'
            : 'Athugala Rock crowned by the white seated Buddha statue rising above Kurunegala Lake and lush tropical trees'
        }
        referrerPolicy="no-referrer"
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform scale-[1.06]"
      />

      {/* Measured contrast scrim for crisp WCAG legibility while showcasing the summit and reflection */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#061428]/70 via-[#061428]/30 to-[#061428]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#061428]/72 via-[#061428]/25 to-transparent"
      />

      {/* Hero foreground content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10 sm:pb-12">
        <div className="max-w-3xl">
          <p className="animate-hero-1 text-sm font-medium text-sky-200 tracking-wide mb-4">
            {t.hero.kicker}
          </p>

          <h1
            className={`animate-hero-2 font-display font-semibold text-white tracking-tight ${
              lang === 'si'
                ? 'text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.28]'
                : 'text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.05]'
            }`}
          >
            {t.hero.title}
          </h1>

          <p
            className={`animate-hero-2 mt-3 font-display font-medium text-sky-100/95 ${
              lang === 'si'
                ? 'text-lg sm:text-xl'
                : 'text-xl sm:text-2xl lg:text-[1.75rem]'
            }`}
          >
            {t.hero.subtitle}
          </p>

          <p className="animate-hero-3 mt-5 text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
            {t.hero.tagline}
          </p>

          <div className="animate-hero-4 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#tourism"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm sm:text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shadow-sm"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/40 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-[15px] font-semibold backdrop-blur-xs transition-colors duration-150 whitespace-nowrap"
            >
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Quiet architectural fact ledger strip */}
        <div className="animate-hero-4 mt-12 sm:mt-14 pt-6 border-t border-white/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 flex-1">
            {t.hero.stripItems.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-sky-200/85 mb-1">{item.label}</dt>
                <dd className="text-sm sm:text-[15px] font-medium text-white tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="#about"
            className="hidden lg:inline-flex items-center gap-2 text-xs font-medium text-sky-100/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
