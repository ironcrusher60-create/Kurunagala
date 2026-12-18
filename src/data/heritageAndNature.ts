import type {
  HistoryEra,
  LocalizedText,
  NaturePillar,
  SightseeingRoute,
} from '../types/portal';
import {IMAGES} from './destinations';

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'ancient-sanctuaries',
    period: {
      en: '2nd Century BCE – 6th Century CE',
      si: 'ක්‍රි.පූ. 2 සියවස – ක්‍රි.ව. 6 සියවස',
    },
    title: {
      en: 'Early Cave Monasteries & Forest Hermitages',
      si: 'මුල්කාලීන ලෙන් විහාර සහ වන සෙනසුන්',
    },
    subtitle: {
      en: 'Ridi Viharaya & Arankele',
      si: 'රිදී විහාරය සහ අරන්කැලේ',
    },
    rulerOrOrigin: {
      en: 'Anuradhapura Period',
      si: 'අනුරාධපුර යුගය',
    },
    summary: {
      en: 'Long before Kurunegala became a royal seat, its granite hills and quiet forests sheltered Buddhist cave shrines and ascetic monasteries. Ridi Viharaya traces its chronicle heritage to the 2nd century BCE, while Arankele flourished as a Tapovana forest monastery around the 6th century CE.',
      si: 'කුරුණෑගල රාජධානියක් වීමට බොහෝ කලකට පෙර සිටම එහි ගල් පර්වත හා වනාන්තර බෞද්ධ ලෙන් විහාර සහ තපෝවනවලට සෙවණ සැපයීය. රිදී විහාරය ක්‍රි.පූ. 2 වන සියවස දක්වා දිවෙන අතර අරන්කැලේ ක්‍රි.ව. 6 වන සියවසේදී පමණ වන සෙනසුනක් ලෙස දියුණු විය.',
    },
    significance: {
      en: 'Early drip-ledged caves, stone-paved walking paths, and double-platform meditation halls.',
      si: 'කටාරම් කෙටූ ගල් ලෙන්, ගල් ඇතිරූ සක්මන් මළු සහ පධානඝර ගෘහ නිර්මාණ.',
    },
    image: IMAGES.ridiViharaya,
    imageAlt: {
      en: 'Ancient granite boulders sheltering Ridi Viharaya cave temple',
      si: 'රිදී විහාර ලෙන් විහාරයට සෙවණ දෙන පුරාණ කළුගල් පර්වත',
    },
  },
  {
    id: 'panduwasnuwara-era',
    period: {
      en: 'Mid-12th Century CE',
      si: 'ක්‍රි.ව. 12 වන සියවසේ මැද භාගය',
    },
    title: {
      en: 'Panduwasnuwara Kingdom',
      si: 'පඬුවස්නුවර රාජධානිය',
    },
    subtitle: {
      en: 'Historic Parakramapura',
      si: 'ඓතිහාසික පරාක්‍රමපුරය',
    },
    rulerOrOrigin: {
      en: 'King Parakramabahu I',
      si: 'පළමුවන පරාක්‍රමබාහු රජු',
    },
    summary: {
      en: 'Prior to ascending the throne at Polonnaruwa, Prince Parakramabahu governed the province of Dakkhinadesa from Parakramapura (modern Panduwasnuwara). From here he organized regional irrigation—including works along the Deduru Oya—and planned a moated, fortified citadel.',
      si: 'පොළොන්නරුවේ රාජ්‍යත්වයට පත්වීමට පෙර පරාක්‍රමබාහු කුමරු පරාක්‍රමපුරය (වත්මන් පඬුවස්නුවර) කේන්ද්‍ර කරගනිමින් දක්ඛිණදේශය පාලනය කළේය. දැදුරු ඔය ආශ්‍රිත වාරි කර්මාන්ත සහ දිය අගලින් වට වූ නගර සැලසුම මෙහිදී බිහි විය.',
    },
    significance: {
      en: 'Brick palace courtyard architecture, ramparts, moats, and regional irrigation foundations.',
      si: 'ගඩොල් රාජ මාලිගා සැලසුම්, ප්‍රාකාර, දිය අගල් සහ වාරි කර්මාන්ත පදනම.',
    },
    image: IMAGES.panduwasnuwara,
    imageAlt: {
      en: 'Moated citadel and brick ruins of Panduwasnuwara',
      si: 'පඬුවස්නුවර දිය අගලින් වට වූ ඇතුළු නුවර නටබුන්',
    },
  },
  {
    id: 'dambadeniya-era',
    period: {
      en: 'Approx. 1232 – 1272 CE',
      si: 'ක්‍රි.ව. 1232 – 1272 පමණ',
    },
    title: {
      en: 'Dambadeniya Kingdom',
      si: 'දඹදෙණිය රාජධානිය',
    },
    subtitle: {
      en: 'Citadel of Classical Literature',
      si: 'සිංහල සාහිත්‍යයේ ස්වර්ණමය යුගය',
    },
    rulerOrOrigin: {
      en: 'King Vijayabahu III & King Parakramabahu II',
      si: 'තුන්වන විජයබාහු සහ දෙවන පරාක්‍රමබාහු රජවරු',
    },
    summary: {
      en: 'Following the decline of Polonnaruwa, King Vijayabahu III shifted Sri Lanka’s political center to the fortified rock of Dambadeniya. Under King Parakramabahu II, the kingdom ushered in a celebrated literary and monastic revival that produced enduring classics of Sinhala and Pali writing.',
      si: 'පොළොන්නරු රාජධානියේ බිඳවැටීමෙන් පසු තුන්වන විජයබාහු රජු ශ්‍රී ලංකාවේ පාලන මධ්‍යස්ථානය දඹදෙණිය පර්වතය වෙත ගෙන ගියේය. දෙවන පරාක්‍රමබාහු රජු යටතේ සිංහල හා පාලි සාහිත්‍යයේ අද්විතීය පුනරුදයක් සිදු විය.',
    },
    significance: {
      en: 'Home to the Sacred Tooth Relic, Vijayasundararamaya, and works including the Kavsilumina.',
      si: 'ශ්‍රී දන්ත ධාතූන් වහන්සේ වැඩ සිටි ස්ථානය, විජයසුන්දරාරාමය සහ කව්සිළුමිණ වැනි කෘති.',
    },
  },
  {
    id: 'yapahuwa-era',
    period: {
      en: 'Approx. 1272 – 1284 CE',
      si: 'ක්‍රි.ව. 1272 – 1284 පමණ',
    },
    title: {
      en: 'Yapahuwa Kingdom',
      si: 'යාපහුව රාජධානිය',
    },
    subtitle: {
      en: 'The Sculpted Rock Fortress',
      si: 'කැටයම් කළ පර්වත බලකොටුව',
    },
    rulerOrOrigin: {
      en: 'King Bhuvanekabahu I',
      si: 'පළමුවන බුවනෙකබාහු රජු',
    },
    summary: {
      en: 'Seeking stronger natural defenses against external invasions, King Bhuvanekabahu I established his capital at the sheer granite cliff of Yapahuwa. Its artisans carved one of Sri Lanka’s most celebrated medieval stairways, crowned by a richly ornamented portal and distinctive guardian lions.',
      si: 'විදේශීය ආක්‍රමණවලින් ආරක්ෂා වීම සඳහා පළමුවන බුවනෙකබාහු රජු සෘජු කළුගල් පර්වතයක් වූ යාපහුව අගනුවර කරගත්තේය. එහි කලාකරුවන් විසින් ශ්‍රී ලංකාවේ වඩාත්ම ප්‍රසිද්ධ කැටයම් කළ සෝපාන පෙළ සහ යාපහුව සිංහ මූර්ති නිර්මාණය කරන ලදී.',
    },
    significance: {
      en: 'Iconic Yapahuwa lion sculpture, triple-tiered stone stairway, and Pandyan-influenced reliefs.',
      si: 'ප්‍රකට යාපහුව සිංහ මූර්තිය, තෙමහල් ගල් පඩිපෙළ සහ විශිෂ්ට කැටයම් කලාව.',
    },
    image: IMAGES.yapahuwa,
    imageAlt: {
      en: 'Carved stone stairway and guardian lions at Yapahuwa',
      si: 'යාපහුව කැටයම් කළ ගල් පඩිපෙළ සහ සිංහ රූප',
    },
  },
  {
    id: 'kurunegala-era',
    period: {
      en: 'Approx. 1300 – 1341 CE',
      si: 'ක්‍රි.ව. 1300 – 1341 පමණ',
    },
    title: {
      en: 'Kurunegala Kingdom',
      si: 'කුරුණෑගල රාජධානිය',
    },
    subtitle: {
      en: 'Hasthishailapura — City of the Elephant Rock',
      si: 'හස්තිශෛලපුර — ඇතුගල්පුරය',
    },
    rulerOrOrigin: {
      en: 'King Bhuvanekabahu II & King Parakramabahu IV',
      si: 'දෙවන බුවනෙකබාහු සහ සිව්වන පරාක්‍රමබාහු රජවරු',
    },
    summary: {
      en: 'Sheltered beneath the towering shadow of Athugala, Kurunegala served as Sri Lanka’s royal capital for roughly half a century. During the reign of the scholarly King Parakramabahu IV (Panditha Parakramabahu), the monumental Pansiya Panas Jataka Potha was translated into Sinhala, leaving an enduring cultural milestone.',
      si: 'ඇතුගල පර්වතයේ ආරක්ෂිත සෙවණ යට කුරුණෑගල අඩ සියවසකට ආසන්න කාලයක් ශ්‍රී ලංකාවේ අගනුවර ලෙස පැවතුණි. පණ්ඩිත පරාක්‍රමබාහු ලෙස හැඳින්වුණු සිව්වන පරාක්‍රමබාහු රජුගේ සමයේදී පන්සිය පනස් ජාතක පොත සිංහලයට පරිවර්තනය වීම මෙරට සංස්කෘතියේ මහා සන්ධිස්ථානයකි.',
    },
    significance: {
      en: 'Four monarchs ruled from Athugalpura; translation of the 550 Jataka stories and royal palace heritage near Athugala.',
      si: 'රජවරුන් සිව්දෙනෙකු පාලනය කළ අගනුවර; පන්සිය පනස් ජාතක පොත සිංහලයට නැගීම සහ ඇතුගල පාමුල මාලිගා උරුමය.',
    },
    image: IMAGES.lakeAndAthugala,
    imageAlt: {
      en: 'Athugala monolith rising above Kurunegala and its lake',
      si: 'කුරුණෑගල නගරයට සහ වැවට ඉහළින් නැගී සිටින ඇතුගල පර්වතය',
    },
  },
];

export const NATURE_PILLARS: NaturePillar[] = [
  {
    id: 'rocks',
    number: '01',
    title: {
      en: 'Granite Outcrops & Hills',
      si: 'කළුගල් පර්වත සහ කඳු වැටි',
    },
    subtitle: {
      en: 'Athugala, Ibbagala, Andagala & Dolukanda',
      si: 'ඇතුගල, ඉබ්බාගල, ආඳාගල සහ දොළුකන්ද',
    },
    description: {
      en: 'Kurunegala is ringed by striking Precambrian granite inselbergs. Alongside Athugala (Elephant Rock), neighboring formations such as Ibbagala (Tortoise Rock), Andagala (Eel Rock), Kuruminiyagala, Wanduragala, and Yakdessagala shape the city’s unmistakable skyline.',
      si: 'කුරුණෑගල නගරය වටා පුරාණ කළුගල් පර්වත රැසක් පිහිටා ඇත. ඇතුගලට අමතරව ඉබ්බාගල, ආඳාගල, කුරුමිණියාගල, වඳුරාගල සහ යක්දෙස්සාගල වැනි පර්වත නගරයට සුවිශේෂී භූ දර්ශනයක් ලබා දෙයි.',
    },
  },
  {
    id: 'lakes',
    number: '02',
    title: {
      en: 'Tanks, Lakes & Rivers',
      si: 'වැව්, ජලාශ සහ ගංගා',
    },
    subtitle: {
      en: 'Kurunegala Wewa & Deduru Oya',
      si: 'කුරුණෑගල වැව සහ දැදුරු ඔය',
    },
    description: {
      en: 'Lying across Sri Lanka’s intermediate and dry climatic zones, the district depends on a vast network of ancient village tanks (wewas), larger reservoirs including the Deduru Oya Reservoir and Batalagoda, and flowing rivers that support both paddy cultivation and wildlife.',
      si: 'ශ්‍රී ලංකාවේ අතරමැදි සහ වියළි කලාපවලට අයත් මෙම දිස්ත්‍රික්කය පුරාණ ග්‍රාමීය වැව් පද්ධතියකින්, දැදුරු ඔය හා බතලගොඩ වැනි විශාල ජලාශවලින් සහ ගංගාවලින් පෝෂණය වේ.',
    },
  },
  {
    id: 'forests',
    number: '03',
    title: {
      en: 'Protected Forests & Biodiversity',
      si: 'රක්ෂිත වනාන්තර සහ ජෛව විවිධත්වය',
    },
    subtitle: {
      en: 'Arankele, Dolukanda & Badagamuwa',
      si: 'අරන්කැලේ, දොළුකන්ද සහ බඩගමුව',
    },
    description: {
      en: 'Forest reserves such as Arankele, Dolukanda, and Badagamuwa preserve medicinal flora, towering native canopy trees, woodland birds, butterflies, and small mammals. Badagamuwa Conservation Forest lies right along the eastern approach to the city.',
      si: 'අරන්කැලේ, දොළුකන්ද සහ බඩගමුව වැනි රක්ෂිත වනාන්තර ඖෂධීය ශාක, දේශීය රූස්ස ගස්, පක්ෂීන්, සමනලුන් සහ කුඩා ක්ෂීරපායීන්ට රැකවරණය සපයයි. බඩගමුව සංරක්ෂණ වනාන්තරය නගරයට පිවිසෙන ප්‍රධාන මාර්ගය අසලම පිහිටා ඇත.',
    },
  },
  {
    id: 'conservation',
    number: '04',
    title: {
      en: 'Landscapes & Stewardship',
      si: 'භූ දර්ශන සහ පරිසර සංරක්ෂණය',
    },
    subtitle: {
      en: 'Coconut Triangle & Responsible Travel',
      si: 'පොල් ත්‍රිකෝණය සහ වගකිවයුතු සංචාර',
    },
    description: {
      en: 'Part of Sri Lanka’s famed Coconut Triangle alongside Puttalam and Gampaha, Kurunegala blends lush coconut estates and emerald rice paddies with fragile watershed slopes. Visitors are encouraged to leave no litter, respect quiet monastery reserves, and stay on marked rock trails.',
      si: 'පුත්තලම සහ ගම්පහ සමඟ ශ්‍රී ලංකාවේ ප්‍රකට පොල් ත්‍රිකෝණයට අයත් කුරුණෑගල, පොල් වතු සහ කුඹුරු යායවලින් සුන්දර වේ. පරිසරයට කසළ බැහැර නොකර, ආරණ්‍ය භූමිවල නිහඬතාව රැකගනිමින් වගකීමෙන් සංචාරය කිරීම අප සැමගේ යුතුකමකි.',
    },
  },
];

export const DISTRICT_FACTS: {label: LocalizedText; value: LocalizedText}[] = [
  {
    label: {en: 'Province', si: 'පළාත'},
    value: {en: 'North Western Province (Wayamba)', si: 'වයඹ පළාත'},
  },
  {
    label: {en: 'District Capital', si: 'දිස්ත්‍රික් අගනුවර'},
    value: {en: 'Kurunegala', si: 'කුරුණෑගල'},
  },
  {
    label: {en: 'Total Area', si: 'මුළු භූමි ප්‍රමාණය'},
    value: {en: '4,816 km²', si: 'වර්ග කි.මී. 4,816'},
  },
  {
    label: {en: 'Divisional Secretariats', si: 'ප්‍රාදේශීය ලේකම් කොට්ඨාස'},
    value: {en: '30 divisions', si: 'කොට්ඨාස 30'},
  },
  {
    label: {en: 'Local Authorities', si: 'පළාත් පාලන ආයතන'},
    value: {
      en: '1 Municipal Council (Kurunegala), 1 Urban Council (Kuliyapitiya) & Pradeshiya Sabhas',
      si: 'මහ නගර සභා 1 (කුරුණෑගල), නගර සභා 1 (කුලියාපිටිය) සහ ප්‍රාදේශීය සභා',
    },
  },
  {
    label: {en: 'Climatic Zone', si: 'දේශගුණික කලාපය'},
    value: {
      en: 'Predominantly Intermediate Zone, transitioning to Dry & Wet zones',
      si: 'ප්‍රධාන වශයෙන් අතරමැදි කලාපය (වියළි හා තෙත් කලාප මායිම් සහිත)',
    },
  },
];

export const DISTRICT_TOWNS: LocalizedText[] = [
  {en: 'Kurunegala', si: 'කුරුණෑගල'},
  {en: 'Kuliyapitiya', si: 'කුලියාපිටිය'},
  {en: 'Narammala', si: 'නාරම්මල'},
  {en: 'Wariyapola', si: 'වාරියපොළ'},
  {en: 'Nikaweratiya', si: 'නිකවැරටිය'},
  {en: 'Polgahawela', si: 'පොල්ගහවෙල'},
  {en: 'Mawathagama', si: 'මාවතගම'},
  {en: 'Maho', si: 'මහව'},
  {en: 'Pannala', si: 'පන්නල'},
  {en: 'Alawwa', si: 'අලව්ව'},
  {en: 'Ibbagamuwa', si: 'ඉබ්බාගමුව'},
  {en: 'Galgamuwa', si: 'ගල්ගමුව'},
  {en: 'Ridigama', si: 'රිදීගම'},
  {en: 'Hettipola', si: 'හෙට්ටිපොළ'},
  {en: 'Giriulla', si: 'ගිරිඋල්ල'},
  {en: 'Bingiriya', si: 'බිංගිරිය'},
];

export const DISTRICT_DIVISIONS_SAMPLE: LocalizedText[] = [
  {en: 'Kurunegala', si: 'කුරුණෑගල'},
  {en: 'Mallawapitiya', si: 'මල්ලවපිටිය'},
  {en: 'Mawathagama', si: 'මාවතගම'},
  {en: 'Ridigama', si: 'රිදීගම'},
  {en: 'Ibbagamuwa', si: 'ඉබ්බාගමුව'},
  {en: 'Ganewatta', si: 'ගනේවත්ත'},
  {en: 'Wariyapola', si: 'වාරියපොළ'},
  {en: 'Bamunakotuwa', si: 'බමුණාකොටුව'},
  {en: 'Maspotha', si: 'මස්පොත'},
  {en: 'Weerambugedara', si: 'වීරඹුගෙදර'},
  {en: 'Polgahawela', si: 'පොල්ගහවෙල'},
  {en: 'Alawwa', si: 'අලව්ව'},
  {en: 'Narammala', si: 'නාරම්මල'},
  {en: 'Kuliyapitiya East & West', si: 'කුලියාපිටිය නැගෙනහිර සහ බටහිර'},
  {en: 'Panduwasnuwara East & West', si: 'පඬුවස්නුවර නැගෙනහිර සහ බටහිර'},
  {en: 'Udubaddawa', si: 'උඩුබද්දාව'},
  {en: 'Pannala', si: 'පන්නල'},
  {en: 'Bingiriya', si: 'බිංගිරිය'},
  {en: 'Kobeigane', si: 'කොබෙයිගනේ'},
  {en: 'Nikaweratiya', si: 'නිකවැරටිය'},
  {en: 'Rasnayakapura', si: 'රස්නායකපුර'},
  {en: 'Kotawehera', si: 'කොටවෙහෙර'},
  {en: 'Maho', si: 'මහව'},
  {en: 'Polpithigama', si: 'පොල්පිතිගම'},
  {en: 'Ambanpola', si: 'අඹන්පොළ'},
  {en: 'Galgamuwa', si: 'ගල්ගමුව'},
  {en: 'Giribawa', si: 'ගිරිබාව'},
  {en: 'Ehetuwewa', si: 'ඇහැටුවැව'},
];

export const DISTRICT_ROADS: {code: string; detail: LocalizedText}[] = [
  {
    code: 'E04',
    detail: {
      en: 'Central Expressway — Mirigama to Kurunegala section linking toward the Western Province',
      si: 'මධ්‍යම අධිවේගී මාර්ගය — මීරිගම සිට කුරුණෑගල දක්වා කොටස',
    },
  },
  {
    code: 'A6',
    detail: {
      en: 'Ambepussa – Kurunegala – Dambulla – Trincomalee Highway',
      si: 'අඹේපුස්ස – කුරුණෑගල – දඹුල්ල – ත්‍රිකුණාමලය මහා මාර්ගය',
    },
  },
  {
    code: 'A10',
    detail: {
      en: 'Katugastota (Kandy) – Kurunegala – Puttalam Highway',
      si: 'කටුගස්තොට (මහනුවර) – කුරුණෑගල – පුත්තලම මහා මාර්ගය',
    },
  },
  {
    code: 'B247 / Rail',
    detail: {
      en: 'Regional links toward Negombo and the Northern Railway Line (Kurunegala, Polgahawela & Maho junctions)',
      si: 'මීගමුව දෙසට ප්‍රාදේශීය මාර්ග සහ උතුරු දුම්රිය මාර්ගය (කුරුණෑගල, පොල්ගහවෙල සහ මහව හන්දි)',
    },
  },
];

export const DISTRICT_LANDMARKS: LocalizedText[] = [
  {en: 'Kurunegala District Secretariat', si: 'කුරුණෑගල දිස්ත්‍රික් ලේකම් කාර්යාලය'},
  {en: 'Kurunegala Municipal Council', si: 'කුරුණෑගල මහ නගර සභාව'},
  {en: 'Teaching Hospital Kurunegala', si: 'කුරුණෑගල ශික්ෂණ රෝහල'},
  {
    en: 'Wayamba University of Sri Lanka (Kuliyapitiya & Makandura)',
    si: 'ශ්‍රී ලංකා වයඹ විශ්වවිද්‍යාලය (කුලියාපිටිය සහ මාකඳුර)',
  },
  {en: 'Welagedara Stadium', si: 'වෙලගෙදර ක්‍රීඩාංගණය'},
  {en: 'Kurunegala Railway Station & Central Bus Stand', si: 'කුරුණෑගල දුම්රිය ස්ථානය සහ මධ්‍යම බස් නැවතුම්පොළ'},
];

export const BORDERING_DISTRICTS: LocalizedText = {
  en: 'Anuradhapura to the north, Matale and Kandy to the east, Kegalle and Gampaha to the south, and Puttalam to the west.',
  si: 'උතුරින් අනුරාධපුරය, නැගෙනහිරින් මාතලේ සහ මහනුවර, දකුණින් කෑගල්ල සහ ගම්පහ, බටහිරින් පුත්තලම.',
};

export const SIGHTSEEING_ROUTES: SightseeingRoute[] = [
  {
    id: 'city-lake',
    number: '01',
    title: {
      en: 'City & Elephant Rock Loop',
      si: 'නගරය සහ ඇතුගල චාරිකාව',
    },
    focus: {
      en: 'Central Kurunegala',
      si: 'කුරුණෑගල නගර මධ්‍යය',
    },
    stops: [
      {en: 'Kurunegala Lake promenade', si: 'කුරුණෑගල වැව් රවුම'},
      {en: 'Athugala Rock summit & statue', si: 'ඇතුගල මුදුන සහ බුද්ධ ප්‍රතිමාව'},
      {en: 'Historic town center', si: 'ඓතිහාසික නගර මධ්‍යය'},
    ],
    description: {
      en: 'An unhurried introduction to the city itself. Begin beside Kurunegala Lake in the cooler morning hours before ascending Athugala for sweeping views across the town and surrounding hills.',
      si: 'නගරය හඳුනා ගැනීමට සුදුසුම සරල ගමන් මාර්ගයකි. උදෑසන සිසිල් කාලයේ කුරුණෑගල වැව් රවුමෙන් ආරම්භ කර, පුළුල් දසුන් නැරඹීමට ඇතුගල මුදුනට පිවිසිය හැකිය.',
    },
  },
  {
    id: 'sacred-forest',
    number: '02',
    title: {
      en: 'Cave Shrines & Forest Trail',
      si: 'ලෙන් විහාර සහ වන සෙනසුන් මාර්ගය',
    },
    focus: {
      en: 'Northeast Kurunegala',
      si: 'කුරුණෑගලට ඊසානදිගින්',
    },
    stops: [
      {en: 'Ridi Viharaya (Ridigama)', si: 'රිදී විහාරය (රිදීගම)'},
      {en: 'Arankele Forest Monastery', si: 'අරන්කැලේ ආරණ්‍ය සේනාසනය'},
      {en: 'Badagamuwa forest drive', si: 'බඩගමුව රක්ෂිත මාර්ගය'},
    ],
    description: {
      en: 'Pairs Kurunegala’s celebrated hillside cave temple with the quiet woodland meditation ruins of Arankele, offering a calm blend of sacred art, history, and shade.',
      si: 'රිදී විහාරයේ කලාත්මක ලෙන් විහාර සහ අරන්කැලේ නිසංසල වන සෙනසුන එක් කරන මෙම චාරිකාව ශාන්ත පරිසරයක් සහ ඉතිහාසය අත්විඳීමට කදිමයි.',
    },
  },
  {
    id: 'royal-kingdoms',
    number: '03',
    title: {
      en: 'Wayamba Ancient Kingdoms Trail',
      si: 'වයඹ පුරාණ රාජධානි චාරිකාව',
    },
    focus: {
      en: 'Wider Kurunegala District',
      si: 'කුරුණෑගල දිස්ත්‍රික්කය පුරා',
    },
    stops: [
      {en: 'Dambadeniya', si: 'දඹදෙණිය'},
      {en: 'Panduwasnuwara', si: 'පඬුවස්නුවර'},
      {en: 'Yapahuwa Rock Fortress', si: 'යාපහුව පර්වත බලකොටුව'},
    ],
    description: {
      en: 'Traces the medieval capitals of Sri Lanka across the western and northern reaches of the district. Because these heritage sites are widely spaced, travelers often explore them across one full excursion or two relaxed days.',
      si: 'දිස්ත්‍රික්කයේ බටහිර සහ උතුරු ප්‍රදේශවල පිහිටි ශ්‍රී ලංකාවේ මධ්‍යකාලීන රාජධානි යා කරන මෙම ස්ථාන දුරස්ථව පිහිටා ඇති බැවින් සම්පූර්ණ දිනක හෝ විවේකී දින දෙකක චාරිකාවකින් නැරඹීම වඩාත් සුදුසුය.',
    },
  },
];

export const TRAVEL_TIPS: {title: LocalizedText; text: LocalizedText}[] = [
  {
    title: {en: 'Dress modestly at sacred sites', si: 'පූජනීය ස්ථාන සඳහා සංවර ඇඳුම්'},
    text: {
      en: 'When visiting Ridi Viharaya, Arankele, Athugala’s summit shrine, or Vijayasundararamaya, cover shoulders and knees, remove hats, and remove footwear before entering temple courtyards.',
      si: 'රිදී විහාරය, අරන්කැලේ, ඇතුගල මුදුන හෝ විජයසුන්දරාරාමය වැනි ස්ථානවලට යන විට උරහිස් හා දණහිස් වැසෙන සංවර ඇඳුමින් සැරසී පාවහන් හා හිස්වැසුම් ගලවා ඇතුළු වන්න.',
    },
  },
  {
    title: {en: 'Start early for rock climbs', si: 'පර්වත නැගීම සඳහා උදෑසන තෝරාගන්න'},
    text: {
      en: 'Exposed granite stone at Yapahuwa, Dambadeniya, and Athugala warms quickly under midday sun. Morning or late afternoon visits offer gentler light and cooler air.',
      si: 'යාපහුව, දඹදෙණිය සහ ඇතුගල පර්වත මධ්‍යහ්න හිරු රශ්මියට ඉක්මනින් රත් වන බැවින් උදෑසන හෝ සැන්දෑ කාලයේ සංචාරය කිරීම වඩාත් පහසු වේ.',
    },
  },
  {
    title: {en: 'Carry water and sun protection', si: 'පානීය ජලය සහ හිරු ආවරණ රැගෙන යන්න'},
    text: {
      en: 'Kurunegala enjoys warm tropical temperatures year-round. Bring drinking water, comfortable walking shoes for trails, and a reusable bag to carry out all waste.',
      si: 'වසර පුරා උණුසුම් නිවර්තන දේශගුණයක් පවතින බැවින් ප්‍රමාණවත් පානීය ජලය, ඇවිදීමට පහසු පාවහන් සහ අපද්‍රව්‍ය ආපසු රැගෙන ඒමට බෑගයක් ළඟ තබා ගන්න.',
    },
  },
  {
    title: {en: 'Verify schedules & entry locally', si: 'කාලසටහන් සහ ප්‍රවේශ තොරතුරු කලින් තහවුරු කරගන්න'},
    text: {
      en: 'Train timetables, bus services, archaeological museum opening hours, and entry requirements can change. Confirm current details through official Sri Lankan transport or Department of Archaeology channels before traveling.',
      si: 'දුම්රිය හා බස් කාලසටහන්, පුරාවිද්‍යා කෞතුකාගාර විවෘත වේලාවන් සහ ප්‍රවේශ ගාස්තු වෙනස් විය හැකි බැවින් ගමනට පෙර නිල ආයතන මගින් යාවත්කාලීන තොරතුරු තහවුරු කරගන්න.',
    },
  },
];
