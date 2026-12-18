import type {Language} from '../types/portal';

export interface Translations {
  brand: string;
  pageTitle: string;
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    tourism: string;
    history: string;
    attractions: string;
    gallery: string;
    nature: string;
    guide: string;
    contact: string;
    district: string;
    map: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    stripItems: {label: string; value: string}[];
    scrollHint: string;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    imageCaption: string;
    pillars: {title: string; text: string}[];
  };
  tourism: {
    kicker: string;
    heading: string;
    lead: string;
    filters: {
      all: string;
      kingdoms: string;
      sacred: string;
      nature: string;
    };
    featuredLabel: string;
    exploreMore: string;
    viewOnMap: string;
    companionHeading: string;
    companionNote: string;
    plateLabel: string;
    emptyState: string;
    modal: {
      close: string;
      location: string;
      coordinates: string;
      periodOrScale: string;
      historyHeading: string;
      highlightsHeading: string;
      locateButton: string;
    };
  };
  history: {
    kicker: string;
    heading: string;
    lead: string;
    quote: string;
    quoteCaption: string;
    significanceLabel: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    lead: string;
    emptyState: string;
    openLabel: string;
    lightbox: {
      close: string;
      previous: string;
      next: string;
    };
  };
  nature: {
    kicker: string;
    heading: string;
    lead: string;
    bannerCaption: string;
  };
  district: {
    kicker: string;
    heading: string;
    lead: string;
    overviewTitle: string;
    townsTitle: string;
    roadsTitle: string;
    landmarksTitle: string;
    divisionsTitle: string;
    divisionsNote: string;
    bordersTitle: string;
  };
  map: {
    kicker: string;
    heading: string;
    lead: string;
    resetView: string;
    directoryTitle: string;
    openDetails: string;
    attributionNote: string;
  };
  guide: {
    kicker: string;
    heading: string;
    lead: string;
    routesTitle: string;
    transportTitle: string;
    transportItems: {title: string; text: string}[];
    tipsTitle: string;
  };
  contact: {
    kicker: string;
    heading: string;
    lead: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    infoTitle: string;
    infoItems: {label: string; value: string}[];
    socialTitle: string;
    socialNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      successTitle: string;
      successBody: string;
      recordedCount: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        messageRequired: string;
        messageShort: string;
      };
    };
  };
  footer: {
    tagline: string;
    quickLinks: string;
    tourismLinks: string;
    language: string;
    independentNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'KURUNEGALA',
    pageTitle: 'KURUNEGALA — The Historic City of Sri Lanka',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      about: 'About',
      tourism: 'Tourism',
      history: 'History',
      attractions: 'Attractions',
      gallery: 'Gallery',
      nature: 'Nature',
      guide: 'Travel Guide',
      contact: 'Contact',
      district: 'District',
      map: 'Map',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      kicker: 'North Western Province · Sri Lanka',
      title: 'KURUNEGALA',
      subtitle: 'The Historic City of Sri Lanka',
      tagline: 'Discover History. Explore Nature. Experience Kurunegala.',
      primaryCta: 'Explore Kurunegala',
      secondaryCta: 'Discover More',
      stripItems: [
        {label: 'Province', value: 'Wayamba (North Western)'},
        {label: 'Ancient Capitals', value: 'Four Royal Kingdoms'},
        {label: 'District Area', value: '4,816 km²'},
        {label: 'Signature Peak', value: 'Athugala Rock (~316 m)'},
      ],
      scrollHint: 'Scroll to explore',
    },
    about: {
      kicker: 'About Kurunegala',
      heading: 'Where four ancient kingdoms meet the living crossroads of Wayamba',
      lead: 'Capital of Sri Lanka’s North Western Province, Kurunegala sits cradled beneath a ring of dramatic granite outcrops — led by Athugala, the iconic Elephant Rock.',
      paragraphs: [
        'Historically known as Hasthishailapura or Athugalpura, Kurunegala occupies a pivotal inland position linking Sri Lanka’s western coast, the central hill country around Kandy, and the ancient Cultural Triangle to the north and northeast. Within the wider Kurunegala District lie four former royal capitals: Panduwasnuwara, Dambadeniya, Yapahuwa, and Kurunegala itself.',
        'Today the city pairs centuries of Buddhist heritage, classical literary history, and rural coconut-and-paddy landscapes with steady urban growth. Improved connectivity via the E04 Central Expressway, the A6 and A10 highways, and the Northern Railway Line makes Kurunegala both a thriving commercial and educational center and a welcoming base for exploring Wayamba.',
      ],
      imageCaption: 'The 13th-century stone stairway of Yapahuwa — one of four historic royal capitals within Kurunegala District.',
      pillars: [
        {
          title: 'Geographical Crossroads',
          text: 'Positioned in the North Western Province connecting Colombo, Kandy, Puttalam, and Dambulla.',
        },
        {
          title: 'Historical Weight',
          text: 'Home to four medieval capitals and the 14th-century translation of the 550 Jataka stories.',
        },
        {
          title: 'Cultural Identity',
          text: 'Shaped by ancient monastic traditions, cave temple art, classical literature, and Wayamba hospitality.',
        },
        {
          title: 'Modern Development',
          text: 'A growing provincial hub with regional administration, healthcare, schools, commerce, and expressway access.',
        },
      ],
    },
    tourism: {
      kicker: 'Tourism & Destinations',
      heading: 'Places that define Kurunegala',
      lead: 'From sheer rock fortresses and ancient forest sanctuaries to shaded lakes and broad river valleys, explore eight landmark destinations across the city and district.',
      filters: {
        all: 'All Places',
        kingdoms: 'Ancient Kingdoms',
        sacred: 'Temples & Monasteries',
        nature: 'Nature & Landmarks',
      },
      featuredLabel: 'Signature Landmark',
      exploreMore: 'Explore More',
      viewOnMap: 'View on Map',
      companionHeading: 'Further Heritage & Waterways',
      companionNote: 'Illustrated cartographic plates representing two essential district landmarks — open either card for complete details.',
      plateLabel: 'Topographic Study',
      emptyState: 'No destinations match the selected category.',
      modal: {
        close: 'Close destination details',
        location: 'Location',
        coordinates: 'Coordinates',
        periodOrScale: 'Era / Scale',
        historyHeading: 'Historical & Site Context',
        highlightsHeading: 'Notable Highlights',
        locateButton: 'Locate on Interactive Map',
      },
    },
    history: {
      kicker: 'History & Heritage',
      heading: 'Centuries of royal capitals and sacred stone',
      lead: 'Few districts in Sri Lanka hold such a concentrated chapter of medieval history. Follow the shifting capitals and sanctuaries that shaped Wayamba from the 2nd century BCE to the 14th century CE.',
      quote: '“Under the shadow of Athugala and across its surrounding plains, kings guarded the Sacred Tooth Relic and nurtured one of Sri Lanka’s richest eras of literature and stonecraft.”',
      quoteCaption: 'Wayamba Royal Heritage · Panduwasnuwara · Dambadeniya · Yapahuwa · Kurunegala',
      significanceLabel: 'Key Legacy',
    },
    gallery: {
      kicker: 'Photo Gallery',
      heading: 'Kurunegala in light and stone',
      lead: 'Filter by theme and select any photograph to view full-screen with keyboard or button navigation.',
      emptyState: 'No photographs are available in this category yet.',
      openLabel: 'Open full-screen view of',
      lightbox: {
        close: 'Close full-screen viewer',
        previous: 'Previous photograph',
        next: 'Next photograph',
      },
    },
    nature: {
      kicker: 'Nature & Environment',
      heading: 'Granite peaks, still waters, and deep Wayamba green',
      lead: 'Beyond its historic ruins, Kurunegala’s character is written in ancient rock domes, village tanks, forest reserves, and sweeping coconut and paddy landscapes.',
      bannerCaption: 'Arankele Forest Reserve — an ancient Tapovana preserved beneath mature woodland canopy.',
    },
    district: {
      kicker: 'District Information',
      heading: 'Kurunegala District at a glance',
      lead: 'Verified geographic, administrative, and infrastructure overview for Sri Lanka’s largest district in the North Western Province.',
      overviewTitle: 'Core Profile',
      townsTitle: 'Important Towns',
      roadsTitle: 'Major Highways & Rail Corridors',
      landmarksTitle: 'Key Public Locations',
      divisionsTitle: 'Divisional Secretariat Divisions (30)',
      divisionsNote: 'Administrative subdivisions operating under the Kurunegala District Secretariat.',
      bordersTitle: 'Neighboring Districts',
    },
    map: {
      kicker: 'Interactive Map',
      heading: 'Explore landmarks across the district',
      lead: 'Select any marker or choose a destination from the directory to focus the map and read verified location details.',
      resetView: 'Reset Map View',
      directoryTitle: 'Key Locations',
      openDetails: 'Explore More',
      attributionNote: 'Powered by Leaflet and OpenStreetMap contributors.',
    },
    guide: {
      kicker: 'Travel Guide',
      heading: 'Planning a thoughtful visit',
      lead: 'Practical orientation, suggested sightseeing routes, and respectful visitor etiquette — without invented schedules or fares.',
      routesTitle: 'Suggested Sightseeing Routes',
      transportTitle: 'Getting to & Around Kurunegala',
      transportItems: [
        {
          title: 'By Expressway & Highway',
          text: 'From Colombo and the Western Province, travel via the E04 Central Expressway (Mirigama–Kurunegala section) or the A6 highway via Ambepussa. From Kandy or Puttalam, follow the A10 highway; from Dambulla, take the A6.',
        },
        {
          title: 'By Rail',
          text: 'Kurunegala Railway Station sits on Sri Lanka’s Northern Railway Line, linked south via Polgahawela Junction and north toward Maho Junction, Anuradhapura, and Jaffna.',
        },
        {
          title: 'Local Travel',
          text: 'Central attractions such as Athugala and Kurunegala Lake are close together, while outlying kingdoms (Yapahuwa, Panduwasnuwara, Dambadeniya) and temples are reached via regional buses, hired cars, or three-wheelers.',
        },
      ],
      tipsTitle: 'Essential Visitor Tips',
    },
    contact: {
      kicker: 'Contact & Information',
      heading: 'Share a note or correction',
      lead: 'Have a suggestion, historical reference, or question about exploring Kurunegala? Send a message below.',
      disclaimerTitle: 'Independent Information Project',
      disclaimerBody: 'This website is an independent city and tourism information project created to introduce Kurunegala to local and international visitors. It is not an official website of the Kurunegala Municipal Council, District Secretariat, or any government authority unless officially authorized.',
      infoTitle: 'Portal Overview',
      infoItems: [
        {label: 'Focus', value: 'Kurunegala City & District, Sri Lanka'},
        {label: 'Languages', value: 'English and Sinhala (සිංහල)'},
        {label: 'Content Policy', value: 'Verified geography & heritage; no invented schedules or prices'},
      ],
      socialTitle: 'Connect & Follow',
      socialNote: 'Community channels (placeholder handles for this independent showcase):',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject (Optional)',
        subjectPlaceholder: 'Travel inquiry or suggestion',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message about Kurunegala...',
        submit: 'Send Message',
        successTitle: 'Message recorded locally',
        successBody: 'Thank you, {name}. Your message has been validated and recorded in this session preview. Because this is an independent static information portal, no external email server is attached.',
        recordedCount: 'Messages recorded this session',
        sendAnother: 'Send Another Message',
        errors: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please enter a message before sending.',
          messageShort: 'Please write at least 10 characters so your note is clear.',
        },
      },
    },
    footer: {
      tagline: 'Discover History. Explore Nature. Experience Kurunegala.',
      quickLinks: 'Explore',
      tourismLinks: 'Destinations',
      language: 'Language',
      independentNote: 'Independent city and tourism information project for Kurunegala, Sri Lanka.',
      copyright: '© 2026 KURUNEGALA. All rights reserved.',
    },
  },
  si: {
    brand: 'කුරුණෑගල',
    pageTitle: 'කුරුණෑගල – ශ්‍රී ලංකාවේ ඓතිහාසික නගරය',
    skipToContent: 'ප්‍රධාන අන්තර්ගතය වෙත යන්න',
    nav: {
      home: 'මුල් පිටුව',
      about: 'හැඳින්වීම',
      tourism: 'සංචාරක',
      history: 'ඉතිහාසය',
      attractions: 'ආකර්ෂණ',
      gallery: 'ගැලරිය',
      nature: 'සොබාදහම',
      guide: 'මාර්ගෝපදේශය',
      contact: 'සම්බන්ධ වන්න',
      district: 'දිස්ත්‍රික්කය',
      map: 'සිතියම',
      menuOpen: 'මෙනුව විවෘත කරන්න',
      menuClose: 'මෙනුව වසන්න',
      languageLabel: 'භාෂාව තෝරන්න',
    },
    hero: {
      kicker: 'වයඹ පළාත · ශ්‍රී ලංකාව',
      title: 'කුරුණෑගල – ශ්‍රී ලංකාවේ ඓතිහාසික නගරය',
      subtitle: 'හස්තිශෛලපුර · වයඹ පළාතේ අගනුවර',
      tagline: 'ඉතිහාසය සොයා යන්න. සොබාදහම විඳින්න. කුරුණෑගල අත්විඳින්න.',
      primaryCta: 'කුරුණෑගල ගවේෂණය කරන්න',
      secondaryCta: 'තවදුරටත් දැනගන්න',
      stripItems: [
        {label: 'පළාත', value: 'වයඹ පළාත'},
        {label: 'පුරාණ අගනුවරවල්', value: 'රාජධානි හතරක්'},
        {label: 'දිස්ත්‍රික් විශාලත්වය', value: 'වර්ග කි.මී. 4,816'},
        {label: 'ප්‍රධාන පර්වතය', value: 'ඇතුගල (මී. 316ක් පමණ)'},
      ],
      scrollHint: 'පහළට ගවේෂණය කරන්න',
    },
    about: {
      kicker: 'කුරුණෑගල පිළිබඳව',
      heading: 'පුරාණ රාජධානි හතරක උරුමය සහ වයඹ ප්‍රධාන සන්ධිස්ථානය',
      lead: 'ශ්‍රී ලංකාවේ වයඹ පළාතේ අගනුවර වන කුරුණෑගල, ප්‍රකට ඇතුගල පර්වතය ප්‍රමුඛ කළුගල් පර්වත වළල්ලකින් වටවී පිහිටා ඇත.',
      paragraphs: [
        'ඉතිහාසයේ හස්තිශෛලපුර සහ ඇතුගල්පුර යන නම්වලින් හැඳින්වුණු කුරුණෑගල, බටහිර වෙරළ තීරය, මහනුවර මධ්‍යම කඳුකරය සහ උතුරු සංස්කෘතික ත්‍රිකෝණය යා කරන වැදගත් භූගෝලීය පිහිටීමක ඇත. පඬුවස්නුවර, දඹදෙණිය, යාපහුව සහ කුරුණෑගල යන ශ්‍රී ලංකාවේ පුරාණ රාජධානි හතරම මෙම දිස්ත්‍රික්කය තුළ පිහිටීම සුවිශේෂී ගෞරවයකි.',
        'සියවස් ගණනාවක් පැරණි බෞද්ධ උරුමය, සම්භාව්‍ය සිංහල සාහිත්‍ය ඉතිහාසය, පොල් වතු සහ හරිත කුඹුරු යායවල් සමඟින් අද කුරුණෑගල වේගයෙන් සංවර්ධනය වන නූතන නගරයකි. E04 මධ්‍යම අධිවේගී මාර්ගය, A6 සහ A10 මහා මාර්ග මෙන්ම උතුරු දුම්රිය මාර්ගය හරහා එය දිවයිනේ සෑම ප්‍රදේශයක් සමඟම පහසුවෙන් සම්බන්ධ වේ.',
      ],
      imageCaption: 'කුරුණෑගල දිස්ත්‍රික්කයේ පුරාණ රාජධානි හතරෙන් එකක් වන 13 වන සියවසේ යාපහුව ගල් සෝපාන පෙළ.',
      pillars: [
        {
          title: 'භූගෝලීය පිහිටීම',
          text: 'කොළඹ, මහනුවර, පුත්තලම සහ දඹුල්ල යා කරන වයඹ පළාතේ මධ්‍යස්ථානයයි.',
        },
        {
          title: 'ඓතිහාසික වැදගත්කම',
          text: 'මධ්‍යකාලීන රාජධානි හතරකට සහ පන්සිය පනස් ජාතක පොත බිහි වූ යුගයට උරුමකම් කියයි.',
        },
        {
          title: 'සංස්කෘතික අනන්‍යතාව',
          text: 'පුරාණ ආරාම සම්ප්‍රදායන්, ලෙන් විහාර කලාව, සාහිත්‍යය සහ වයඹ ආගන්තුක සත්කාරයෙන් පොහොසත්ය.',
        },
        {
          title: 'නාගරික සංවර්ධනය',
          text: 'පළාත් පරිපාලනය, සෞඛ්‍ය, අධ්‍යාපන, වාණිජ සහ අධිවේගී මාර්ග පහසුකම් සහිත දියුණු නගරයකි.',
        },
      ],
    },
    tourism: {
      kicker: 'සංචාරක සහ නැරඹිය යුතු ස්ථාන',
      heading: 'කුරුණෑගල හඳුනාගන්නා සුවිශේෂී ස්ථාන',
      lead: 'උසැති පර්වත බලකොටු සහ නිසංසල වන සෙනසුන්වල සිට සෙවණ සහිත වැව් සහ ගංගා දක්වා දිස්ත්‍රික්කයේ ප්‍රධාන සංචාරක ස්ථාන අට ගවේෂණය කරන්න.',
      filters: {
        all: 'සියලුම ස්ථාන',
        kingdoms: 'පුරාණ රාජධානි',
        sacred: 'විහාරස්ථාන සහ ආරණ්‍ය',
        nature: 'සොබාදහම සහ සන්ධිස්ථාන',
      },
      featuredLabel: 'ප්‍රධාන සන්ධිස්ථානය',
      exploreMore: 'වැඩි විස්තර',
      viewOnMap: 'සිතියමේ බලන්න',
      companionHeading: 'තවත් උරුමයන් සහ ජල මූලාශ්‍ර',
      companionNote: 'දිස්ත්‍රික්කයේ වැදගත් ස්ථාන දෙකක් සඳහා සැකසූ සිතියම්ගත සටහන් — සම්පූර්ණ විස්තර සඳහා ඕනෑම කාඩ්පතක් විවෘත කරන්න.',
      plateLabel: 'භූ විෂමතා සටහන',
      emptyState: 'තෝරාගත් කාණ්ඩයට අදාළ ස්ථාන නොමැත.',
      modal: {
        close: 'විස්තර කවුළුව වසන්න',
        location: 'පිහිටීම',
        coordinates: 'ඛණ්ඩාංක',
        periodOrScale: 'යුගය / ප්‍රමාණය',
        historyHeading: 'ඓතිහාසික සහ පසුබිම් තොරතුරු',
        highlightsHeading: 'විශේෂාංග',
        locateButton: 'සිතියමේ ස්ථානය පෙන්වන්න',
      },
    },
    history: {
      kicker: 'ඉතිහාසය සහ උරුමය',
      heading: 'රාජධානි සහ පූජනීය ගල් කැටයම්වල සියවස් ගණනාව',
      lead: 'ක්‍රි.පූ. 2 වන සියවසේ සිට ක්‍රි.ව. 14 වන සියවස දක්වා ශ්‍රී ලංකාවේ මධ්‍යකාලීන ඉතිහාසය හැඩගැස්වූ වයඹ රාජධානි සහ පුරාණ ආරාම පෙළගැස්ම.',
      quote: '“ඇතුගල පර්වතයේ සෙවණ යට සහ අවට තැනිතලා පුරා, රජවරුන් ශ්‍රී දන්ත ධාතූන් වහන්සේ ආරක්ෂා කළ අතර ශ්‍රී ලංකාවේ පොහොසත්ම සාහිත්‍ය හා කැටයම් යුගයක් පෝෂණය කළහ.”',
      quoteCaption: 'වයඹ රාජකීය උරුමය · පඬුවස්නුවර · දඹදෙණිය · යාපහුව · කුරුණෑගල',
      significanceLabel: 'ප්‍රධාන උරුමය',
    },
    gallery: {
      kicker: 'ඡායාරූප ගැලරිය',
      heading: 'ආලෝකය සහ ගල් කැටයම් තුළින් කුරුණෑගල',
      lead: 'තේමාව අනුව පෙරා, ඕනෑම ඡායාරූපයක් මත ක්ලික් කර සම්පූර්ණ තිරයේ නරඹන්න.',
      emptyState: 'මෙම කාණ්ඩයේ ඡායාරූප තවමත් නොමැත.',
      openLabel: 'සම්පූර්ණ තිරයේ නරඹන්න:',
      lightbox: {
        close: 'ඡායාරූප නරඹනය වසන්න',
        previous: 'පෙර ඡායාරූපය',
        next: 'ඊළඟ ඡායාරූපය',
      },
    },
    nature: {
      kicker: 'සොබාදහම සහ පරිසරය',
      heading: 'කළුගල් පර්වත, නිසංසල වැව් සහ ගැඹුරු හරිත පරිසරය',
      lead: 'ඓතිහාසික නටබුන්වලින් ඔබ්බට, කුරුණෑගල අනන්‍යතාව රැඳී ඇත්තේ පුරාණ පර්වත, ග්‍රාමීය වැව්, රක්ෂිත වනාන්තර සහ සරුසාර පොල් හා වී වගා බිම් තුළයි.',
      bannerCaption: 'අරන්කැලේ රක්ෂිත වනාන්තරය — රූස්ස ගස් සෙවණ යට සුරැකුණු පුරාණ තපෝවනය.',
    },
    district: {
      kicker: 'දිස්ත්‍රික් තොරතුරු',
      heading: 'කුරුණෑගල දිස්ත්‍රික්කය කෙටියෙන්',
      lead: 'වයඹ පළාතේ විශාලතම දිස්ත්‍රික්කය වන කුරුණෑගල පිළිබඳ තහවුරු කරන ලද භූගෝලීය, පරිපාලන සහ යටිතල පහසුකම් තොරතුරු.',
      overviewTitle: 'මූලික තොරතුරු',
      townsTitle: 'ප්‍රධාන නගර',
      roadsTitle: 'ප්‍රධාන මහා මාර්ග සහ දුම්රිය මාර්ග',
      landmarksTitle: 'වැදගත් පොදු ස්ථාන',
      divisionsTitle: 'ප්‍රාදේශීය ලේකම් කොට්ඨාස (30)',
      divisionsNote: 'කුරුණෑගල දිස්ත්‍රික් ලේකම් කාර්යාලය යටතේ ක්‍රියාත්මක වන පරිපාලන කොට්ඨාස.',
      bordersTitle: 'මායිම් වන දිස්ත්‍රික්ක',
    },
    map: {
      kicker: 'අන්තර්ක්‍රියාකාරී සිතියම',
      heading: 'දිස්ත්‍රික්කය පුරා සුවිශේෂී ස්ථාන හඳුනාගන්න',
      lead: 'සිතියමේ සලකුණක් හෝ ලැයිස්තුවෙන් ස්ථානයක් තෝරා එම ස්ථානයට පිවිස තහවුරු කළ තොරතුරු කියවන්න.',
      resetView: 'සිතියම මුල් දසුනට',
      directoryTitle: 'ප්‍රධාන ස්ථාන',
      openDetails: 'වැඩි විස්තර',
      attributionNote: 'Leaflet සහ OpenStreetMap දායකයන්ගේ සිතියම් දත්ත මගින් ක්‍රියාත්මක වේ.',
    },
    guide: {
      kicker: 'සංචාරක මාර්ගෝපදේශය',
      heading: 'සැලසුම්සහගත සංචාරයක් සඳහා',
      lead: 'ව්‍යාජ කාලසටහන් හෝ ගාස්තු රහිතව ප්‍රායෝගික මගපෙන්වීම්, යෝජිත සංචාරක මාර්ග සහ සංචාරක උපදෙස්.',
      routesTitle: 'යෝජිත සංචාරක මාර්ග',
      transportTitle: 'කුරුණෑගලට ළඟා වීම සහ ප්‍රවාහනය',
      transportItems: [
        {
          title: 'අධිවේගී සහ මහා මාර්ගයෙන්',
          text: 'කොළඹ සහ බස්නාහිර පළාතේ සිට E04 මධ්‍යම අධිවේගී මාර්ගයෙන් (මීරිගම–කුරුණෑගල කොටස) හෝ අඹේපුස්ස හරහා A6 මාර්ගයෙන් පැමිණිය හැකිය. මහනුවර හෝ පුත්තලම සිට A10 මාර්ගයත්, දඹුල්ල සිට A6 මාර්ගයත් භාවිත කළ හැකිය.',
        },
        {
          title: 'දුම්රියෙන්',
          text: 'කුරුණෑගල දුම්රිය ස්ථානය ශ්‍රී ලංකාවේ උතුරු දුම්රිය මාර්ගයේ පිහිටා ඇති අතර දකුණින් පොල්ගහවෙල හන්දිය හා උතුරින් මහව හන්දිය, අනුරාධපුරය සහ යාපනය දෙසට සම්බන්ධ වේ.',
        },
        {
          title: 'ප්‍රාදේශීය ගමනාගමනය',
          text: 'ඇතුගල සහ කුරුණෑගල වැව වැනි නගරාසන්න ස්ථාන එකිනෙකට ඉතා ළඟිනි. යාපහුව, පඬුවස්නුවර සහ දඹදෙණිය වැනි දුරස්ථ ස්ථාන සඳහා ප්‍රාදේශීය බස් රථ, කුලී රථ හෝ ත්‍රිරෝද රථ භාවිත කළ හැකිය.',
        },
      ],
      tipsTitle: 'වැදගත් සංචාරක උපදෙස්',
    },
    contact: {
      kicker: 'සම්බන්ධ වන්න',
      heading: 'පණිවිඩයක් හෝ යෝජනාවක් යොමු කරන්න',
      lead: 'කුරුණෑගල ගවේෂණය කිරීම පිළිබඳ අදහසක්, ඓතිහාසික නිවැරදි කිරීමක් හෝ ප්‍රශ්නයක් තිබේ නම් පහත පෝරමය භාවිත කරන්න.',
      disclaimerTitle: 'ස්වාධීන තොරතුරු ව්‍යාපෘතියකි',
      disclaimerBody: 'මෙම වෙබ් අඩවිය දේශීය හා විදේශීය සංචාරකයන්ට කුරුණෑගල හඳුන්වා දීම සඳහා නිර්මාණය කළ ස්වාධීන නගර සහ සංචාරක තොරතුරු ව්‍යාපෘතියකි. නිල වශයෙන් අවසර ලබා දී නොමැති නම්, මෙය කුරුණෑගල මහ නගර සභාවේ, දිස්ත්‍රික් ලේකම් කාර්යාලයේ හෝ වෙනත් කිසිදු රාජ්‍ය ආයතනයක නිල වෙබ් අඩවියක් නොවේ.',
      infoTitle: 'වෙබ් අඩවිය පිළිබඳව',
      infoItems: [
        {label: 'අවධානය', value: 'කුරුණෑගල නගරය සහ දිස්ත්‍රික්කය, ශ්‍රී ලංකාව'},
        {label: 'භාෂා', value: 'ඉංග්‍රීසි (English) සහ සිංහල'},
        {label: 'තොරතුරු ප්‍රතිපත්තිය', value: 'තහවුරු කළ භූගෝලීය හා ඓතිහාසික තොරතුරු; ව්‍යාජ කාලසටහන් හෝ මිල ගණන් නැත'},
      ],
      socialTitle: 'සමාජ මාධ්‍ය',
      socialNote: 'මෙම ස්වාධීන ව්‍යාපෘතිය සඳහා සමාජ මාධ්‍ය සබැඳි:',
      form: {
        nameLabel: 'සම්පූර්ණ නම',
        namePlaceholder: 'ඔබගේ නම',
        emailLabel: 'විද්‍යුත් තැපැල් ලිපිනය',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'මාතෘකාව (විකල්ප)',
        subjectPlaceholder: 'සංචාරක විමසීමක් හෝ යෝජනාවක්',
        messageLabel: 'පණිවිඩය',
        messagePlaceholder: 'කුරුණෑගල පිළිබඳ ඔබගේ පණිවිඩය ලියන්න...',
        submit: 'පණිවිඩය යවන්න',
        successTitle: 'පණිවිඩය සාර්ථකව සටහන් විය',
        successBody: 'ස්තුතියි, {name}. ඔබගේ පණිවිඩය පරීක්ෂා කර මෙම සැසිය තුළ සටහන් කරන ලදී. මෙය ස්වාධීන තොරතුරු වෙබ් අඩවියක් බැවින් බාහිර විද්‍යුත් තැපැල් සේවාදායකයක් සම්බන්ධ කර නොමැත.',
        recordedCount: 'මෙම සැසියේ සටහන් වූ පණිවිඩ',
        sendAnother: 'තවත් පණිවිඩයක් යවන්න',
        errors: {
          nameRequired: 'කරුණාකර ඔබගේ නම ඇතුළත් කරන්න.',
          emailRequired: 'කරුණාකර ඔබගේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න.',
          emailInvalid: 'කරුණාකර වලංගු විද්‍යුත් තැපැල් ලිපිනයක් ඇතුළත් කරන්න.',
          messageRequired: 'කරුණාකර පණිවිඩයක් ඇතුළත් කරන්න.',
          messageShort: 'කරුණාකර අවම වශයෙන් අක්ෂර 10ක්වත් ලියන්න.',
        },
      },
    },
    footer: {
      tagline: 'ඉතිහාසය සොයා යන්න. සොබාදහම විඳින්න. කුරුණෑගල අත්විඳින්න.',
      quickLinks: 'ගවේෂණය',
      tourismLinks: 'සංචාරක ස්ථාන',
      language: 'භාෂාව',
      independentNote: 'කුරුණෑගල, ශ්‍රී ලංකාව සඳහා ස්වාධීන නගර සහ සංචාරක තොරතුරු ව්‍යාපෘතියකි.',
      copyright: '© 2026 කුරුණෑගල (KURUNEGALA). සියලුම හිමිකම් ඇවිරිණි.',
    },
  },
};
