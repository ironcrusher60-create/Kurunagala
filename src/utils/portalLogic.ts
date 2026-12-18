import {TRANSLATIONS} from '../data/translations';
import type {
  ContactFormErrors,
  ContactFormState,
  Destination,
  DestinationCategory,
  GalleryCategory,
  GalleryItem,
  Language,
  LocalizedText,
  MapLocation,
} from '../types/portal';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getLocalized(text: LocalizedText, lang: Language): string {
  return lang === 'si' ? text.si : text.en;
}

export function filterDestinations(
  destinations: Destination[],
  category: DestinationCategory,
): Destination[] {
  if (category === 'all') {
    return destinations;
  }
  return destinations.filter((item) => item.category === category);
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.categories.includes(category));
}

export function getGalleryCategoryCount(
  items: GalleryItem[],
  category: GalleryCategory,
): number {
  return filterGalleryItems(items, category).length;
}

export function getAdjacentIndex(
  currentIndex: number,
  length: number,
  delta: number,
): number {
  if (length <= 0) {
    return -1;
  }
  return (((currentIndex + delta) % length) + length) % length;
}

export function getMapLocationById(
  locations: MapLocation[],
  id: string | null,
): MapLocation | undefined {
  if (!id) {
    return undefined;
  }
  return locations.find((loc) => loc.id === id);
}

export function validateContactForm(
  state: ContactFormState,
  lang: Language,
): ContactFormErrors {
  const errCopy = TRANSLATIONS[lang].contact.form.errors;
  const errors: ContactFormErrors = {};

  const trimmedName = state.name.trim();
  const trimmedEmail = state.email.trim();
  const trimmedMessage = state.message.trim();

  if (!trimmedName) {
    errors.name = errCopy.nameRequired;
  }

  if (!trimmedEmail) {
    errors.email = errCopy.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = errCopy.emailInvalid;
  }

  if (!trimmedMessage) {
    errors.message = errCopy.messageRequired;
  } else if (trimmedMessage.length < 10) {
    errors.message = errCopy.messageShort;
  }

  return errors;
}

export function hasFormErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function resolveInitialLanguage(stored: string | null): Language {
  return stored === 'si' ? 'si' : 'en';
}
