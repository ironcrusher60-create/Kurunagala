import {
  BORDERING_DISTRICTS,
  DISTRICT_DIVISIONS_SAMPLE,
  DISTRICT_FACTS,
  DISTRICT_LANDMARKS,
  DISTRICT_ROADS,
  DISTRICT_TOWNS,
} from '../data/heritageAndNature';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';

interface DistrictSectionProps {
  lang: Language;
}

export function DistrictSection({lang}: DistrictSectionProps) {
  const t = TRANSLATIONS[lang];
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="district"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-white reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
            {t.district.kicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
            {t.district.heading}
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">{t.district.lead}</p>
        </div>

        {/* Institutional two-column profile & transport */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#0B1F3A] pb-3 border-b border-slate-200">
              {t.district.overviewTitle}
            </h3>
            <dl className="divide-y divide-slate-100">
              {DISTRICT_FACTS.map((fact) => (
                <div
                  key={fact.label.en}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-5 text-sm text-slate-500">
                    {getLocalized(fact.label, lang)}
                  </dt>
                  <dd className="sm:col-span-7 text-sm font-medium text-[#0B1F3A] tabular-nums">
                    {getLocalized(fact.value, lang)}
                  </dd>
                </div>
              ))}
              <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-5 text-sm text-slate-500">
                  {t.district.bordersTitle}
                </dt>
                <dd className="sm:col-span-7 text-sm text-slate-700 leading-relaxed">
                  {getLocalized(BORDERING_DISTRICTS, lang)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 space-y-10">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A] pb-3 border-b border-slate-200">
                {t.district.roadsTitle}
              </h3>
              <dl className="divide-y divide-slate-100">
                {DISTRICT_ROADS.map((road) => (
                  <div
                    key={road.code}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-3 text-sm font-semibold text-[#0369A1] tabular-nums">
                      {road.code}
                    </dt>
                    <dd className="sm:col-span-9 text-sm text-slate-700 leading-relaxed">
                      {getLocalized(road.detail, lang)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A] pb-3 border-b border-slate-200">
                {t.district.landmarksTitle}
              </h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700 list-disc pl-5">
                {DISTRICT_LANDMARKS.map((landmark) => (
                  <li key={landmark.en} className="leading-relaxed">
                    {getLocalized(landmark, lang)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Towns & 30 Divisional Secretariats */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
              {t.district.townsTitle}
            </h3>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-700 leading-loose">
              {DISTRICT_TOWNS.map((town, idx) => (
                <span key={town.en}>
                  {getLocalized(town, lang)}
                  {idx < DISTRICT_TOWNS.length - 1 && (
                    <span className="text-slate-400 mx-2" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
              {t.district.divisionsTitle}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
              {t.district.divisionsNote}
            </p>
            <p className="mt-4 text-sm text-slate-700 leading-loose">
              {DISTRICT_DIVISIONS_SAMPLE.map((div, idx) => (
                <span key={div.en}>
                  {getLocalized(div, lang)}
                  {idx < DISTRICT_DIVISIONS_SAMPLE.length - 1 && (
                    <span className="text-slate-400 mx-2" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
