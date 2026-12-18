import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {GALLERY_CATEGORIES, GALLERY_ITEMS} from '../data/galleryAndMap';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {GalleryCategory, Language} from '../types/portal';
import {
  filterGalleryItems,
  getAdjacentIndex,
  getGalleryCategoryCount,
  getLocalized,
} from '../utils/portalLogic';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({lang}: GallerySectionProps) {
  const t = TRANSLATIONS[lang];
  const [category, setCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const {ref, visible} = useReveal<HTMLElement>();

  const items = filterGalleryItems(GALLERY_ITEMS, category);
  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }
    closeBtnRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : getAdjacentIndex(prev, items.length, 1),
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : getAdjacentIndex(prev, items.length, -1),
        );
      }
    };
    document.body.classList.add('overflow-hidden');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length]);

  const handleCategoryChange = (next: GalleryCategory) => {
    setCategory(next);
    setActiveIndex(null);
  };

  const gridClass =
    items.length === 1
      ? 'grid-cols-1 max-w-4xl mx-auto'
      : items.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="gallery"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-[#F4F8FC] border-y border-slate-200/80 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
              {t.gallery.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              {t.gallery.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {t.gallery.lead}
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="group"
            aria-label={t.gallery.kicker}
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              const count = getGalleryCategoryCount(GALLERY_ITEMS, cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-[#0B1F3A]'
                  }`}
                >
                  <span>{getLocalized(cat.label, lang)}</span>
                  <span
                    className={`text-xs tabular-nums ${
                      active ? 'text-sky-200' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive gallery grid */}
        <div className="mt-10" data-testid="gallery-grid">
          {items.length === 0 ? (
            <p className="py-12 text-center text-slate-600">{t.gallery.emptyState}</p>
          ) : (
            <div className={`grid ${gridClass} gap-6 items-stretch`}>
              {items.map((item, idx) => {
                const spanWide = category === 'all' && item.wide;
                const title = getLocalized(item.title, lang);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${t.gallery.openLabel} ${title}`}
                    className={`group relative block w-full min-w-0 text-left rounded-xl overflow-hidden bg-slate-200 focus-visible:outline-offset-2 cursor-pointer ${
                      items.length === 1
                        ? 'aspect-[16/9]'
                        : spanWide
                          ? 'md:col-span-2 lg:col-span-2 h-[280px] sm:h-[340px] lg:h-[380px]'
                          : 'h-[260px] sm:h-[320px] lg:h-[380px]'
                    }`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={getLocalized(item.alt, lang)}
                      fallbackTitle={title}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061428]/85 via-[#061428]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
                    />
                    <div className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#061428]/55 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 backdrop-blur-xs">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <p className="text-xs text-sky-200/90">
                        {getLocalized(item.location, lang)}
                      </p>
                      <h3 className="mt-1 font-display text-lg sm:text-xl font-medium text-white">
                        {title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Full-screen accessible lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getLocalized(activeItem.title, lang)}
          className="fixed inset-0 z-50 bg-[#061428]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between gap-4 text-white">
            <span className="text-sm text-sky-100/85 tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={t.gallery.lightbox.close}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center image + prev/next controls */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : getAdjacentIndex(prev, items.length, -1),
                  )
                }
                aria-label={t.gallery.lightbox.previous}
                className="absolute left-0 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={activeItem.src}
              alt={getLocalized(activeItem.alt, lang)}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? null : getAdjacentIndex(prev, items.length, 1),
                  )
                }
                aria-label={t.gallery.lightbox.next}
                className="absolute right-0 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Caption bar */}
          <div className="max-w-3xl mx-auto text-center pb-2">
            <h3 className="font-display text-lg sm:text-xl font-medium text-white">
              {getLocalized(activeItem.title, lang)}
            </h3>
            <p className="mt-1 text-sm text-slate-300 leading-relaxed">
              {getLocalized(activeItem.caption, lang)}
            </p>
            <p className="mt-1 text-xs text-sky-300">
              {getLocalized(activeItem.location, lang)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
