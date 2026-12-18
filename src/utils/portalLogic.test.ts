import assert from 'node:assert/strict';
import test from 'node:test';
import {DESTINATIONS} from '../data/destinations';
import {GALLERY_CATEGORIES, GALLERY_ITEMS, MAP_LOCATIONS} from '../data/galleryAndMap';
import {HISTORY_ERAS, NATURE_PILLARS, SIGHTSEEING_ROUTES} from '../data/heritageAndNature';
import {TRANSLATIONS} from '../data/translations';
import {
  filterDestinations,
  filterGalleryItems,
  getAdjacentIndex,
  getGalleryCategoryCount,
  getLocalized,
  getMapLocationById,
  hasFormErrors,
  resolveInitialLanguage,
  validateContactForm,
} from './portalLogic';

test('getLocalized selects English or Sinhala string', () => {
  const sample = {en: 'Kurunegala', si: 'කුරුණෑගල'};
  assert.equal(getLocalized(sample, 'en'), 'Kurunegala');
  assert.equal(getLocalized(sample, 'si'), 'කුරුණෑගල');
});

test('resolveInitialLanguage defaults safely to English', () => {
  assert.equal(resolveInitialLanguage('si'), 'si');
  assert.equal(resolveInitialLanguage('en'), 'en');
  assert.equal(resolveInitialLanguage(null), 'en');
  assert.equal(resolveInitialLanguage('fr'), 'en');
});

test('filterDestinations returns all 8 destinations and filters accurately', () => {
  assert.equal(filterDestinations(DESTINATIONS, 'all').length, 8);
  assert.equal(filterDestinations(DESTINATIONS, 'kingdoms').length, 3);
  assert.equal(filterDestinations(DESTINATIONS, 'sacred').length, 2);
  assert.equal(filterDestinations(DESTINATIONS, 'nature').length, 3);
});

test('every destination has non-empty EN/SI copy and links to a valid map location', () => {
  for (const dest of DESTINATIONS) {
    assert.ok(dest.name.en.trim().length > 0, `Missing EN name for ${dest.id}`);
    assert.ok(dest.name.si.trim().length > 0, `Missing SI name for ${dest.id}`);
    assert.ok(dest.shortDescription.en.trim().length > 0);
    assert.ok(dest.shortDescription.si.trim().length > 0);
    assert.ok(dest.highlights.length >= 2);
    assert.ok(dest.image || dest.plateVariant, `${dest.id} needs image or plateVariant`);
    const mapLoc = getMapLocationById(MAP_LOCATIONS, dest.mapId);
    assert.ok(mapLoc, `Destination ${dest.id} references missing mapId ${dest.mapId}`);
  }
});

test('gallery filters and counts match items without empty categories', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  for (const cat of GALLERY_CATEGORIES) {
    const count = getGalleryCategoryCount(GALLERY_ITEMS, cat.id);
    assert.ok(count >= 1, `Gallery category ${cat.id} should contain at least one item`);
    assert.equal(count, filterGalleryItems(GALLERY_ITEMS, cat.id).length);
  }
});

test('getAdjacentIndex wraps cleanly forward and backward', () => {
  assert.equal(getAdjacentIndex(0, 5, 1), 1);
  assert.equal(getAdjacentIndex(4, 5, 1), 0);
  assert.equal(getAdjacentIndex(0, 5, -1), 4);
  assert.equal(getAdjacentIndex(2, 5, -2), 0);
  assert.equal(getAdjacentIndex(0, 0, 1), -1);
});

test('map coordinates lie within Kurunegala District / Sri Lanka geographic bounds', () => {
  const requiredIds = [
    'kurunegala-city',
    'athugala',
    'kurunegala-lake',
    'yapahuwa',
    'ridi-viharaya',
    'dambadeniya',
    'panduwasnuwara',
  ];
  for (const id of requiredIds) {
    assert.ok(getMapLocationById(MAP_LOCATIONS, id), `Missing required map marker ${id}`);
  }
  for (const loc of MAP_LOCATIONS) {
    const [lat, lng] = loc.coords;
    assert.ok(lat >= 7.1 && lat <= 8.2, `Latitude out of Kurunegala bounds for ${loc.id}: ${lat}`);
    assert.ok(lng >= 79.8 && lng <= 80.8, `Longitude out of Kurunegala bounds for ${loc.id}: ${lng}`);
  }
});

test('validateContactForm enforces required fields and email format in both languages', () => {
  const emptyEn = validateContactForm({name: '  ', email: '', subject: '', message: ''}, 'en');
  assert.equal(hasFormErrors(emptyEn), true);
  assert.equal(emptyEn.name, TRANSLATIONS.en.contact.form.errors.nameRequired);
  assert.equal(emptyEn.email, TRANSLATIONS.en.contact.form.errors.emailRequired);
  assert.equal(emptyEn.message, TRANSLATIONS.en.contact.form.errors.messageRequired);

  const invalidSi = validateContactForm(
    {name: 'කමල්', email: 'not-an-email', subject: '', message: 'කෙටි'},
    'si',
  );
  assert.equal(hasFormErrors(invalidSi), true);
  assert.equal(invalidSi.email, TRANSLATIONS.si.contact.form.errors.emailInvalid);
  assert.equal(invalidSi.message, TRANSLATIONS.si.contact.form.errors.messageShort);

  const valid = validateContactForm(
    {
      name: 'Nadeesha Perera',
      email: 'nadeesha@example.com',
      subject: 'Trip question',
      message: 'Planning a heritage visit to Yapahuwa and Arankele next month.',
    },
    'en',
  );
  assert.equal(hasFormErrors(valid), false);
});

test('required headings, taglines, and editorial lists are populated', () => {
  assert.equal(TRANSLATIONS.en.hero.title, 'KURUNEGALA');
  assert.equal(TRANSLATIONS.en.hero.subtitle, 'The Historic City of Sri Lanka');
  assert.equal(TRANSLATIONS.si.hero.title, 'කුරුණෑගල – ශ්‍රී ලංකාවේ ඓතිහාසික නගරය');
  assert.equal(
    TRANSLATIONS.en.hero.tagline,
    'Discover History. Explore Nature. Experience Kurunegala.',
  );
  assert.equal(
    TRANSLATIONS.si.hero.tagline,
    'ඉතිහාසය සොයා යන්න. සොබාදහම විඳින්න. කුරුණෑගල අත්විඳින්න.',
  );
  assert.equal(HISTORY_ERAS.length, 5);
  assert.equal(NATURE_PILLARS.length, 4);
  assert.equal(SIGHTSEEING_ROUTES.length, 3);
});
