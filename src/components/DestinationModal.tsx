import {MapPin, X} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {TRANSLATIONS} from '../data/translations';
import type {Destination, Language} from '../types/portal';
import {getLocalized} from '../utils/portalLogic';
import {EditorialPlate} from './EditorialPlate';
import {SafeImage} from './SafeImage';

interface DestinationModalProps {
  destination: Destination | null;
  lang: Language;
  onClose: () => void;
  onLocateOnMap: (mapId: string) => void;
}

export function DestinationModal({
  destination,
  lang,
  onClose,
  onLocateOnMap,
}: DestinationModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!destination) {
      return;
    }
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.classList.add('overflow-hidden');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="destination-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="absolute inset-0 bg-[#061428]/70 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={t.tourism.modal.close}
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#061428]/70 hover:bg-[#061428] text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {destination.image ? (
          <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
            <SafeImage
              src={destination.image}
              alt={getLocalized(destination.imageAlt!, lang)}
              fallbackTitle={getLocalized(destination.name, lang)}
              className={`w-full h-full object-cover ${
                destination.id === 'athugala' ? 'object-[50%_24%] scale-[1.35]' : 'object-center'
              }`}
            />
          </div>
        ) : (
          <EditorialPlate
            variant={destination.plateVariant!}
            plateLabel={t.tourism.plateLabel}
            coordinates={destination.coordinatesLabel}
            className="aspect-[16/9] w-full"
          />
        )}

        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-semibold text-[#0369A1] tracking-wide">
            {getLocalized(destination.categoryLabel, lang)}
          </p>
          <h3
            id="destination-modal-title"
            className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]"
          >
            {getLocalized(destination.name, lang)}
          </h3>

          <dl className="mt-6 py-4 border-y border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <dt className="text-xs text-slate-500">{t.tourism.modal.location}</dt>
              <dd className="mt-1 font-medium text-[#0B1F3A]">
                {getLocalized(destination.location, lang)}
              </dd>
            </div>
            {destination.era && (
              <div>
                <dt className="text-xs text-slate-500">{t.tourism.modal.periodOrScale}</dt>
                <dd className="mt-1 font-medium text-[#0B1F3A] tabular-nums">
                  {getLocalized(destination.era, lang)}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs text-slate-500">{t.tourism.modal.coordinates}</dt>
              <dd className="mt-1 font-medium text-[#0B1F3A] tabular-nums">
                {destination.coordinatesLabel}
              </dd>
            </div>
          </dl>

          <p className="mt-6 text-[15.5px] text-slate-700 leading-relaxed">
            {getLocalized(destination.fullDescription, lang)}
          </p>

          <div className="mt-6">
            <h4 className="font-display text-lg font-semibold text-[#0B1F3A]">
              {t.tourism.modal.historyHeading}
            </h4>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {getLocalized(destination.historicalNote, lang)}
            </p>
          </div>

          <div className="mt-6">
            <h4 className="font-display text-lg font-semibold text-[#0B1F3A]">
              {t.tourism.modal.highlightsHeading}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
              {destination.highlights.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {getLocalized(item, lang)}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                const targetId = destination.mapId;
                onClose();
                onLocateOnMap(targetId);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.tourism.modal.locateButton}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {lang === 'si' ? 'වසන්න' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
