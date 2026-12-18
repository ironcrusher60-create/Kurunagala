import type {GalleryCategory, GalleryItem, LocalizedText, MapLocation} from '../types/portal';
import {IMAGES} from './destinations';

export const GALLERY_CATEGORIES: {id: GalleryCategory; label: LocalizedText}[] = [
  {id: 'all', label: {en: 'All', si: 'සියල්ල'}},
  {id: 'city', label: {en: 'Athugala & City', si: 'ඇතුගල සහ නගරය'}},
  {id: 'kingdoms', label: {en: 'Ancient Kingdoms', si: 'පුරාණ රාජධානි'}},
  {id: 'temples', label: {en: 'Temples & Monasteries', si: 'විහාරස්ථාන සහ ආරණ්‍ය'}},
  {id: 'nature', label: {en: 'Lakes & Landscapes', si: 'වැව් සහ සොබාදහම'}},
  {id: 'cultural', label: {en: 'Cultural Heritage', si: 'සංස්කෘතික උරුමය'}},
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-lake-athugala',
    src: IMAGES.lakeAndAthugala,
    alt: {
      en: 'Morning reflection of Athugala Rock and its white seated Buddha statue across Kurunegala Lake beside a tree-lined promenade',
      si: 'කුරුණෑගල වැවේ උදෑසන ජල තලයේ පරාවර්තනය වන ඇතුගල පර්වතය සහ සමාධි බුද්ධ ප්‍රතිමාව',
    },
    title: {
      en: 'Athugala & Kurunegala Lake at Morning',
      si: 'උදෑසන ඇතුගල සහ කුරුණෑගල වැව',
    },
    caption: {
      en: 'The granite silhouette of Athugala and neighboring Ibbagala reflected in the still waters of Kurunegala Wewa along the shaded walking path.',
      si: 'සෙවණ සහිත වැව් රවුම අසලින් දිස්වන කුරුණෑගල වැවේ නිසංසල දිය තලයේ ඇතුගල සහ ඉබ්බාගල පර්වතවල ඡායාව.',
    },
    location: {
      en: 'Central Kurunegala',
      si: 'කුරුණෑගල නගර මධ්‍යය',
    },
    categories: ['city', 'nature', 'cultural'],
    wide: true,
  },
  {
    id: 'gal-yapahuwa',
    src: IMAGES.yapahuwa,
    alt: {
      en: 'Steep carved 13th-century stone stairway flanked by sculpted lion statues at Yapahuwa rock fortress',
      si: 'යාපහුව පර්වත බලකොටුවේ සිංහ රූප සහිත කැටයම් කළ 13 වන සියවසේ ගල් පඩිපෙළ',
    },
    title: {
      en: 'Ceremonial Stairway of Yapahuwa',
      si: 'යාපහුව අලංකෘත සෝපාන පෙළ',
    },
    caption: {
      en: 'Late-afternoon light across the ornate 13th-century granite stairway and sculpted stone lions ascending Yapahuwa rock.',
      si: '13 වන සියවසේ කැටයම් කළ ගල් පඩිපෙළ සහ යාපහුව සිංහ මූර්ති මතට පතිත වන සැන්දෑ හිරු එළිය.',
    },
    location: {
      en: 'Yapahuwa, near Maho',
      si: 'යාපහුව, මහව අසල',
    },
    categories: ['kingdoms', 'nature', 'cultural'],
  },
  {
    id: 'gal-ridi',
    src: IMAGES.ridiViharaya,
    alt: {
      en: 'Whitewashed Kandyan-style cave shrines of Ridi Viharaya tucked under massive dark granite boulders',
      si: 'විශාල කළුගල් පර්වත යට පිහිටි රිදී විහාරයේ සුදු පිරියම් කළ ලෙන් විහාර',
    },
    title: {
      en: 'Courtyard of Ridi Viharaya',
      si: 'රිදී විහාර මළුව',
    },
    caption: {
      en: 'Stone steps and whitewashed tiled shrine roofs sheltered beneath towering weathered boulders in the hills of Ridigama.',
      si: 'රිදීගම කඳුකරයේ දැවැන්ත ගල් පර්වත යට පිහිටි ගල් පඩිපෙළ සහ සුදු පිරියම් කළ ලෙන් විහාර සංකීර්ණය.',
    },
    location: {
      en: 'Ridigama',
      si: 'රිදීගම',
    },
    categories: ['temples', 'cultural'],
  },
  {
    id: 'gal-arankele',
    src: IMAGES.arankele,
    alt: {
      en: 'Long mossy granite walking meditation path running through tall tropical forest trees at Arankele',
      si: 'අරන්කැලේ රක්ෂිත වනය මැදින් විහිදෙන පාසි බැඳුණු පුරාණ ගල් ඇතිරූ සක්මන් මළුව',
    },
    title: {
      en: 'Meditation Path at Arankele',
      si: 'අරන්කැලේ සක්මන් මළුව',
    },
    caption: {
      en: 'The ancient stone-paved Chankamana stretches quietly beneath dappled forest canopy inside the Arankele sanctuary.',
      si: 'අරන්කැලේ රක්ෂිත වන වියන යටින් නිසංසලව විහිදෙන පුරාණ ගල් ඇතිරූ චංකමන මාර්ගය.',
    },
    location: {
      en: 'Near Ibbagamuwa',
      si: 'ඉබ්බාගමුව අසල',
    },
    categories: ['temples', 'nature'],
  },
  {
    id: 'gal-panduwasnuwara',
    src: IMAGES.panduwasnuwara,
    alt: {
      en: 'Excavated red-brick royal palace ruins, moat, coconut palms, and white stupa at Panduwasnuwara',
      si: 'පඬුවස්නුවර කැණීම් කළ ගඩොල් රාජ මාලිගා නටබුන්, දිය අගල සහ සුදු චෛත්‍යය',
    },
    title: {
      en: 'Royal Citadel of Panduwasnuwara',
      si: 'පඬුවස්නුවර ඇතුළු නුවර',
    },
    caption: {
      en: 'Twelfth-century brick palace foundations, moated lawns, and a serene stupa at historic Parakramapura.',
      si: 'ඓතිහාසික පරාක්‍රමපුරයේ 12 වන සියවසට අයත් ගඩොල් මාලිගා පාදම්, දිය අගල සහ චෛත්‍යය.',
    },
    location: {
      en: 'Near Hettipola',
      si: 'හෙට්ටිපොළ අසල',
    },
    categories: ['kingdoms', 'cultural'],
  },
];

export const MAP_LOCATIONS: MapLocation[] = [
  {
    id: 'kurunegala-city',
    name: {en: 'Kurunegala City', si: 'කුරුණෑගල නගරය'},
    kind: 'city',
    kindLabel: {en: 'Provincial Capital', si: 'පළාත් අගනුවර'},
    coords: [7.4863, 80.3623],
    area: {en: 'Central District', si: 'මධ්‍යම දිස්ත්‍රික්කය'},
    summary: {
      en: 'Capital of the North Western Province and major crossroads linking the E04, A6, and A10 corridors.',
      si: 'වයඹ පළාතේ අගනුවර සහ E04, A6 සහ A10 මාර්ග යා කරන ප්‍රධාන මංසන්ධිය.',
    },
  },
  {
    id: 'athugala',
    name: {en: 'Athugala (Elephant Rock)', si: 'ඇතුගල (ඇතාගල)'},
    kind: 'nature',
    kindLabel: {en: 'Landmark & Viewpoint', si: 'ප්‍රධාන සන්ධිස්ථානය'},
    coords: [7.4883, 80.3712],
    area: {en: 'Central Kurunegala', si: 'කුරුණෑගල නගර මධ්‍යය'},
    summary: {
      en: 'Granite monolith rising approx. 316 m above sea level, crowned by the 88-foot white seated Buddha statue.',
      si: 'මුහුදු මට්ටමේ සිට මීටර් 316ක් පමණ උස පර්වතය සහ අඩි 88ක් උස සමාධි බුද්ධ ප්‍රතිමාව.',
    },
    destinationId: 'athugala',
  },
  {
    id: 'kurunegala-lake',
    name: {en: 'Kurunegala Lake', si: 'කුරුණෑගල වැව'},
    kind: 'nature',
    kindLabel: {en: 'Urban Reservoir', si: 'නාගරික වැව'},
    coords: [7.4981, 80.3688],
    area: {en: 'Beside Athugala', si: 'ඇතුගල පාමුල'},
    summary: {
      en: 'Scenic historic tank framed by mature shade trees and a lakeside walking promenade.',
      si: 'සෙවණ සහිත වැව් රවුමකින් වට වූ මනරම් ඓතිහාසික නාගරික වැව.',
    },
    destinationId: 'kurunegala-lake',
  },
  {
    id: 'yapahuwa',
    name: {en: 'Yapahuwa', si: 'යාපහුව'},
    kind: 'kingdom',
    kindLabel: {en: 'Ancient Kingdom', si: 'පුරාණ රාජධානිය'},
    coords: [7.8303, 80.3125],
    area: {en: 'Near Maho', si: 'මහව අසල'},
    summary: {
      en: 'Late 13th-century rock fortress capital famed for its ornamental carved stone stairway and lion sculptures.',
      si: 'කැටයම් කළ සෝපාන පෙළ සහ සිංහ රූප සඳහා ප්‍රසිද්ධ 13 වන සියවසේ රාජධානිය.',
    },
    destinationId: 'yapahuwa',
  },
  {
    id: 'ridi-viharaya',
    name: {en: 'Ridi Viharaya', si: 'රිදී විහාරය'},
    kind: 'sacred',
    kindLabel: {en: 'Historic Temple', si: 'ඓතිහාසික විහාරය'},
    coords: [7.5339, 80.4906],
    area: {en: 'Ridigama', si: 'රිදීගම'},
    summary: {
      en: 'Ancient cave monastery with 2nd-century BCE chronicle origins, Kandyan murals, and Dutch Delftware tiles.',
      si: 'ක්‍රි.පූ. 2 සියවසට දිවෙන ඓතිහාසික ලෙන් විහාරය, මහනුවර චිත්‍ර සහ ලන්දේසි පිඟන් ගඩොල්.',
    },
    destinationId: 'ridi-viharaya',
  },
  {
    id: 'arankele',
    name: {en: 'Arankele Monastery', si: 'අරන්කැලේ ආරණ්‍යය'},
    kind: 'sacred',
    kindLabel: {en: 'Forest Monastery', si: 'වන සෙනසුන'},
    coords: [7.6108, 80.4317],
    area: {en: 'Near Ibbagamuwa', si: 'ඉබ්බාගමුව අසල'},
    summary: {
      en: 'Tranquil ancient forest monastery featuring a stone walking meditation path and Padhanaghara ruins.',
      si: 'ගල් ඇතිරූ සක්මන් මළුව සහ පධානඝර නටබුන් සහිත නිසංසල වන සෙනසුන.',
    },
    destinationId: 'arankele',
  },
  {
    id: 'dambadeniya',
    name: {en: 'Dambadeniya', si: 'දඹදෙණිය'},
    kind: 'kingdom',
    kindLabel: {en: 'Ancient Kingdom', si: 'පුරාණ රාජධානිය'},
    coords: [7.3672, 80.1578],
    area: {en: 'Near Giriulla', si: 'ගිරිඋල්ල අසල'},
    summary: {
      en: '13th-century fortified rock capital celebrated for Vijayasundararamaya and a golden age of Sinhala literature.',
      si: 'විජයසුන්දරාරාමය සහ සිංහල සාහිත්‍ය පුනරුදය සඳහා ප්‍රසිද්ධ 13 වන සියවසේ රාජධානිය.',
    },
    destinationId: 'dambadeniya',
  },
  {
    id: 'panduwasnuwara',
    name: {en: 'Panduwasnuwara', si: 'පඬුවස්නුවර'},
    kind: 'kingdom',
    kindLabel: {en: 'Ancient Kingdom', si: 'පුරාණ රාජධානිය'},
    coords: [7.6042, 80.1064],
    area: {en: 'Near Hettipola', si: 'හෙට්ටිපොළ අසල'},
    summary: {
      en: 'Moated 12th-century walled city of Parakramapura, seat of King Parakramabahu I in Dakkhinadesa.',
      si: 'පළමුවන පරාක්‍රමබාහු රජුගේ දක්ඛිණදේශ අගනුවර වූ දිය අගලින් වට වූ පුරාණ නගරය.',
    },
    destinationId: 'panduwasnuwara',
  },
  {
    id: 'deduru-oya',
    name: {en: 'Deduru Oya Reservoir', si: 'දැදුරු ඔය ජලාශය'},
    kind: 'nature',
    kindLabel: {en: 'River & Reservoir', si: 'ගංගා සහ ජලාශ'},
    coords: [7.6486, 80.3186],
    area: {en: 'Kurunegala District', si: 'කුරුණෑගල දිස්ත්‍රික්කය'},
    summary: {
      en: 'Major reservoir along the 142 km Deduru Oya, supporting irrigation and water supply across Wayamba.',
      si: 'කි.මී. 142ක් දිග දැදුරු ඔය හරහා ඉදි කළ වයඹ පළාතේ ප්‍රධාන වාරි ජලාශය.',
    },
    destinationId: 'deduru-oya',
  },
];
