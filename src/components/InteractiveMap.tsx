import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {RotateCcw} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {MAP_LOCATIONS} from '../data/galleryAndMap';
import {TRANSLATIONS} from '../data/translations';
import {useReveal} from '../hooks/useReveal';
import type {Language, MapLocation} from '../types/portal';
import {getLocalized, getMapLocationById} from '../utils/portalLogic';

interface InteractiveMapProps {
  lang: Language;
  focusedLocationId: string | null;
  focusNonce: number;
  onOpenDestination: (destinationId: string) => void;
}

const DEFAULT_CENTER: [number, number] = [7.575, 80.32];
const DEFAULT_ZOOM = 10;

const PIN_COLORS: Record<MapLocation['kind'], string> = {
  city: '#0B1F3A',
  kingdom: '#0284C7',
  sacred: '#1E4475',
  nature: '#15803D',
};

function createPinIcon(kind: MapLocation['kind'], active: boolean): L.DivIcon {
  const fill = PIN_COLORS[kind];
  const size = active ? 32 : 24;
  return L.divIcon({
    className: 'kurunegala-pin',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="${
      active ? 10 : 8
    }" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5"/><circle cx="12" cy="12" r="3" fill="#FFFFFF"/></svg>`,
  });
}

function buildPopupElement(
  loc: MapLocation,
  lang: Language,
  openDetailsLabel: string,
  onOpenDestination: (id: string) => void,
): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'p-4 pr-8 text-slate-800';

  const kicker = document.createElement('p');
  kicker.className = 'text-xs font-semibold text-[#0369A1]';
  kicker.textContent = `${getLocalized(loc.kindLabel, lang)} · ${getLocalized(loc.area, lang)}`;
  wrapper.appendChild(kicker);

  const title = document.createElement('h4');
  title.className = 'mt-1 font-display text-base font-semibold text-[#0B1F3A]';
  title.textContent = getLocalized(loc.name, lang);
  wrapper.appendChild(title);

  const summary = document.createElement('p');
  summary.className = 'kurunegala-popup-summary text-xs text-slate-600 leading-relaxed';
  summary.textContent = getLocalized(loc.summary, lang);
  wrapper.appendChild(summary);

  if (loc.destinationId) {
    const destId = loc.destinationId;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      'mt-3 text-xs font-semibold text-[#0284C7] hover:text-[#0B1F3A] underline underline-offset-2 cursor-pointer bg-transparent border-0 p-0';
    btn.textContent = openDetailsLabel;
    btn.addEventListener('click', () => onOpenDestination(destId));
    wrapper.appendChild(btn);
  }

  return wrapper;
}

export function InteractiveMap({
  lang,
  focusedLocationId,
  focusNonce,
  onOpenDestination,
}: InteractiveMapProps) {
  const t = TRANSLATIONS[lang];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const onOpenRef = useRef(onOpenDestination);
  const [selectedId, setSelectedId] = useState<string>('kurunegala-city');
  const {ref, visible} = useReveal<HTMLElement>();

  onOpenRef.current = onOpenDestination;

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) {
      return;
    }

    const map = L.map(el, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const markers = new Map<string, L.Marker>();
    for (const loc of MAP_LOCATIONS) {
      const marker = L.marker(loc.coords, {
        icon: createPinIcon(loc.kind, loc.id === 'kurunegala-city'),
        title: loc.name.en,
        alt: loc.name.en,
      }).addTo(map);

      marker.on('click', () => {
        setSelectedId(loc.id);
      });

      markers.set(loc.id, marker);
    }

    mapRef.current = map;
    markersRef.current = markers;

    // Ensure accurate sizing after layout settles
    const timer = window.setTimeout(() => map.invalidateSize(), 250);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Refresh localized popup content and marker titles when language changes
  useEffect(() => {
    const openLabel = TRANSLATIONS[lang].map.openDetails;
    for (const loc of MAP_LOCATIONS) {
      const marker = markersRef.current.get(loc.id);
      if (!marker) {
        continue;
      }
      const wasOpen = marker.isPopupOpen();
      const popupNode = buildPopupElement(loc, lang, openLabel, (destId) => {
        onOpenRef.current(destId);
      });
      marker.bindPopup(popupNode, {maxWidth: 280});
      if (wasOpen) {
        marker.openPopup();
      }
      const iconEl = marker.getElement();
      if (iconEl) {
        iconEl.setAttribute('aria-label', getLocalized(loc.name, lang));
      }
    }
  }, [lang]);

  // Update active marker styling when selectedId changes
  useEffect(() => {
    for (const loc of MAP_LOCATIONS) {
      const marker = markersRef.current.get(loc.id);
      if (marker) {
        marker.setIcon(createPinIcon(loc.kind, loc.id === selectedId));
      }
    }
  }, [selectedId]);

  const focusLocation = (id: string, openPopup: boolean) => {
    const loc = getMapLocationById(MAP_LOCATIONS, id);
    const map = mapRef.current;
    const marker = markersRef.current.get(id);
    if (!loc) {
      return;
    }
    setSelectedId(id);
    if (map && marker) {
      const isCentral =
        id === 'kurunegala-city' || id === 'athugala' || id === 'kurunegala-lake';
      map.flyTo(loc.coords, isCentral ? 14 : 12, {duration: 0.65});
      if (openPopup) {
        marker.openPopup();
      }
    }
  };

  // React to external "View on Map" requests
  useEffect(() => {
    if (!focusedLocationId || focusNonce === 0) {
      return;
    }
    focusLocation(focusedLocationId, true);
  }, [focusedLocationId, focusNonce]);

  const handleReset = () => {
    const map = mapRef.current;
    if (map) {
      map.closePopup();
      map.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, {duration: 0.6});
    }
    setSelectedId('kurunegala-city');
  };

  return (
    <section
      id="map"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 bg-[#F4F8FC] border-y border-slate-200/80 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0369A1] tracking-wide mb-3">
              {t.map.kicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] tracking-tight">
              {t.map.heading}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">{t.map.lead}</p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-sm font-medium text-[#0B1F3A] transition-colors whitespace-nowrap self-start sm:self-end cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.map.resetView}</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Clickable location directory */}
          <div className="lg:col-span-4 rounded-xl bg-white border border-slate-200/90 overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-200">
              <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                {t.map.directoryTitle}
              </h3>
            </div>
            <div className="divide-y divide-slate-100 overflow-y-auto max-h-[480px]">
              {MAP_LOCATIONS.map((loc) => {
                const active = selectedId === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => focusLocation(loc.id, true)}
                    aria-pressed={active}
                    className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer ${
                      active ? 'bg-[#E0F2FE]/65' : 'hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      <span
                        className={`font-medium ${
                          loc.kind === 'nature'
                            ? 'text-[#15803D]'
                            : loc.kind === 'kingdom'
                              ? 'text-[#0369A1]'
                              : 'text-[#0B1F3A]'
                        }`}
                      >
                        {getLocalized(loc.kindLabel, lang)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{getLocalized(loc.area, lang)}</span>
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">
                      {getLocalized(loc.name, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Leaflet map container */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={containerRef}
              data-testid="leaflet-map"
              data-selected-location={selectedId}
              aria-label={t.map.heading}
              className="w-full h-[420px] lg:h-full lg:min-h-[540px] rounded-xl border border-slate-200/90 overflow-hidden"
            />
            <p className="mt-2.5 text-xs text-slate-500">{t.map.attributionNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
