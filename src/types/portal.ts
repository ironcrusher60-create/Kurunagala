export type Language = 'en' | 'si';

export interface LocalizedText {
  en: string;
  si: string;
}

export type DestinationCategory = 'all' | 'kingdoms' | 'sacred' | 'nature';

export type EditorialPlateVariant = 'dambadeniya' | 'deduru-oya';

export interface Destination {
  id: string;
  category: Exclude<DestinationCategory, 'all'>;
  categoryLabel: LocalizedText;
  name: LocalizedText;
  era?: LocalizedText;
  location: LocalizedText;
  coordinatesLabel: string;
  mapId: string;
  image?: string;
  imageAlt?: LocalizedText;
  imagePositionClass?: string;
  plateVariant?: EditorialPlateVariant;
  featured?: boolean;
  wide?: boolean;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  historicalNote: LocalizedText;
  highlights: LocalizedText[];
}

export interface HistoryEra {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  rulerOrOrigin: LocalizedText;
  summary: LocalizedText;
  significance: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
}

export type GalleryCategory =
  | 'all'
  | 'city'
  | 'kingdoms'
  | 'temples'
  | 'nature'
  | 'cultural';

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
  categories: Exclude<GalleryCategory, 'all'>[];
  wide?: boolean;
}

export interface NaturePillar {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export interface MapLocation {
  id: string;
  name: LocalizedText;
  kind: 'city' | 'kingdom' | 'sacred' | 'nature';
  kindLabel: LocalizedText;
  coords: [number, number];
  summary: LocalizedText;
  area: LocalizedText;
  destinationId?: string;
}

export interface SightseeingRoute {
  id: string;
  number: string;
  title: LocalizedText;
  focus: LocalizedText;
  stops: LocalizedText[];
  description: LocalizedText;
}

export interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  submittedAt: string;
}
