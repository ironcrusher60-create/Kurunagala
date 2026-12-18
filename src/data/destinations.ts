import type {Destination} from '../types/portal';

export const IMAGES = {
  lakeAndAthugala: '/src/assets/images/kurunegala_lake_panorama_1797413525813.jpg',
  yapahuwa: '/src/assets/images/yapahuwa_rock_fortress_1797413525709.jpg',
  ridiViharaya: '/src/assets/images/ridi_viharaya_temple_1797413528202.jpg',
  arankele: '/src/assets/images/arankele_forest_monastery_1797413528843.jpg',
  panduwasnuwara: '/src/assets/images/panduwasnuwara_ruins_1797413527429.jpg',
} as const;

export const DESTINATIONS: Destination[] = [
  {
    id: 'athugala',
    category: 'nature',
    categoryLabel: {
      en: 'Landmark & Viewpoint',
      si: 'සුවිශේෂී ස්ථානය සහ දර්ශන තලය',
    },
    name: {
      en: 'Athugala Rock',
      si: 'ඇතුගල (ඇතාගල)',
    },
    era: {
      en: 'Approx. 316 m elevation',
      si: 'මුහුදු මට්ටමේ සිට මීටර් 316ක් පමණ',
    },
    location: {
      en: 'Central Kurunegala',
      si: 'කුරුණෑගල නගර මධ්‍යය',
    },
    coordinatesLabel: '7.4883° N, 80.3712° E',
    mapId: 'athugala',
    image: IMAGES.lakeAndAthugala,
    imageAlt: {
      en: 'Natural granite summit of Athugala Rock crowned by the white seated Buddha statue rising above Kurunegala canopy',
      si: 'කුරුණෑගල හරිත වියනට ඉහළින් නැගී සිටින ස්වාභාවික ඇතුගල පර්වතය සහ එහි මුදුනේ ඇති ශ්වේත වර්ණ බුද්ධ ප්‍රතිමාව',
    },
    imagePositionClass: 'object-[50%_24%] scale-[1.55] group-hover:scale-[1.62]',
    featured: true,
    shortDescription: {
      en: 'The towering granite outcrop shaped in silhouette like a reclining elephant that gives Kurunegala its historic name, Athugalpura.',
      si: 'වැතිර සිටින ඇතෙකුගේ හැඩයට සමාන වීම නිසා කුරුණෑගලට ඇතුගල්පුර යන ඓතිහාසික නාමය ලබා දුන් උසැති කළුගල් පර්වතයයි.',
    },
    fullDescription: {
      en: 'Rising prominently above the heart of Kurunegala, Athugala (also known as Ethagala or Elephant Rock) is the best-known of the rocky outcrops surrounding the city. Accessible by a winding hill road as well as a steep forested walking trail, the summit opens onto sweeping panoramic views across Kurunegala Lake, the surrounding town, neighboring rock peaks such as Ibbagala, and distant central foothills.',
      si: 'කුරුණෑගල නගර මධ්‍යයට ඉහළින් තේජාන්විතව නැගී සිටින ඇතුගල (ඇතාගල), නගරය වටා පිහිටි සුවිශේෂී කළුගල් පර්වත අතරින් වඩාත්ම ප්‍රසිද්ධ පර්වතයයි. වංගු සහිත ප්‍රවේශ මාර්ගය ඔස්සේ මෙන්ම වනගත පා ගමන් මාර්ගයෙන් ද මුදුනට ළඟා විය හැකි අතර, එහි සිට කුරුණෑගල වැව, නගරය, ඉබ්බාගල ඇතුළු අවට කඳු වැටිවල පුළුල් දර්ශනයක් දැකගත හැකිය.',
    },
    historicalNote: {
      en: 'Atop the summit stands the towering 88-foot white seated Samadhi Buddha statue facing across the city. The rock formed the dramatic natural backdrop to the early 14th-century royal capital of Kurunegala.',
      si: 'පර්වත මුදුනේ නගරය දෙසට මුහුණලා අඩි 88ක් පමණ උස ශ්වේත වර්ණ සමාධි බුද්ධ ප්‍රතිමා වහන්සේ පිහිටා ඇත. 14 වන සියවසේ මුල් භාගයේ කුරුණෑගල රාජධානියට මෙම පර්වතය ස්වාභාවික ආරක්ෂක පසුබිමක් සැපයීය.',
    },
    highlights: [
      {
        en: '88-foot seated Buddha statue overlooking Kurunegala',
        si: 'කුරුණෑගල දෙසට මුහුණලා ඇති අඩි 88ක් උස සමාධි බුද්ධ ප්‍රතිමාව',
      },
      {
        en: 'Panoramic views of Kurunegala Lake and neighboring granite outcrops',
        si: 'කුරුණෑගල වැව සහ අවට පර්වතවල පුළුල් දර්ශන තලය',
      },
      {
        en: 'Reached by winding motor road or uphill footpath through woodland',
        si: 'වංගු සහිත මෝටර් රථ මාර්ගයෙන් හෝ පා ගමන් මගෙන් පිවිසීමේ හැකියාව',
      },
    ],
  },
  {
    id: 'yapahuwa',
    category: 'kingdoms',
    categoryLabel: {
      en: 'Ancient Kingdom',
      si: 'පුරාණ රාජධානිය',
    },
    name: {
      en: 'Yapahuwa Ancient Kingdom',
      si: 'යාපහුව පුරාණ රාජධානිය',
    },
    era: {
      en: 'Late 13th Century CE',
      si: 'ක්‍රි.ව. 13 වන සියවසේ අග භාගය',
    },
    location: {
      en: 'Near Maho, Kurunegala District',
      si: 'මහව අසල, කුරුණෑගල දිස්ත්‍රික්කය',
    },
    coordinatesLabel: '7.8303° N, 80.3125° E',
    mapId: 'yapahuwa',
    image: IMAGES.yapahuwa,
    imageAlt: {
      en: 'Ornamental 13th-century carved stone stairway and lion sculptures ascending Yapahuwa rock fortress',
      si: 'යාපහුව පර්වත බලකොටුවට පිවිසෙන 13 වන සියවසේ කැටයම් කළ ගල් පඩිපෙළ සහ සිංහ රූප',
    },
    shortDescription: {
      en: 'A dramatic 13th-century rock fortress capital celebrated for its steep ornamental stone staircase and carved lion sculptures.',
      si: 'මනරම් කැටයම්වලින් යුත් ගල් පඩිපෙළ සහ සිංහ මූර්ති නිසා ලොව පුරා ප්‍රසිද්ධියට පත් 13 වන සියවසේ පර්වත බලකොටු අගනුවරයි.',
    },
    fullDescription: {
      en: 'Rising sharply roughly 90 to 100 metres above the surrounding northern Wayamba plains, Yapahuwa served briefly as the royal capital of Sri Lanka during the late 13th century. Its defining architectural masterpiece is the towering tiered stone stairway leading to the upper porch, decorated with finely carved figures of dancers, musicians, and iconic stone lions.',
      si: 'වයඹ තැනිතලාවට ඉහළින් මීටර් 90–100ක් පමණ සෘජුව නැගී සිටින යාපහුව පර්වතය 13 වන සියවසේ අග භාගයේදී කෙටි කලක් ශ්‍රී ලංකාවේ අගනුවර ලෙස පැවතුණි. නර්තන ශිල්පීන්ගේ, වාදකයන්ගේ සහ ප්‍රකට යාපහුව සිංහයන්ගේ කැටයම්වලින් අලංකෘත වූ උසැති ගල් පඩිපෙළ මෙහි සුවිශේෂීම ගෘහ නිර්මාණ අංගයයි.',
    },
    historicalNote: {
      en: 'King Bhuvanekabahu I relocated the capital and the Sacred Tooth Relic here from Dambadeniya around 1272 CE to strengthen defenses. Defensive moats, ramparts, cave shrines, and an archaeological museum remain at the site.',
      si: 'ආරක්ෂාව තර කිරීමේ අරමුණින් ක්‍රි.ව. 1272දී පමණ පළමුවන බුවනෙකබාහු රජතුමා දඹදෙණියේ සිට යාපහුවට අගනුවර සහ ශ්‍රී දන්ත ධාතූන් වහන්සේ වැඩම කරවීය. දිය අගල්, ප්‍රාකාර, ලෙන් විහාර සහ පුරාවිද්‍යා කෞතුකාගාරයක් අදටත් මෙහි දැකගත හැකිය.',
    },
    highlights: [
      {
        en: 'Monumental ornate stone staircase and sculpted Yapahuwa lions',
        si: 'කැටයම් කළ සෝපාන පෙළ සහ ප්‍රකට යාපහුව සිංහ රූප',
      },
      {
        en: 'Ancient defensive ramparts, moats, and summit rock ruins',
        si: 'පුරාණ ආරක්ෂක ප්‍රාකාර, දිය අගල් සහ පර්වත මුදුනේ නටබුන්',
      },
      {
        en: 'On-site archaeological museum displaying excavated carvings',
        si: 'කැණීම්වලින් හමු වූ කැටයම් තැන්පත් කළ පුරාවිද්‍යා කෞතුකාගාරය',
      },
    ],
  },
  {
    id: 'ridi-viharaya',
    category: 'sacred',
    categoryLabel: {
      en: 'Historic Temple',
      si: 'ඓතිහාසික විහාරස්ථානය',
    },
    name: {
      en: 'Ridi Viharaya',
      si: 'රිදී විහාරය',
    },
    era: {
      en: '2nd Century BCE origins',
      si: 'ක්‍රි.පූ. 2 වන සියවසේ ආරම්භය',
    },
    location: {
      en: 'Ridigama, northeast of Kurunegala',
      si: 'රිදීගම, කුරුණෑගලට ඊසානදිගින්',
    },
    coordinatesLabel: '7.5339° N, 80.4906° E',
    mapId: 'ridi-viharaya',
    image: IMAGES.ridiViharaya,
    imageAlt: {
      en: 'Ridi Viharaya whitewashed cave temple shrines with tiled roofs sheltered beneath huge weathered granite boulders',
      si: 'විශාල කළුගල් පර්වත යට පිහිටි රිදී විහාරයේ සුදු පිරියම් කළ ලෙන් විහාර සහ උළු සෙවිලි කළ වහලවල්',
    },
    shortDescription: {
      en: 'The storied Silver Temple nestled beneath immense granite boulders, celebrated for cave murals, ivory work, and historic Delftware tiles.',
      si: 'විශාල ගල් පර්වත යට පිහිටි ඓතිහාසික රිදී විහාරය, මහනුවර යුගයේ චිත්‍ර, ඇත්දළ කැටයම් සහ ලන්දේසි පිඟන් ගඩොල් සඳහා ප්‍රසිද්ධය.',
    },
    fullDescription: {
      en: 'Located in the quiet hills of Ridigama roughly 18 km northeast of Kurunegala, Ridi Viharaya is an ancient Buddhist cave monastery tucked beneath colossal overhanging boulders. Visitors ascend worn stone steps to peaceful whitewashed courtyards housing image caves adorned with Kandyan-era murals and large Buddha statues.',
      si: 'කුරුණෑගල සිට කිලෝමීටර් 18ක් පමණ ඊසානදිගින් රිදීගම නිසංසල කඳුකරයේ පිහිටි රිදී විහාරය, දැවැන්ත ගල් පර්වත යට ඉදි කළ පුරාණ ලෙන් විහාර සංකීර්ණයකි. ගල් පඩිපෙළ නැග ඉහළට යන විට මහනුවර යුගයේ බිතුසිතුවම් සහ බුද්ධ ප්‍රතිමා සහිත ලෙන් විහාර මෙන්ම සන්සුන් මළු දැකගත හැකිය.',
    },
    historicalNote: {
      en: 'According to Sri Lankan chronicle tradition, silver ore discovered at this site during the 2nd century BCE reign of King Dutugemunu helped fund the construction of the Ruwanwelisaya stupa in Anuradhapura. The shrines were extensively restored in the 18th century under King Kirti Sri Rajasinha and include rare Dutch Delftware tiles depicting biblical scenes gifted during the Kandyan period.',
      si: 'ක්‍රි.පූ. 2 වන සියවසේ දුටුගැමුණු රජ සමයේ අනුරාධපුර රුවන්වැලිසෑය ඉදිකිරීම සඳහා මෙම ස්ථානයෙන් රිදී ලැබුණු බව වංශකථාවල සඳහන් වේ. 18 වන සියවසේ කීර්ති ශ්‍රී රාජසිංහ රජු යටතේ ප්‍රතිසංස්කරණය වූ මෙහි බිම අතුරා ඇති දුර්ලභ ලන්දේසි පිඟන් ගඩොල් (Delftware tiles) විශේෂ අවධානයක් දිනා ගනී.',
    },
    highlights: [
      {
        en: 'Maha Viharaya and Uda Viharaya granite cave shrines',
        si: 'මහා විහාරය සහ උඩ විහාරය ලෙස හැඳින්වෙන පුරාණ ලෙන් විහාර',
      },
      {
        en: '18th-century Kandyan-period murals and carved ivory doorway',
        si: '18 වන සියවසේ මහනුවර සම්ප්‍රදායේ සිතුවම් සහ ඇත්දළ උළුවස්ස',
      },
      {
        en: 'Historic Dutch Delftware tiles inlaid in the shrine floor',
        si: 'විහාර ගෙයි බිම අතුරා ඇති ඓතිහාසික ලන්දේසි පිඟන් ගඩොල්',
      },
    ],
  },
  {
    id: 'arankele',
    category: 'sacred',
    categoryLabel: {
      en: 'Forest Monastery',
      si: 'වන සෙනසුන',
    },
    name: {
      en: 'Arankele Forest Monastery',
      si: 'අරන්කැලේ ආරණ්‍ය සේනාසනය',
    },
    era: {
      en: 'Approx. 6th Century CE',
      si: 'ක්‍රි.ව. 6 වන සියවස පමණ',
    },
    location: {
      en: 'Near Ibbagamuwa & Melsiripura',
      si: 'ඉබ්බාගමුව සහ මැල්සිරිපුර අසල',
    },
    coordinatesLabel: '7.6108° N, 80.4317° E',
    mapId: 'arankele',
    image: IMAGES.arankele,
    imageAlt: {
      en: 'Ancient moss-bordered stone walking meditation path stretching through lush green forest at Arankele',
      si: 'අරන්කැලේ හරිත වනාන්තරය මැදින් විහිදෙන පාසි බැඳුණු පුරාණ ගල් ඇතිරූ සක්මන් මළුව',
    },
    shortDescription: {
      en: 'A tranquil ancient monastery hidden inside a protected forest reserve, renowned for its stone meditation path and austere Padhanaghara ruins.',
      si: 'රක්ෂිත වනාන්තරයක් තුළ පිහිටි නිසංසල පුරාණ ආරණ්‍ය සේනාසනයක් වන මෙය, ගල් ඇතිරූ සක්මන් මළුව සහ පධානඝර නටබුන් සඳහා ප්‍රසිද්ධය.',
    },
    fullDescription: {
      en: 'Sheltered within a quiet woodland sanctuary beneath the Dolukanda range area near Ibbagamuwa, Arankele preserves the remains of an ancient forest monastery (Tapovana) once inhabited by ascetic monks known as Pansukulikas. Dappled sunlight filters over a remarkably long, straight stone-paved walkway bordered by mossy granite ruins, meditation halls, and forest trees.',
      si: 'ඉබ්බාගමුව ආසන්න නිසංසල රක්ෂිත වන පෙදෙසක් තුළ පිහිටි අරන්කැලේ, පුරාණයේ පාංශුකූලික භික්ෂූන් වහන්සේලා වැඩ සිටි තපෝවනයකි. ගස් සෙවණ යටින් විහිදෙන දිගු සෘජු ගල් ඇතිරූ මාර්ගය, සක්මන් මළුව, පධානඝර සහ පාසි බැඳුණු කළුගල් නටබුන් මෙහි අතිශය ශාන්ත පරිසරයක් මවයි.',
    },
    historicalNote: {
      en: 'Archaeological evidence dates the complex to around the 6th century CE, with local tradition also associating the site with the venerable Arahat Maliyadeva. It exhibits classic Western Monastery architecture including a Jantaghara (hot-water bathhouse) and double-platform Padhanaghara meditation pavilions.',
      si: 'පුරාවිද්‍යාත්මක සාක්ෂි අනුව මෙම සංකීර්ණය ක්‍රි.ව. 6 වන සියවසට පමණ අයත් වන අතර ජනප්‍රවාදයේ මලියදේව මහරහතන් වහන්සේ හා ද සම්බන්ධ කෙරේ. ජන්තාඝරය (උණුසුම් ජල ස්නානාගාරය) සහ ද්විත්ව වේදිකා සහිත පධානඝර මෙහි විශේෂිත ගෘහ නිර්මාණ අංගයන්ය.',
    },
    highlights: [
      {
        en: 'Long stone-paved Chankamana (walking meditation pathway)',
        si: 'ගල් ඇතිරූ දිගු පුරාණ සක්මන් මළුව (චංකමන)',
      },
      {
        en: 'Well-preserved Jantaghara bathhouse and Padhanaghara ruins',
        si: 'මනාව සංරක්ෂණය වූ ජන්තාඝරය සහ පධානඝර නටබුන්',
      },
      {
        en: 'Protected tropical woodland setting supporting quiet contemplation',
        si: 'නිහඬ භාවනාමය පරිසරයක් සහිත රක්ෂිත වන පරිසරය',
      },
    ],
  },
  {
    id: 'kurunegala-lake',
    category: 'nature',
    categoryLabel: {
      en: 'Lakes & Urban Nature',
      si: 'වැව් සහ නාගරික සොබාදහම',
    },
    name: {
      en: 'Kurunegala Lake',
      si: 'කුරුණෑගල වැව',
    },
    era: {
      en: 'Historic Urban Reservoir',
      si: 'ඓතිහාසික නාගරික වැව',
    },
    location: {
      en: 'Central Kurunegala, beside Athugala',
      si: 'කුරුණෑගල නගරය, ඇතුගල පාමුල',
    },
    coordinatesLabel: '7.4981° N, 80.3688° E',
    mapId: 'kurunegala-lake',
    image: IMAGES.lakeAndAthugala,
    imageAlt: {
      en: 'Calm waters of Kurunegala Lake lined with spreading rain trees and a lakeside walking path reflecting green rock hills',
      si: 'ඇතුගල සහ හරිත කඳු පරාවර්තනය වන කුරුණෑගල වැවේ නිසංසල ජල තලය සහ සෙවණ සහිත වැව් රවුම',
    },
    imagePositionClass: 'object-[18%_72%] group-hover:scale-[1.03]',
    wide: true,
    shortDescription: {
      en: 'A serene historic reservoir nestled right at the foot of Athugala, framed by mature shade trees and a popular lakeside walking route.',
      si: 'ඇතුගල පාමුල පිහිටි ඓතිහාසික කුරුණෑගල වැව, රූස්ස ගස් සෙවණ සහිත වැව් රවුම සහ නිසංසල දිය තලය නිසා නගරයේ හදවත බඳුය.',
    },
    fullDescription: {
      en: 'Situated alongside the bustling heart of Kurunegala, Kurunegala Lake (Kurunegala Wewa) offers calm water, cooling breezes, and striking reflections of Athugala and Ibbagala rocks. Residents and visitors gather along its tree-lined perimeter path for early morning and late afternoon walks.',
      si: 'කාර්යබහුල කුරුණෑගල නගරයට යාබදව පිහිටි කුරුණෑගල වැව සිසිල් සුළඟත්, ඇතුගල සහ ඉබ්බාගල පර්වතවල මනරම් ඡායාවනුත් එක් කරයි. උදෑසන සහ සැන්දෑ කාලවලදී නගරවාසීන් හා සංචාරකයන් ගස් සෙවණ යටින් ඇති වැව් රවුමේ ඇවිදීමට මෙහි පැමිණේ.',
    },
    historicalNote: {
      en: 'Part of Sri Lanka’s enduring ancient tank (wewa) tradition, the reservoir has long served as a scenic centerpiece and vital local water reserve serving the city of Kurunegala.',
      si: 'ශ්‍රී ලංකාවේ පුරාණ වැව් ශිෂ්ටාචාරයේ දිගුවක් වන මෙම වැව, දිගු කලක් පුරා කුරුණෑගල නගරයේ ජල අවශ්‍යතා සහ ස්වාභාවික සෞන්දර්යය සුරකින ප්‍රධාන ජලාශයකි.',
    },
    highlights: [
      {
        en: 'Mirror-like reflections of Athugala and surrounding granite hills',
        si: 'ඇතුගල සහ අවට පර්වත වැව් දියේ පරාවර්තනය වන මනරම් දසුන',
      },
      {
        en: 'Shaded perimeter promenade suited to morning and evening walks',
        si: 'උදෑසන සහ සවස ඇවිදීමට සුදුසු සෙවණ සහිත වැව් රවුම',
      },
      {
        en: 'Minutes away from Kurunegala city center and Athugala access road',
        si: 'කුරුණෑගල නගර මධ්‍යයට සහ ඇතුගල පිවිසුම් මාර්ගයට ඉතා ආසන්නයි',
      },
    ],
  },
  {
    id: 'panduwasnuwara',
    category: 'kingdoms',
    categoryLabel: {
      en: 'Ancient Kingdom',
      si: 'පුරාණ රාජධානිය',
    },
    name: {
      en: 'Panduwasnuwara',
      si: 'පඬුවස්නුවර',
    },
    era: {
      en: '12th Century CE (Parakramapura)',
      si: 'ක්‍රි.ව. 12 වන සියවස (පරාක්‍රමපුර)',
    },
    location: {
      en: 'Near Hettipola, Kurunegala District',
      si: 'හෙට්ටිපොළ අසල, කුරුණෑගල දිස්ත්‍රික්කය',
    },
    coordinatesLabel: '7.6042° N, 80.1064° E',
    mapId: 'panduwasnuwara',
    image: IMAGES.panduwasnuwara,
    imageAlt: {
      en: 'Brick and stone royal palace ruins, ancient moat, and white stupa set across green lawns at Panduwasnuwara',
      si: 'පඬුවස්නුවර හරිත බිමෙහි පිහිටි ගඩොල් හා ගල් රාජ මාලිගා නටබුන්, පුරාණ දිය අගල සහ චෛත්‍යය',
    },
    shortDescription: {
      en: 'A moated 12th-century walled city known historically as Parakramapura, governed by King Parakramabahu I as ruler of Dakkhinadesa.',
      si: 'පළමුවන පරාක්‍රමබාහු රජු දක්ඛිණදේශයේ පාලකයාව සිටියදී අගනුවර කරගත්, දිය අගල්වලින් වට වූ 12 වන සියවසේ පුරාණ නගරයයි.',
    },
    fullDescription: {
      en: 'Set amid tranquil coconut groves near Hettipola, the archaeological site of Panduwasnuwara preserves a remarkably intact rectangular fortified citadel encircled by moats and brick ramparts. Its excavated grounds include royal palace foundations, monastic structures, a circular structure linked to local folklore, stupas, and an archaeological museum.',
      si: 'හෙට්ටිපොළ ආසන්න නිසංසල පොල් වතු මැද පිහිටි පඬුවස්නුවර පුරාවිද්‍යා භූමිය, දිය අගල් සහ ගඩොල් ප්‍රාකාරවලින් වට වූ සෘජුකෝණාස්‍රාකාර ඇතුළු නුවරකින් සමන්විතය. රාජ මාලිගා පාදම්, ආරාම සංකීර්ණ, ජනප්‍රවාදය හා බැඳුණු චක්‍රාවාල කෝට්ටය, චෛත්‍ය සහ කෞතුකාගාරයක් මෙහි ඇත.',
    },
    historicalNote: {
      en: 'Before unifying Sri Lanka from Polonnaruwa, King Parakramabahu I established his capital here as Parakramapura in the mid-12th century CE. In popular folklore, the site is also linked to the earlier King Panduvasdeva and the legend of Princess Unmada Chitra.',
      si: 'පොළොන්නරුවේ සිට ලංකාව එක්සේසත් කිරීමට පෙර 12 වන සියවසේ මැද භාගයේදී පළමුවන පරාක්‍රමබාහු රජතුමා "පරාක්‍රමපුර" නමින් මෙහි අගනුවර පිහිටුවීය. ජනප්‍රවාදයේ පඬුවස්දෙව් රජු සහ උන්මාද චිත්‍රා කුමරියගේ කථාව ද මෙම පුරවරය හා බැඳී පවතී.',
    },
    highlights: [
      {
        en: 'Moated citadel and brick royal palace foundations',
        si: 'දිය අගලින් වට වූ ඇතුළු නුවර සහ ගඩොල් රාජ මාලිගා නටබුන්',
      },
      {
        en: 'Ancient monastic complexes, stupas, and circular shrine ruins',
        si: 'පුරාණ ආරාම නටබුන්, චෛත්‍ය සහ චක්‍රාවාල කෝට්ටය',
      },
      {
        en: 'Panduwasnuwara Archaeological Museum preserving local finds',
        si: 'ප්‍රාදේශීය පුරාවස්තු තැන්පත් පඬුවස්නුවර පුරාවිද්‍යා කෞතුකාගාරය',
      },
    ],
  },
  {
    id: 'dambadeniya',
    category: 'kingdoms',
    categoryLabel: {
      en: 'Ancient Kingdom',
      si: 'පුරාණ රාජධානිය',
    },
    name: {
      en: 'Dambadeniya Ancient Kingdom',
      si: 'දඹදෙණිය පුරාණ රාජධානිය',
    },
    era: {
      en: 'Approx. 1232–1272 CE',
      si: 'ක්‍රි.ව. 1232–1272 පමණ',
    },
    location: {
      en: 'Southwest of Kurunegala, near Giriulla',
      si: 'කුරුණෑගලට නිරිතදිගින්, ගිරිඋල්ල අසල',
    },
    coordinatesLabel: '7.3672° N, 80.1578° E',
    mapId: 'dambadeniya',
    plateVariant: 'dambadeniya',
    shortDescription: {
      en: 'The 13th-century medieval capital renowned for its fortified rock citadel and a celebrated flowering of classical Sinhala literature.',
      si: 'ආරක්ෂිත පර්වත බලකොටුවක් මෙන්ම සම්භාව්‍ය සිංහල සාහිත්‍යයේ ස්වර්ණමය යුගයක් බිහි කළ 13 වන සියවසේ රාජධානියයි.',
    },
    fullDescription: {
      en: 'Situated along the Kurunegala–Negombo corridor, Dambadeniya rises around a steep fortified granite rock (Maligagala) topped by ancient palace foundations and stone ponds. At its base stands the historic Vijayasundararamaya temple, noted for its multi-tiered image house and enduring religious significance.',
      si: 'කුරුණෑගල – මීගමුව මාර්ගය අසල පිහිටි දඹදෙණිය, පුරාණ මාලිගා පාදම් සහ ගල් පොකුණු සහිත මාලිගාගල පර්වතය කේන්ද්‍ර කරගෙන පවතී. එහි පාමුල ඓතිහාසික විජයසුන්දරාරාම විහාරස්ථානය පිහිටා ඇති අතර එහි දෙමහල් දළදා මැදුර සහ සිතුවම් විශේෂිතය.',
    },
    historicalNote: {
      en: 'Established by King Vijayabahu III around 1232 CE and reaching its zenith under King Parakramabahu II, Dambadeniya safeguarded the Sacred Tooth Relic and fostered a golden era of Sinhala and Pali scholarship, including the poetic masterpiece Kavsilumina.',
      si: 'ක්‍රි.ව. 1232දී පමණ තුන්වන විජයබාහු රජු විසින් ආරම්භ කළ දඹදෙණිය රාජධානිය, දෙවන පරාක්‍රමබාහු රජු යටතේ උච්චතම අවස්ථාවට පත් විය. කව්සිළුමිණ ඇතුළු සම්භාව්‍ය සිංහල හා පාලි කෘති රැසක් බිහි වූයේ මෙම යුගයේදීය.',
    },
    highlights: [
      {
        en: 'Maligagala fortified rock citadel with palace foundations',
        si: 'රාජ මාලිගා පාදම් සහිත ආරක්ෂිත මාලිගාගල පර්වතය',
      },
      {
        en: 'Historic Vijayasundararamaya temple and former Tooth Relic site',
        si: 'ඓතිහාසික විජයසුන්දරාරාම විහාරස්ථානය සහ පුරාණ දළදා මැදුර',
      },
      {
        en: 'Birthplace of a renowned 13th-century Sinhala literary renaissance',
        si: '13 වන සියවසේ සිංහල සාහිත්‍ය පුනරුදයේ කේන්ද්‍රස්ථානය',
      },
    ],
  },
  {
    id: 'deduru-oya',
    category: 'nature',
    categoryLabel: {
      en: 'River & Reservoir',
      si: 'ගංගා සහ ජලාශ',
    },
    name: {
      en: 'Deduru Oya',
      si: 'දැදුරු ඔය',
    },
    era: {
      en: 'Approx. 142 km river basin',
      si: 'කිලෝමීටර් 142ක් පමණ දිග',
    },
    location: {
      en: 'Kurunegala District',
      si: 'කුරුණෑගල දිස්ත්‍රික්කය',
    },
    coordinatesLabel: '7.6486° N, 80.3186° E',
    mapId: 'deduru-oya',
    plateVariant: 'deduru-oya',
    shortDescription: {
      en: 'Sri Lanka’s sixth longest river, flowing westward across Kurunegala District and sustaining Wayamba agriculture, wetlands, and the Deduru Oya Reservoir.',
      si: 'ශ්‍රී ලංකාවේ හයවන දිගම ගංගාව වන දැදුරු ඔය කුරුණෑගල දිස්ත්‍රික්කය හරහා බටහිරට ගලා බසිමින් වයඹ කෘෂිකර්මාන්තය පෝෂණය කරයි.',
    },
    fullDescription: {
      en: 'Originating in the western flanks of the central hills and winding roughly 142 kilometres westward through Kurunegala and Puttalam districts to meet the Indian Ocean near Chilaw, the Deduru Oya is the defining waterway of the North Western Province. The broad Deduru Oya Reservoir forms a major regional irrigation and water-supply landmark within the district.',
      si: 'මධ්‍යම කඳුකරයේ බටහිර බෑවුම්වලින් ආරම්භ වී කුරුණෑගල හා පුත්තලම දිස්ත්‍රික්ක හරහා කිලෝමීටර් 142ක් පමණ ගලා බැස හලාවත අසලින් ඉන්දියන් සාගරයට එක්වන දැදුරු ඔය වයඹ පළාතේ ප්‍රධාන ජල මූලාශ්‍රයයි. දිස්ත්‍රික්කය තුළ පිහිටි දැදුරු ඔය ජලාශය කෘෂිකර්මය සහ පානීය ජල සම්පාදනය සඳහා ප්‍රධාන දායකත්වයක් සපයයි.',
    },
    historicalNote: {
      en: 'Historically known in ancient chronicles as the Jajjara Nadi, the river has been harnessed for irrigation since medieval times, including works undertaken during the reign of King Parakramabahu I.',
      si: 'පුරාණ වංශකථාවල "ජජ්ජර නදී" ලෙස හැඳින්වෙන මෙම ගංගාව, පළමුවන පරාක්‍රමබාහු රජ සමයේ සිටම වාරිමාර්ග කටයුතු සඳහා භාවිත කර ඇත.',
    },
    highlights: [
      {
        en: 'Sixth longest river in Sri Lanka (approx. 142 km)',
        si: 'ශ්‍රී ලංකාවේ හයවන දිගම ගංගාව (කි.මී. 142ක් පමණ)',
      },
      {
        en: 'Major Deduru Oya Reservoir supporting Wayamba irrigation',
        si: 'වයඹ වාරිමාර්ග පද්ධතිය පෝෂණය කරන දැදුරු ඔය ජලාශය',
      },
      {
        en: 'Vital ecological corridor linking paddy lands and wetlands',
        si: 'කුඹුරු යායවල් සහ තෙත්බිම් පෝෂණය කරන වැදගත් පාරිසරික පද්ධතිය',
      },
    ],
  },
];
