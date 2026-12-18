import {ArrowRight, MapPin} from 'lucide-react';
import {useState} from 'react';
import {DESTINATIONS} from '../data/destinations';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Destination, DestinationCategory, Language} from '../types/portal';
import {filterDestinations, getLocalized} from '../utils/portalLogic';
import {EditorialPlate} from './EditorialPlate';
import {SafeImage} from './SafeImage';

interface TourismSectionProps {
  lang: Language;
  onSelectDestination: (destination: Destination) => void;
  onLocateOnMap: (mapId: string) => void;
}

export function TourismSection({
  lang,
  onSelectDestination,
  onLocateOnMap,
}: TourismSectionProps) {
  const t = TRANSLATIONS[lang];
  const [category, setCategory] = useState<DestinationCategory>('all');
  const {ref, visible} = useReveal<HTMLElement>();

  const filtered = filterDestinations(DESTINATIONS, category);
  const featuredDest = filtered.find((d) => d.featured);
  const photoDests = filtered.filter((d) => d.image && !d.featured);
  const plateDests = filtered.filter((d) => d.plateVariant);

  const filterOptions: {id: DestinationCategory; label: string}[] = [
    {id: 'all', label: t.tourism.filters.all},
    {id: 'kingdoms', label: t.tourism.filters.kingdoms},
    {id: 'sacred', label: t.tourism.filters.sacred},
    {id: 'nature', label: t.tourism.filters.nature},
  ];

  const photoGridClass =
    category === 'all'
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : photoDests.length === 1
        ? 'grid-cols-1 max-w-2xl'
        : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      id="tourism"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-[#F4F8FC] border-y border-slate-200/80 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header & single-row interactive filter bar */}
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
              {t.tourism.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              {t.tourism.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {t.tourism.lead}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.tourism.kicker}
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((opt) => {
              const active = category === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategory(opt.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0B1F3A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Attractions showcase anchor */}
        <div id="attractions" className="mt-12 space-y-8" data-testid="destinations-grid">
          {filtered.length === 0 && (
            <p className="py-12 text-center text-slate-600">{t.tourism.emptyState}</p>
          )}

          {/* Lead signature spotlight: Athugala Rock */}
          {featuredDest && featuredDest.image && (
            <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-white border border-slate-200/90 transition-shadow duration-200 hover:shadow-md">
              <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] overflow-hidden bg-slate-100">
                <SafeImage
                  src={featuredDest.image}
                  alt={getLocalized(featuredDest.imageAlt!, lang)}
                  fallbackTitle={getLocalized(featuredDest.name, lang)}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                    featuredDest.imagePositionClass ?? 'object-center group-hover:scale-[1.03]'
                  }`}
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[#0369A1] font-semibold">
                      {t.tourism.featuredLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{getLocalized(featuredDest.location, lang)}</span>
                    {featuredDest.era && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {getLocalized(featuredDest.era, lang)}
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                    {getLocalized(featuredDest.name, lang)}
                  </h3>
                  <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
                    {getLocalized(featuredDest.shortDescription, lang)}
                  </p>
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                    {getLocalized(featuredDest.historicalNote, lang)}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(featuredDest)}
                    aria-label={`${t.tourism.exploreMore}: ${getLocalized(featuredDest.name, lang)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#133159] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.tourism.exploreMore}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onLocateOnMap(featuredDest.mapId)}
                    aria-label={`${t.tourism.viewOnMap}: ${getLocalized(featuredDest.name, lang)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0369A1] hover:text-[#0B1F3A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t.tourism.viewOnMap}</span>
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Primary photographic destination cards */}
          {photoDests.length > 0 && (
            <div className={`grid ${photoGridClass} gap-6 lg:gap-8 items-stretch`}>
              {photoDests.map((dest) => {
                const spanWide = category === 'all' && dest.wide;
                return (
                  <article
                    key={dest.id}
                    className={`group flex flex-col rounded-xl overflow-hidden bg-white border border-slate-200/90 transition-shadow duration-200 hover:shadow-md ${
                      spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div className="relative overflow-hidden bg-slate-100 aspect-[4/3] lg:aspect-auto lg:h-[300px]">
                      <SafeImage
                        src={dest.image!}
                        alt={getLocalized(dest.imageAlt!, lang)}
                        fallbackTitle={getLocalized(dest.name, lang)}
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                          dest.imagePositionClass ?? 'object-center group-hover:scale-[1.03]'
                        }`}
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-medium text-[#0369A1]">
                            {getLocalized(dest.categoryLabel, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getLocalized(dest.location, lang)}</span>
                        </p>
                        <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                          {getLocalized(dest.name, lang)}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {getLocalized(dest.shortDescription, lang)}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectDestination(dest)}
                          aria-label={`${t.tourism.exploreMore}: ${getLocalized(dest.name, lang)}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{t.tourism.exploreMore}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onLocateOnMap(dest.mapId)}
                          aria-label={`${t.tourism.viewOnMap}: ${getLocalized(dest.name, lang)}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0369A1] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.tourism.viewOnMap}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Companion editorial cartographic plates: Dambadeniya & Deduru Oya */}
          {plateDests.length > 0 && (
            <div className="pt-6">
              <div className="mb-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  {t.tourism.companionHeading}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {t.tourism.companionNote}
                </p>
              </div>
              <div
                className={`grid gap-6 lg:gap-8 items-stretch ${
                  plateDests.length === 1 ? 'grid-cols-1 max-w-2xl' : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {plateDests.map((dest) => (
                  <article
                    key={dest.id}
                    className="flex flex-col rounded-xl overflow-hidden bg-white border border-slate-200/90 transition-shadow duration-200 hover:shadow-md"
                  >
                    <EditorialPlate
                      variant={dest.plateVariant!}
                      plateLabel={t.tourism.plateLabel}
                      coordinates={dest.coordinatesLabel}
                      className="aspect-[16/9]"
                    />
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span
                            className={`font-medium ${
                              dest.category === 'kingdoms' ? 'text-[#0369A1]' : 'text-[#15803D]'
                            }`}
                          >
                            {getLocalized(dest.categoryLabel, lang)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{getLocalized(dest.location, lang)}</span>
                          {dest.era && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {getLocalized(dest.era, lang)}
                              </span>
                            </>
                          )}
                        </p>
                        <h4 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#0B1F3A]">
                          {getLocalized(dest.name, lang)}
                        </h4>
                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                          {getLocalized(dest.shortDescription, lang)}
                        </p>
                      </div>
                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectDestination(dest)}
                          aria-label={`${t.tourism.exploreMore}: ${getLocalized(dest.name, lang)}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>{t.tourism.exploreMore}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onLocateOnMap(dest.mapId)}
                          aria-label={`${t.tourism.viewOnMap}: ${getLocalized(dest.name, lang)}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0369A1] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.tourism.viewOnMap}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
