import {IMAGES} from '../data/destinations';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language} from '../types/portal';
import {SafeImage} from './SafeImage';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({lang}: AboutSectionProps) {
  const t = TRANSLATIONS[lang];
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-white reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
              {t.about.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight leading-tight">
              {t.about.heading}
            </h2>
            <p className="mt-5 text-lg text-slate-700 leading-relaxed max-w-2xl">
              {t.about.lead}
            </p>
            <div className="mt-6 space-y-4 text-[15.5px] text-slate-600 leading-relaxed max-w-2xl">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Stretched landscape media frame */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden bg-slate-100">
                <SafeImage
                  src={IMAGES.yapahuwa}
                  alt={t.about.imageCaption}
                  fallbackTitle={t.brand}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 text-xs font-display italic text-slate-500">
                {t.about.imageCaption}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Hairline-separated 4-column overview row (no nested card clutter) */}
        <div className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {t.about.pillars.map((pillar, index) => (
            <div key={pillar.title} className="space-y-2.5">
              <span className="text-xs font-semibold text-[#0369A1] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
