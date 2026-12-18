import {HISTORY_ERAS} from '../data/heritageAndNature';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';
import {SafeImage} from './SafeImage';

interface HistorySectionProps {
  lang: Language;
}

export function HistorySection({lang}: HistorySectionProps) {
  const t = TRANSLATIONS[lang];
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="history"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-white reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
            {t.history.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
            {t.history.heading}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{t.history.lead}</p>
        </div>

        {/* Clean editorial timeline with hairline rules and generous rhythm */}
        <ol className="mt-14 divide-y divide-slate-200 border-t border-b border-slate-200">
          {HISTORY_ERAS.map((era, index) => (
            <li
              key={era.id}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Era index & date column */}
              <div className="lg:col-span-3 space-y-1.5">
                <p className="text-xs font-semibold text-[#0369A1] tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="font-display text-lg font-semibold text-[#0B1F3A] tabular-nums">
                  {getLocalized(era.period, lang)}
                </p>
                <p className="text-sm text-slate-500">{getLocalized(era.rulerOrOrigin, lang)}</p>
              </div>

              {/* Narrative column */}
              <div className={era.image ? 'lg:col-span-5' : 'lg:col-span-9'}>
                <p className="text-xs font-medium text-slate-500">
                  {getLocalized(era.subtitle, lang)}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0B1F3A]">
                  {getLocalized(era.title, lang)}
                </h3>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                  {getLocalized(era.summary, lang)}
                </p>
                <p className="mt-4 text-sm text-slate-700 leading-relaxed max-w-2xl">
                  <span className="font-semibold text-[#0B1F3A]">
                    {t.history.significanceLabel}:{' '}
                  </span>
                  {getLocalized(era.significance, lang)}
                </p>
              </div>

              {/* Optional archival photograph */}
              {era.image && (
                <div className="lg:col-span-4">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                    <SafeImage
                      src={era.image}
                      alt={getLocalized(era.imageAlt!, lang)}
                      fallbackTitle={getLocalized(era.title, lang)}
                      className={`w-full h-full object-cover ${
                        era.id === 'kurunegala-era' ? 'object-[50%_26%] scale-[1.28]' : 'object-center'
                      }`}
                    />
                  </div>
                </div>
              )}
            </li>
          ))}
        </ol>

        {/* Quiet centered editorial pull quote (hairline spacing, no thick left border) */}
        <figure className="mt-16 max-w-3xl mx-auto text-center">
          <blockquote className="font-display italic text-xl sm:text-2xl lg:text-[1.7rem] text-[#0B1F3A] leading-relaxed">
            {t.history.quote}
          </blockquote>
          <figcaption className="mt-4 text-xs sm:text-sm text-slate-500 tracking-wide">
            {t.history.quoteCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
