import {IMAGES} from '../data/destinations';
import {NATURE_PILLARS} from '../data/heritageAndNature';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';
import {SafeImage} from './SafeImage';

interface NatureSectionProps {
  lang: Language;
}

export function NatureSection({lang}: NatureSectionProps) {
  const t = TRANSLATIONS[lang];
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="nature"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-[#0B1F3A] text-white reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-300 tracking-wide mb-3">
            {t.nature.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
            {t.nature.heading}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">{t.nature.lead}</p>
        </div>

        {/* Full-width atmospheric forest photograph */}
        <figure className="mt-12">
          <div className="relative aspect-[16/9] lg:aspect-[21/9] rounded-xl overflow-hidden bg-[#061428]">
            <SafeImage
              src={IMAGES.arankele}
              alt={t.nature.bannerCaption}
              fallbackTitle={t.nature.kicker}
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061428]/70 via-transparent to-transparent"
            />
          </div>
          <figcaption className="mt-3 text-xs font-display italic text-slate-300/85">
            {t.nature.bannerCaption}
          </figcaption>
        </figure>

        {/* Four hairline-divided nature pillars */}
        <div className="mt-14 pt-10 border-t border-white/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {NATURE_PILLARS.map((pillar) => (
            <article key={pillar.id} className="space-y-3">
              <div className="flex items-center gap-3 text-xs text-emerald-300 font-semibold tabular-nums">
                <span>{pillar.number}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                {getLocalized(pillar.title, lang)}
              </h3>
              <p className="text-xs text-sky-200/85 leading-relaxed">
                {getLocalized(pillar.subtitle, lang)}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {getLocalized(pillar.description, lang)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
