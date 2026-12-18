import {SIGHTSEEING_ROUTES, TRAVEL_TIPS} from '../data/heritageAndNature';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';

interface TravelGuideSectionProps {
  lang: Language;
}

export function TravelGuideSection({lang}: TravelGuideSectionProps) {
  const t = TRANSLATIONS[lang];
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="guide"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-white reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
            {t.guide.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
            {t.guide.heading}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{t.guide.lead}</p>
        </div>

        {/* Suggested sightseeing routes */}
        <div className="mt-14">
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A] mb-6">
            {t.guide.routesTitle}
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {SIGHTSEEING_ROUTES.map((route) => (
              <article
                key={route.id}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-xl bg-[#F4F8FC] border border-slate-200/85"
              >
                <div>
                  <p className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-semibold text-[#0369A1] tabular-nums">
                      {route.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{getLocalized(route.focus, lang)}</span>
                  </p>
                  <h4 className="mt-2.5 font-display text-xl font-semibold text-[#0B1F3A]">
                    {getLocalized(route.title, lang)}
                  </h4>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {getLocalized(route.description, lang)}
                  </p>
                </div>

                <ol className="mt-6 pt-5 border-t border-slate-200/80 space-y-2 text-sm text-[#0B1F3A] list-decimal pl-5">
                  {route.stops.map((stop) => (
                    <li key={stop.en} className="font-medium">
                      {getLocalized(stop, lang)}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>

        {/* Transportation & Visitor Tips */}
        <div className="mt-16 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              {t.guide.transportTitle}
            </h3>
            <div className="divide-y divide-slate-100">
              {t.guide.transportItems.map((item) => (
                <div key={item.title} className="py-4 first:pt-0">
                  <h4 className="text-base font-semibold text-[#0B1F3A]">{item.title}</h4>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              {t.guide.tipsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {TRAVEL_TIPS.map((tip, idx) => (
                <div key={tip.title.en} className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#15803D] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h4 className="text-base font-semibold text-[#0B1F3A]">
                    {getLocalized(tip.title, lang)}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {getLocalized(tip.text, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
