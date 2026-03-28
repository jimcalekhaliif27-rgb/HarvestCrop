import { Language } from './translations';

export interface Recommendation {
  id: string;
  disease: string;
  condition: string;
  title: { en: string; am: string; om: string };
  description: { en: string; am: string; om: string };
  treatment: { en: string; am: string; om: string };
  localRemedy: { en: string; am: string; om: string };
  prevention: { en: string; am: string; om: string };
}

// Comprehensive pre-translated recommendations with detailed info and local remedies
export const recommendations: Recommendation[] = [
  // ==================== HEALTHY ====================
  {
    id: 'healthy_general',
    disease: 'healthy',
    condition: 'general',
    title: {
      en: 'Your Crop is Healthy!',
      am: 'ሰብልዎ ጤናማ ነው!',
      om: 'Midhaanni Keessan Fayyaa dha!',
    },
    description: {
      en: '**Status:** Healthy Growth Detected\n\n**Observation:**\nThe crop exhibits vibrant green color, strong structural integrity, and no visible signs of pathogen stress or pest damage. Photosynthesis rates appear optimal based on leaf coloration.\n\n**Effect:**\nMaintain this state for maximum yield potential.',
      am: '**ሁኔታ:** ጤናማ እድገት ተገኝቷል\n\n**ምልከታ:**\nሰብሉ ደማቅ አረንጓዴ ቀለም፣ ጠንካራ መዋቅር ያሳያል እና ምንም የሚታይ የበሽታ ወይም የተባይ ምልክት የለውም። በቅጠል ቀለም ላይ በመመስረት የፎቶሲንተሲስ መጠን በቂ ይመስላል።\n\n**ውጤት:**\nለከፍተኛ ምርት ይህንን ሁኔታ ይጠብቁ።',
      om: '**Haala:** Guddina Fayyaa\n\n**Hubannoo:**\nMidhaanichi halluu magariisa ifaa, jirma jabaa, fi mallattoo dhukkubaa ykn ilbiisotaa kan hin qabne agarsiisa. Halluu baalaa irratti hundaa\'uun adeemsi foootoosinteesisi gaarii fakkaata.\n\n**Bu\'aa:**\nOomisha gahaa argachuuf haala kana eegaa.',
    },
    treatment: {
      en: '**Maintenance Protocol:**\n*   **Monitoring:** Check crop every 3-5 days for early signs.\n*   **Hydration:** Maintain consistent watering schedule (morning preferred).\n*   **Spacing:** Ensure plants are not overcrowding to keep air flow.',
      am: '**የጥገና ፕሮቶኮል:**\n*   **ክትትል:** በየ3-5 ቀኑ ለቅድመ ምልክቶች ሰብሉን ይፈትሹ።\n*   **ውሃ ማጠጣት:** ቋሚ የውሃ ፕሮግራም ይኑርዎት (ጠዋት ይመረጣል)።\n*   **ክፍተት:** ለአየር ዝውውር ተክሎች አለመጨናነቃቸውን ያረጋግጡ።',
      om: '**Pirootokoolii Eegumsaa:**\n*   **Hordoffii:** Guyyaa 3-5tti mallattoo durii ilaalaa.\n*   **Bishaan:** Sagantaa bishaan obaasuu walitti fufiinsa qabu eegaa (ganama wayya).\n*   **Fageenya:** Qilleensi akka naanna\'uuf biqiltootni walitti hin dhiphanne mirkaneessaa.',
    },
    localRemedy: {
      en: '**Natural Preventatives:**\n*   **Cow Urine Shield:** Spray diluted cow urine (1:10) as a bio-stimulant and pest deterrent.\n*   **Companion Planting:** Plant garlic or onion borders to repel pests.\n*   **Ash Barrier:** Sprinkle cooled wood ash at the base to deter crawling insects.',
      am: '**ተፈጥሯዊ መከላከያዎች:**\n*   **የላም ሽንት:** እንደ ማዳበሪያ እና ተባይ መከላከያ የተበረዘ የላም ሽንት (1:10) ይርጩ።\n*   **አጋር መትከል:** ተባዮችን ለማራቅ በዳርቻዎች ነጭ ሽንኩርት ወይም ሽንኩርት ይትከሉ።\n*   **የአመድ barrier:** ተሳቢ ነፍሳትን ለመከላከል የቀዘቀዘ እንጨት አመድ በተክሉ ግርጌ ይበትኑ።',
      om: '**Ittisa Uumamaa:**\n*   **Fincaan Loonii:** Akka kakaastuu fi ittisa ilbiisotaatti fincaan loonii (1:10) biifaa.\n*   **Dhaabbii Waliinii:** Ilbiisota ari\'uuf daangaa irratti qullubbii adii ykn qullubbii diimaa dhaabaa.\n*   **Daaraa:** Ilbiisota munyuuqan ittisuuf daaraa qabbanaa\'e jala biqiltuutti naqa.',
    },
    prevention: {
      en: '**Long-term Strategy:**\n1.  **Soil Health:** Apply organic compost every 2-3 weeks.\n2.  **Hygiene:** Weed regularly to remove pest hiding spots.\n3.  **Rotation:** Plan crop rotation for the next season.',
      am: '**የረጅም ጊዜ ስልት:**\n1.  **የአፈር ጤና:** በየ2-3 ሳምንቱ ኦርጋኒክ ኮምፖስት ይጨምሩ።\n2.  **ንፅህና:** ተባይ መደበቂያ ቦታዎችን ለማስወገድ በየጊዜው ያርሙ።\n3.  **ሰብል መዞር:** ለቀጣይ ወቅት የሰብል መዞር ያቅዱ።',
      om: '**Toftaa Yeroo Dheeraa:**\n1.  **Fayyaa Biyyee:** Torban 2-3tti kompostii uumamaa dabalaa.\n2.  **Qulqullina:** Bakka dhokannaa ilbiisotaa balleessuuf yeroo hunda aramaa.\n3.  **Jijjiirraa:** Bara dhufuuf jijjiirraa midhaanii karoorfadhaa.',
    },
  },

  // ==================== LEAF BLIGHT ====================
  {
    id: 'leaf_blight_general',
    disease: 'leaf_blight',
    condition: 'general',
    title: {
      en: 'Leaf Blight (Turcicum)',
      am: 'የቅጠል አደጋ (Leaf Blight)',
      om: 'Balaayitii Baalaa (Leaf Blight)',
    },
    description: {
      en: '**Diagnosis:** Northern Corn Leaf Blight (Exserohilum turcicum)\n\n**Symptoms:**\nLong, cigar-shaped grey-green to tan lesions on leaves. Lesions may coalesce, killing entire leaves.\n\n**Cause:**\nFungal pathogen favored by moderate temperatures (18-27°C) and heavy dew.\n\n**Effect on Crop:**\nReduces active photosynthetic area. If infection occurs before silking, **yield loss can exceed 50%**. Infection moves from lower leaves upwards.',
      am: '**ምርመራ:** የቅጠል አደጋ (Leaf Blight)\n\n**ምልክቶች:**\nበቅጠሎች ላይ ረጅም፣ ሲጋራ የመሰለ ግራጫ-አረንጓዴ እስከ ቡናማ ቁስሎች። ቁስሎች ሊዋሃዱ ይችላሉ፣ ሙሉ ቅጠሎችን ይገድላሉ።\n\n**መንስኤ:**\nበመካከለኛ ሙቀት (18-27°C) እና በከባድ ጠል የሚወደድ የፈንገስ በሽታ።\n\n**በሰብል ላይ ያለው ተጽእኖ:**\nየፎቶሲንተሲስ ቦታን ይቀንሳል። ኢንፌክሽኑ አበባ ከመውጣቱ በፊት ከተከሰተ፣ **የምርት ብክነት ከ50% ሊበልጥ ይችላል**። ኢንፌክሽኑ ከታችኛው ቅጠሎች ወደ ላይ ይንቀሳቀሳል።',
      om: '**Qorannoo:** Balaayitii Baalaa (Leaf Blight)\n\n**Mallattoolee:**\nBaalota irratti madaa dheeraa, boca sigaaraa qabu, bifa daaraa-magariisa hanga booraa. Madaan walitti makamuu danda\'a, baala guutuu ajjeesa.\n\n**Ka\'umsa:**\nFangasii haala ho\'a giddugaleessa (18-27°C) fiihumanii cimaa jaallatu.\n\n**Dhiibbaa Midhaan Irra:**\nBakka footoosinteesisi hir\'isa. Faalamni daraaraa dura yoo uumame, **kasaaraan oomishaa 50% olii ta\'uu danda\'a**. Faalamni baala jalaa gara oliitti deema.',
    },
    treatment: {
      en: '**Chemical Control Protocol:**\n\n1.  **Fungicide:** Apply **Mancozeb 75% WP** (2.5g per Liter) or **Propiconazole**.\n2.  **Timing:** Spray immediately upon seeing lesions. Repeat every 7-10 days.\n3.  **Application:** Ensure thorough coverage of lower leaves where infection starts.',
      am: '**የኬሚካል ቁጥጥር ፕሮቶኮል:**\n\n1.  **ፀረ-ፈንገስ:** **Mancozeb 75% WP** (2.5g በሊትር) ወይም **Propiconazole** ይጠቀሙ።\n2.  **ጊዜ:** ቁስሎች ሲታዩ ወዲያውኑ ይረጩ። በየ7-10 ቀኑ ይድገሙ።\n3.  **አጠቃቀም:** ኢንፌክሽኑ በሚጀምርበት ታችኛው ቅጠሎች ላይ በደንብ መዳረሱን ያረጋግጡ።',
      om: '**To\'annoo Keemikaalaa:**\n\n1.  **Farra Fangasii:** **Mancozeb 75% WP** (2.5g Liitiirii tokkotti) ykn **Propiconazole** fayyadamaa.\n2.  **Yeroo:** Madaan yammuu mul\'atu battalumatti biifaa. Guyyaa 7-10tti irra deebi\'aa.\n3.  **Fayyadhama:** Baalota jalaa bakka faalamni ka\'utti sirriitti waliin ga\'uu mirkaneessaa.',
    },
    localRemedy: {
      en: '**Effective Local Treatments:**\n\n*   **Neem Leaf Extract:**\n    *   Crush 2kg neem leaves.\n    *   Soak in 10L water overnight.\n    *   Strain and add 1 tsp soap.\n    *   **Action:** Disrupts fungal growth.\n\n*   **Ash Dusting:**\n    *   Apply cooled wood ash on leaves early morning when dew is present.\n    *   **Action:** Changes leaf pH, making it hostile to fungus.',
      am: '**ውጤታማ የአካባቢ ህክምናዎች:**\n\n*   **የኒም ቅጠል ጭማቂ:**\n    *   2ኪሎ የኒም ቅጠሎችን ይፍጩ።\n    *   በ10ሊ ውሃ ውስጥ ለአዳር ያስቀምጡ።\n    *   ያጣሩ እና 1 የሻይ ማንኪያ ሳሙና ይጨምሩ።\n    *   **ተግባር:** የፈንገስ እድገትን ያስተጓጉላል።\n\n*   **የአመድ አቧራ:**\n    *   ጠል በሚኖርበት ጊዜ ጠዋት ላይ የቀዘቀዘ እንጨት አመድ በቅጠሎች ላይ ይበትኑ።\n    *   **ተግባር:** የቅጠል pH ይለውጣል፣ ለፈንገስ ምቹ እንዳይሆን ያደርጋል።',
      om: '**Qoracha Naannoo Bu\'a Qabeessa:**\n\n*   **Cuunfaa Baala Niimii:**\n    *   Baala niimii 2kg tumaa.\n    *   Bishaan 10L keessa halkan guutuu bulchaa.\n    *   Gingilchaatii saamunaa fal\'aana 1 itti dabalaa.\n    *   **Dalagaa:** Guddina fangasii ni jeeqa.\n\n*   **Daaraa Firfirsuu:**\n    *   Ganama barii yammuu hurriin jiru daaraa qabbanaa\'e firfirsaa.\n    *   **Dalagaa:** pH baalaa jijjiira, fangasiidhaaf akka hin mijanne godha.',
    },
    prevention: {
      en: '**Preventive Strategy:**\n1.  **Crop Rotation:** Do not plant maize/corn in the same field for 2 years.\n2.  **Residue Management:** Plow under or remove crop debris (fungus survives in debris).\n3.  **Resistant Varieties:** Use hybrid seeds known for resistance to *Turcicum*.',
      am: '**የመከላከያ ስልት:**\n1.  **ሰብል መዞር:** ለ2 ዓመታት በተመሳሳይ ማሳ ላይ በቆሎ አይትከሉ።\n2.  **የቅሪት አስተዳደር:** የሰብል ቅሪቶችን ይቀብሩ ወይም ያስወግዱ (ፈንገስ በቅሪቶች ውስጥ ይኖራል)።\n3.  **ተከላካይ ዝርያ:** ለ *Turcicum* የመቋቋም ችሎታ ያላቸውን ዲቃላ ዘሮች ይጠቀሙ።',
      om: '**Toftaa Ittisaa:**\n1.  **Jijjiirraa Midhaanii:** Waggaa 2f boqqoolloo dirree wal fakkaatu irratti hin dhaabinaa.\n2.  **Bulchiinsa Hambaa:** Hambaa midhaanii qotaa ykn balleessaa (fangasiin hambaa keessa jiraata).\n3.  **Sinyii Dandamatu:** Sanyii *Turcicum* dandamachuun beekamu fayyadamaa.',
    },
  },

  // ==================== RUST ====================
  {
    id: 'rust_general',
    disease: 'rust',
    condition: 'general',
    title: {
      en: 'Common Rust',
      am: 'የዝገት በሽታ (Common Rust)',
      om: 'Waraantoo (Common Rust)',
    },
    description: {
      en: '**Diagnosis:** Puccinia sorghi (Common Rust)\n\n**Symptoms:**\nSmall, powdery pustules on both leaf surfaces. Initially brown, turning black as the plant matures.\n\n**Cause:**\nFungal spores spread by wind. Thrives in cool (16-23°C) and humid conditions.\n\n**Effect:**\nSevere infection causes leaves to yellow and die (necrosis), leading to light weight grains and stunted cobs.',
      am: '**ምርመራ:** የዝገት በሽታ (Common Rust)\n\n**ምልክቶች:**\nበሁለቱም የቅጠል ገጽታዎች ላይ ትናንሽ፣ ዱቄት መሰል አረፋዎች። መጀመሪያ ቡናማ፣ ተክሉ ሲያድግ ወደ ጥቁር ይለወጣሉ።\n\n**መንስኤ:**\nበንፋስ የሚሰራጩ የፈንገስ ስፖሮች። በቀዝቃዛ (16-23°C) እና እርጥብ ሁኔታዎች ውስጥ በደንብ ይራባል።\n\n**ውጤት:**\nከባድ ኢንፌክሽን ቅጠሎች እንዲቢጫጩ እና እንዲሞቱ (necrosis) ያደርጋል፣ ይህም ቀላል ክብደት ያላቸውን እህሎች እና የቀነሰ ምርት ያስከትላል።',
      om: '**Qorannoo:** Waraantoo (Common Rust)\n\n**Mallattoolee:**\nTuqaawwan xixiqqoo, daakuu fakkaatan gubbaa fi jala baalaa irratti. Jalqaba booraa, booda gurraachatti jijjiirama.\n\n**Ka\'umsa:**\nIspoorii fangasii qilleensaan faca\'u. Haala qabbanaa\'aa (16-23°C) fi jiidhaa jaallata.\n\n**Dhiibbaa:**\nFaalamni cimaan baalli akka keelloo ta\'uu fi gogu (necrosis) fida, ija salphaa fi boqqoolloo dadhabaa fida.',
    },
    treatment: {
      en: '**Chemical Control:**\n\n1.  **Fungicide:** Apply **Sulphur** based sprays or **Tebuconazole**.\n2.  **Immediate Action:** Spray at the very first sign of pustules.\n3.  **Frequency:** Every 10-14 days depending on severity.',
      am: '**የኬሚካል ቁጥጥር:**\n\n1.  **ፀረ-ፈንገስ:** **በሰልፈር** ላይ የተመሰረቱ ስፕሬይ ወይም **Tebuconazole** ይጠቀሙ።\n2.  **አስቸኳይ እርምጃ:** አረፋዎች እንደታዩ ወዲያውኑ ይረጩ።\n3.  **ድግግሞሽ:** እንደ ክብደቱ በየ10-14 ቀኑ።',
      om: '**To\'annoo Keemikaalaa:**\n\n1.  **Farra Fangasii:** Dhangala\'aa **Salfar** qabu ykn **Tebuconazole** fayyadamaa.\n2.  **Tarkaanfii Hatattamaa:** Mallattoon jalqabaa akkuma mul\'ateen biifaa.\n3.  **Irra Deebii:** Akka ulfaatina isaatti guyyaa 10-14tti.',
    },
    localRemedy: {
      en: '**Organic & Local Solutions:**\n\n*   **Papaya Leaf Extract:**\n    *   Crush 1kg papaya leaves in water.\n    *   Filter and spray.\n    *   **Why:** Contains enzymes that inhibit rust spores.\n\n*   **Milk Solution:**\n    *   Mix 1 part milk with 10 parts water.\n    *   Spray in bright sunlight.\n    *   **Why:** Milk proteins interact with sun to burn out the fungus.',
      am: '**ኦርጋኒክ እና የአካባቢ መፍትሄዎች:**\n\n*   **የፓፓያ ቅጠል ጭማቂ:**\n    *   1ኪሎ የፓፓያ ቅጠሎችን በውሃ ይፍጩ።\n    *   ያጣሩ እና ይረጩ።\n    *   **ለምን:** የዝገት ስፖሮችን የሚከላከሉ ኢንዛይሞችን ይዟል።\n\n*   **የወተት መፍትሄ:**\n    *   1 እጅ ወተት ከ10 እጅ ውሃ ጋር ይቀላቅሉ።\n    *   በደማቅ ፀሐይ ይረጩ።\n    *   **ለምን:** የወተት ፕሮቲኖች ከፀሐይ ጋር በመገናኘት ፈንገሱን ያቃጥላሉ።',
      om: '**Furmaata Uumamaa fi Naannoo:**\n\n*   **Cuunfaa Baala Paappayyaa:**\n    *   Baala paappayyaa 1kg bishaan keessatti tumaa.\n    *   Gingilchaa biifaa.\n    *   **Maaliif:** Inzaayimoota ispoorii waraantoo ittisan qaba.\n\n*   **Makaa Aannanii:**\n    *   Aannan harka 1 bishaan harka 10 waliin makaa.\n    *   Osoo aduun jirtuu biifaa.\n    *   **Maaliif:** Pirootiiniin aannanii aduu waliin ta\'uun fangasii gubaa.',
    },
    prevention: {
      en: '**Prevention - Best Practices:**\n1.  **Timing:** Plant early to mature before rust season peaks.\n2.  **Fertilizer:** Avoid excess Nitrogen (makes plant tissue soft and vulnerable).\n3.  **Weeding:** Remove Oxalis weeds (alternate host for rust).',
      am: '**መከላከያ - ምርጥ ልምዶች:**\n1.  **ጊዜ:** የዝገት ወቅት ከመድረሱ በፊት እንዲበስል ቀድመው ይትከሉ።\n2.  **ማዳበሪያ:** ከመጠን በላይ ናይትሮጅን ያስወግዱ (ተክሉን ለስላሳ እና ተጋላጭ ያደርገዋል)።\n3.  **አረም:** Oxalis አረሞችን ያስወግዱ (ለዝገት መጠለያ ናቸው)።',
      om: '**Ittisa - Shaakala Gaarii:**\n1.  **Yeroo:** Waraantoon osoo hin babal\'atin akka ga\'uuf dura dhaabaa.\n2.  **Xaa\'oo:** Naayitiroojiinii baay\'isuu hir\'isaa (biqiltuu lallaaffisee miidhaaf saaxila).\n3.  **Aramaa:** Aramaa Okzaaliis buqqisaa (waraantoodhaaf mana ta\'a).',
    },
  },

  // ==================== POWDERY MILDEW ====================
  {
    id: 'powdery_mildew_general',
    disease: 'powdery_mildew',
    condition: 'general',
    title: {
      en: 'Powdery Mildew',
      am: 'የዱቄት ሻጋታ (Powdery Mildew)',
      om: 'Shittoo Adii (Powdery Mildew)',
    },
    description: {
      en: '**Diagnosis:** Erysiphales fungi\n\n**Symptoms:**\nWhite, dusty coating on leaves, stems, and fruit. Leaves may curl, turn yellow, or dry out.\n\n**Cause:**\nHigh humidity at night and dry warm days. Poor air circulation favors spread.\n\n**Effect:**\nBlocks sunlight, halting photosynthesis. Nutrients are drained from the plant. Yield quality significantly reduced.',
      am: '**ምርመራ:** የዱቄት ሻጋታ\n\n**ምልክቶች:**\nበቅጠሎች፣ በግንዶች እና በፍራፍሬዎች ላይ ነጭ፣ ዱቄት መሰል ሽፋን። ቅጠሎች ሊጠምዘዙ፣ ወደ ቢጫነት ሊለወጡ ወይም ሊደርቁ ይችላሉ።\n\n**መንስኤ:**\nበሌሊት ከፍተኛ እርጥበት እና በቀን ደረቅ ሙቀት። ደካማ የአየር ዝውውር ስርጭትን ያበረታታል።\n\n**ውጤት:**\nየፀሐይ ብርሃንን ይዘጋል፣ ፎቶሲንተሲስን ያቆማል። ንጥረ ነገሮች ከተክሉ ይወሰዳሉ። የምርት ጥራት በከፍተኛ ሁኔታ ይቀንሳል።',
      om: '**Qorannoo:** Shittoo Adii\n\n**Mallattoolee:**\nBaala, jirmaa fi ija irratti daakuu adii, kan awwaara fakkaatu. Baalau maramaru, keelloo ta\'uu ykn gogu danda\'a.\n\n**Ka\'umsa:**\nJiidhina halkanii fi ho\'a guyyaa. Qilleensi gaariitti naanna\'uu dhabuun ni babal\'isa.\n\n**Dhiibbaa:**\nIbsaa aduu ittisa, footoosinteesisi dhorka. Sooranni biqiltuu keessaa dhumata. Qulqullinni oomishaa baay\'ee hir\'ata.',
    },
    treatment: {
      en: '**Chemical Control:**\n\n1.  **Fungicide:** **Sulphur 80% WP** is highly effective.\n2.  **Alternatives:** **Triadimefon** or **Propiconazole**.\n3.  **Caution:** Do not spray sulphur on hot days (>30°C) to avoid leaf burn.',
      am: '**የኬሚካል ቁጥጥር:**\n\n1.  **ፀረ-ፈንገስ:** **Sulphur 80% WP** በጣም ውጤታማ ነው።\n2.  **አማራጮች:** **Triadimefon** ወይም **Propiconazole**።\n3.  **ጥንቃቄ:** የቅጠል ቃጠሎን ለመከላከል በሞቃታማ ቀናት (>30°C) ሰልፈርን አይረጩ።',
      om: '**To\'annoo Keemikaalaa:**\n\n1.  **Farra Fangasii:** **Sulphur 80% WP** baay\'ee bu\'a qabeessa.\n2.  **Filannoo:** **Triadimefon** ykn **Propiconazole**.\n3.  **Of Eeggannoo:** Guyyaa ho\'aa (>30°C) salfar hin biifinaa, baala guba.',
    },
    localRemedy: {
      en: '**Kitchen & Garden Remedies:**\n\n*   **Baking Soda Formula:**\n    *   1 tbsp baking soda + 1 tsp liquid soap + 4L water.\n    *   **Action:** Disrupts cell balance of the fungus immediately.\n\n*   **Wood Ash Solution:**\n    *   Mix wood ash with water (1:10), let sit for 2 hours, strain/filter.\n    *   Spray 2-3 times a week.',
      am: '**የወጥ ቤት እና የአትክልት መፍትሄዎች:**\n\n*   **የቤኪንግ ሶዳ ቀመር:**\n    *   1 የሾርባ ማንኪያ ቤኪንግ ሶዳ + 1 የሻይ ማንኪያ ፈሳሽ ሳሙና + 4 ሊትር ውሃ።\n    *   **ተግባር:** የፈንገስን የሴል ሚዛን ወዲያውኑ ያዛባል።\n\n*   **የእንጨት አመድ መፍትሄ:**\n    *   የእንጨት አመድ ከውሃ ጋር (1:10) ይቀላቅሉ፣ ለ2 ሰዓታት ያቆዩ፣ ያጣሩ።\n    *   በሳምንት 2-3 ጊዜ ይረጩ።',
      om: '**Furmaata Manaa:**\n\n*   **Makaa Soodaa:**\n    *   Fal\'aana 1 sooda + fal\'aana shaayii 1 saamunaa + 4L bishaan.\n    *   **Dalagaa:** Battalumatti seelii fangasii diiga.\n\n*   **Makaa Daaraa:**\n    *   Daaraa mukaa bishaan (1:10) waliin makaa, sa\'aa 2 tursiisaa, gingilchaa.\n    *   Torbanitti yeroo 2-3 biifaa.',
    },
    prevention: {
      en: '**Prevention:**\n1.  **Airflow:** Prune excess foliage to ensure air moves through the crop.\n2.  **Sunlight:** Plant in full sun locations.\n3.  **Watering:** Water at the base, never sprinkle water on leaves.',
      am: '**መከላከያ:**\n1.  **አየር:** አየር በሰብሉ ውስጥ እንዲንቀሳቀስ ከመጠን በላይ ቅጠሎችን ይከርክሙ።\n2.  **ፀሐይ:** ሙሉ ፀሐይ ባለበት ቦታ ይትከሉ።\n3.  **ውሃ:** በግርጌው ላይ ያጠጡ፣ በቅጠሎች ላይ ውሃ በጭራሽ አይርጩ።',
      om: '**Ittisa:**\n1.  **Qilleensa:** Qilleensi akka darbuuf baala baay\'ee ta\'e mudaa.\n2.  **Aduu:** Bakka aduu gahaa argatutti dhaabaa.\n3.  **Bishaan:** Jala irratti obaasaa, baala irratti hin biifinaa.',
    },
  },

  // ==================== EARLY BLIGHT ====================
  {
    id: 'early_blight_general',
    disease: 'early_blight',
    condition: 'general',
    title: {
      en: 'Early Blight (Alternaria)',
      am: 'የቅድሚያ ብላይት (Early Blight)',
      om: 'Balaayitii Jalqabaa (Early Blight)',
    },
    description: {
      en: '**Diagnosis:** Alternaria solani\n\n**Symptoms:**\nDark, concentric rings (target-board effect) on lower leaves first. Spots enlarge and leaves turn yellow and drop off.\n\n**Cause:**\nFungus that survives in soil debris. Triggered by alternating wet/dry weather and temperatures of 24-29°C.\n\n**Effect:**\nDefoliation exposes fruit to sunscald and reduces yield potential. Can lead to collar rot on seedlings.',
      am: '**ምርመራ:** አልተርናሪያ ሶላኒ\n\n**ምልክቶች:**\nበታችኛው ቅጠሎች ላይ ጥቁር፣ ክብ ቀለበቶች (የዒላማ ሰሌዳ ውጤት)። ነጠብጣቦች ይሰፋሉ እና ቅጠሎች ወደ ቢጫነት ይለወጣሉ እና ይረግፋሉ።\n\n**መንስኤ:**\nበአፈር ቅሪት ውስጥ የሚኖር ፈንገስ። ቀያያሪ እርጥብ/ደረቅ የአየር ጠባይ እና ከ24-29°C ሙቀት ይቀሰቀሳል።\n\n**ውጤት:**\nቅጠል መውደቅ ፍራፍሬን ለፀሐይ ቃጠሎ ያጋልጣል እና የምርት አቅምን ይቀንሳል። በችግኞች ላይ የስር መበስበስ ሊያስከትል ይችላል።',
      om: '**Qorannoo:** Alternaria solani\n\n**Mallattoolee:**\nTuqaa gurraacha, geengoo qabu (bifa xiyyaa) jalqaba baala jalaa irra. Tuqaan ni bal\'ata, baalli keelloo ta\'ee harca\'a.\n\n**Ka\'umsa:**\nFangasii hambaa biyyee keessa jiraatu. Haala qilleensa jijjiiramaa jiidha/gogaa fi ho\'a 24-29°C tiin kaka\'a.\n\n**Dhiibbaa:**\nBaalli harca\'uun ija aduudhaaf saaxila, dandeettii oomishaa hir\'isa. Biqiltoota irratti tortora jirmaa fiduu danda\'a.',
    },
    treatment: {
      en: '**Chemical Control:**\n\n1.  **Protective Spray:** **Chlorothalonil** or **Mancozeb**.\n2.  **Systemic Option:** **Azoxystrobin** or **Difenoconazole** for curative action.\n3.  **Application:** Start preventative sprays before symptoms appear in high-risk weather.',
      am: '**የኬሚካል ቁጥጥር:**\n\n1.  **የመከላከያ ስፕሬይ:** **Chlorothalonil** ወይም **Mancozeb**።\n2.  **ሥርዓታዊ አማራጭ:** **Azoxystrobin** ወይም **Difenoconazole** ለመዳን።\n3.  **አጠቃቀም:** በከፍተኛ አደጋ የአየር ሁኔታ ምልክቶች ከመታየታቸው በፊት የመከላከያ ስፕሬይ ይጀምሩ።',
      om: '**To\'annoo Keemikaalaa:**\n\n1.  **Biifa Ittisaa:** **Chlorothalonil** ykn **Mancozeb**.\n2.  **Filannoo Sirnaa:** **Azoxystrobin** ykn **Difenoconazole** fayyisuuf.\n3.  **Fayyadhama:** Haala qilleensa sodaachisaa keessatti mallattoon osoo hin mul\'atin biifa ittisaa jalqabaa.',
    },
    localRemedy: {
      en: '**Homebrew Solutions:**\n\n*   **Garlic & Onion Spray:**\n    *   Blend 50g garlic + 50g onion.\n    *   Soak in water/oil overnight.\n    *   **Action:** Strong sulfur compounds inhibit fungal spores.\n\n*   **Compost Tea:**\n    *   Soak mature compost in water (1:5) for 3 days.\n    *   Spray beneficial microbes onto leaves to outcompete pathogen.',
      am: '**የቤት ውስጥ መፍትሄዎች:**\n\n*   **የነጭ ሽንኩርት እና ሽንኩርት ስፕሬይ:**\n    *   50 ግራም ነጭ ሽንኩርት + 50 ግራም ሽንኩርት ይፍጩ።\n    *   በውሃ/ዘይት ውስጥ ለአዳር ያስቀምጡ።\n    *   **ተግባር:** ጠንካራ የሰልፈር ውህዶች የፈንገስ ስፖሮችን ይከላከላሉ።\n\n*   **የኮምፖስት ሻይ:**\n    *   የበሰለ ኮምፖስትን በውሃ (1:5) ውስጥ ለ3 ቀናት ያስቀምጡ።\n    *   ባክቴሪያን ለማሸነፍ ጠቃሚ ማይክሮቦችን በቅጠሎች ላይ ይረጩ።',
      om: '**Furmaata Manaa:**\n\n*   **Ispiree Qullubbii Adii fi Diimaa:**\n    *   Qullubbii adii 50g + qullubbii diimaa 50g makaa.\n    *   Bishaan/zayita keessa halkan guutuu bulchaa.\n    *   **Dalagaa:** Kompaawundoonni salfarii cimaan ispoorii fangasii ittisu.\n\n*   **Shaayii Kompostii:**\n    *   Kompostii bilchaate bishaan (1:5) keessa guyyaa 3f cuuphaa.\n    *   Jiraattota xixiqqoo faayidaa qaban baala irratti biifuun dhibee mo\'adhaa.',
    },
    prevention: {
      en: '**Prevention:**\n1.  **Drip Irrigation:** Avoid wetting leaves (fungi need moisture to germinate).\n2.  **Staking:** Keep fruit and leaves off the soil.\n3.  **Rotation:** 3-year rotation away from Solanaceous crops (Tomato, Potato, Eggplant).',
      am: '**መከላከያ:**\n1.  **የጠብታ መስኖ:** ቅጠሎችን ማርጠብ ያስወግዱ (ፈንገሶች ለመብቀል እርጥበት ይፈልጋሉ)።\n2.  **መደገፍ:** ፍራፍሬን እና ቅጠሎችን ከአፈር ያርቁ።\n3.  **ሰብል መዞር:** ከSolanaceous ሰብሎች (ቲማቲም፣ ድንች፣ ኤግፕላንት) የ3 ዓመት መዞር ያድርጉ።',
      om: '**Ittisa:**\n1.  **Jallisii Cophaa:** Baala jiidhisuu dhiisaa (fangasiin biqiluuf jiidha barbaada).\n2.  **Utubuu:** Ija fi baala biyyee irraa fageessaa.\n3.  **Jijjiirraa:** Waggaa 3f midhaan maatii Solanaceous (Timatima, Dinnicha) irraa jijjiiraa.',
    },
  },

  // ==================== LATE BLIGHT ====================
  {
    id: 'late_blight_general',
    disease: 'late_blight',
    condition: 'general',
    title: {
      en: 'Late Blight (Phytophthora)',
      am: 'የዘገየ ብላይት (Late Blight)',
      om: 'Balaayitii Dhumaa (Late Blight)',
    },
    description: {
      en: '**Diagnosis:** Phytophthora infestans\n\n**CRITICAL WARNING:** This is a highly destructive disease.\n\n**Symptoms:**\nWater-soaked spots on leaves that rapidly turn brown/black. White fuzzy mold on leaf undersides in humid weather.\n\n**Cause:**\nCool (10-24°C) and wet conditions. Spreads via wind and water splash.\n\n**Effect:**\nCapable of destroying an entire field in days. Causes tuber rot in potatoes and fruit rot in tomatoes.',
      am: '**ምርመራ:** Phytophthora infestans\n\n**ወሳኝ ማስጠንቀቂያ:** ይህ በጣም አጥፊ በሽታ ነው።\n\n**ምልክቶች:**\nበቅጠሎች ላይ ውሃ የገባባቸው ነጠብጣቦች በፍጥነት ወደ ቡናማ/ጥቁር ይለወጣሉ። በእርጥብ የአየር ጠባይ በቅጠል ታችኛው ክፍል ላይ ነጭ ለስላሳ ሻጋታ።\n\n**መንስኤ:**\nቀዝቃዛ (10-24°C) እና እርጥብ ሁኔታዎች። በንፋስ እና በውሃ መፍሰስ ይሰራጫል።\n\n**ውጤት:**\nሙሉ እርሻን በቀናት ውስጥ የማጥፋት አቅም አለው። በድንች ውስጥ የድንች መበስበስ እና በቲማቲም ውስጥ የፍራፍሬ መበስበስ ያስከትላል።',
      om: '**Qorannoo:** Phytophthora infestans\n\n**AKEKKACHIISA CIMAA:** Kun dhukkuba baay\'ee miidhaa geessisu dha.\n\n**Mallattoolee:**\nTuqaa bishaan jiidhe baala irratti kan dafee gara booraa/gurraachatti jijjiiramu. Haala jiidhaa keessatti jala baalaatti shittoo adii.\n\n**Ka\'umsa:**\nHaala qabbanaa\'aa (10-24°C) fi jiidhaa. Qilleensaa fi bishaan dhangala\'uun babal\'ata.\n\n**Dhiibbaa:**\nDirree guutuu guyyoota keessatti balleessuu danda\'a. Dinnicha irratti tortora hundee fi timatima irratti tortora ijaa fida.',
    },
    treatment: {
      en: '**EMERGENCY CONTROL:**\n\n1.  **Systemic Fungicide:** Use **Metalaxyl** (Ridomil Gold) immediately.\n2.  **Contact Fungicide:** **Mancozeb** or **Chlorothalonil** thereafter.\n3.  **Application:** Spray entire field including healthy plants to form a barrier.\n4.  **Harvest:** If severe, kill vines and harvest tubers/fruits early.',
      am: '**የአደጋ ጊዜ ቁጥጥር:**\n\n1.  **ሥርዓታዊ ፀረ-ፈንገስ:** ወዲያውኑ **Metalaxyl** (Ridomil Gold) ይጠቀሙ።\n2.  **የንክኪ ፀረ-ፈንገስ:** ከዚያ በኋላ **Mancozeb** ወይም **Chlorothalonil**።\n3.  **አጠቃቀም:** መከላከያ ለመፍጠር ጤናማ ተክሎችን ጨምሮ መላውን እርሻ ይረጩ።\n4.  **መከር:** ከባድ ከሆነ ወይኑን ይገድሉ እና ድንች/ፍራፍሬዎችን ቀድመው ይሰብስቡ።',
      om: '**TO\'ANNOO HATATTAMAA:**\n\n1.  **Farra Fangasii Sirnaa:** Battalumatti **Metalaxyl** (Ridomil Gold) fayyadamaa.\n2.  **Farra Fangasii Tuqaatiin:** Sana booda **Mancozeb** ykn **Chlorothalonil**.\n3.  **Fayyadhama:** Ittisa uumuuf biqiltoota fayyaa dabalatee dirree guutuu biifaa.\n4.  **Sassaabbii:** Cimaa yoo ta\'e, baala gubaa ija/hundee lammata sassaabaa.',
    },
    localRemedy: {
      en: '**Supportive Measures (NOT a replacement for emergency control):**\n\n*   **Hot Water Spray:**\n    *   Spray water at 45-50°C in early morning.\n    *   **Action:** Kills surface spores without cooking the leaf.\n\n*   **Liquid Copper (Bordeaux Mix):**\n    *   Mix Copper Sulfate + Lime.\n    *   **Action:** Strongest traditional fungicide available.',
      am: '**ድጋፍ ሰጪ እርምጃዎች (ለአደጋ ጊዜ ቁጥጥር ምትክ አይደለም):**\n\n*   **የሙቅ ውሃ ስፕሬይ:**\n    *   ጠዋት ላይ ውሃ በ45-50°C ይረጩ።\n    *   **ተግባር:** ቅጠሉን ሳይጎዳ የገጽታ ስፖሮችን ይገድላል።\n\n*   **ፈሳሽ መዳብ (የቦርዶ ድብልቅ):**\n    *   የመዳብ ሰልፌት + ኖራ ይቀላቅሉ።\n    *   **ተግባር:** ያሉ ጠንካራ ባህላዊ ፀረ-ፈንገስ።',
      om: '**Tarkaanfii Deeggarsaa (Bakka to\'annoo hatattamaa hin bu\'u):**\n\n*   **Biifa Bishaan Ho\'aa:**\n    *   Ganama barii bishaan 45-50°C biifaa.\n    *   **Dalagaa:** Baala osoo hin gubin ispoorii irra gubbaa ajjeesa.\n\n*   **Koopparii Dhangala\'aa (Makaa Boordoo):**\n    *   Koopparii Salfeetii + Nooraa makaa.\n    *   **Dalagaa:** Farra fangasii aadaa isa cimaa dha.',
    },
    prevention: {
      en: '**Strict Quarantine:**\n1.  **Seeds:** Use only CERTIFIED disease-free tubers/seeds.\n2.  **Disposal:** Burn all infected material immediately. DO NOT COMPOST.\n3.  **Weeds:** Remove Nightshade weeds (they carry the disease).',
      am: '**ጥብቅ ክልከላ:**\n1.  **ዘሮች:** የተረጋገጡ ከበሽታ ነፃ ድንች/ዘሮችን ብቻ ይጠቀሙ።\n2.  **ማስወገድ:** ሁሉንም የተበከሉ ቁሳቁሶች ወዲያውኑ ያቃጥሉ። ኮምፖስት አያድርጉ።\n3.  **አረም:** Nightshade አረሞችን ያስወግዱ (በሽታውን ይይዛሉ)።',
      om: '**Of Eeggannoo Cimaa:**\n1.  **Sanyii:** Hundee/sanyii dhukkuba irraa bilisa ta\'uu mirkanaa\'e qofa fayyadamaa.\n2.  **Dhabamsiisa:** Meeshaa faalame hunda battalumatti gubaa. KOMPOSTII HIN GODHINAA.\n3.  **Aramaa:** Aramaa Naayitisheedii buqqisaa (dhukkuba kana baatu).',
    },
  },

  // ==================== LEAF SPOT ====================
  {
    id: 'leaf_spot_general',
    disease: 'leaf_spot',
    condition: 'general',
    title: {
      en: 'Septoria / Leaf Spot',
      am: 'የቅጠል ነጠብጣብ (Leaf Spot)',
      om: 'Tuqaa Baalaa (Leaf Spot)',
    },
    description: {
      en: '**Diagnosis:** Bacterial or Fungal Spot (e.g., Septoria)\n\n**Symptoms:**\nNumerous small, circular spots with light gray centers and dark borders. "Pepper shaker" look on lower leaves.\n\n**Cause:**\nOvercrowding and splashing water. Survives on weeds and seeds.\n\n**Effect:**\nLoss of foliage weakens the plant. Sunscald on exposed fruits.',
      am: '**ምርመራ:** የባክቴሪያ ወይም የፈንገስ ነጠብጣብ (e.g., Septoria)\n\n**ምልክቶች:**\nብዙ ትናንሽ፣ ክብ ነጠብጣቦች ከቀላል ግራጫ ማዕከሎች እና ጥቁር ድንበሮች ጋር። በታችኛው ቅጠሎች ላይ "የበርበሬ መርጫ" መልክ።\n\n**መንስኤ:**\nመጨናነቅ እና የውሃ መፍሰስ። በአረሞች እና ዘሮች ላይ ይኖራል።\n\n**ውጤት:**\nየቅጠሎች መጥፋት ተክሉን ያዳክማል። በተጋለጡ ፍራፍሬዎች ላይ የፀሐይ ቃጠሎ።',
      om: '**Qorannoo:** Tuqaa Baakteeriyaa ykn Fangasii (fkf. Septoria)\n\n**Mallattoolee:**\nTuqaawwan xixiqqoo, geengoo ta\'an kan gidduun daaraa ifaa fi daangaan gurraacha ta\'e heddu. Baala jalaa irratti bifa "qaruuraa barbaree" qaba.\n\n**Ka\'umsa:**\nWalitti dhiphachuu fi bishaan dhangala\'u. Aramaa fi sanyii irratti jiraata.\n\n**Dhiibbaa:**\nBaala dhabuun biqiltuu dadhabsiisa. Ija saaxilame irratti gubaa aduu.',
    },
    treatment: {
      en: '**Control Measures:**\n\n1.  **Copper Fungicide:** Effective against both bacterial and fungal spots.\n2.  **Mancozeb:** Broad spectrum protection.\n3.  **Sanitation:** Remove infected leaves to slow spread.',
      am: '**የቁጥጥር እርምጃዎች:**\n\n1.  **የመዳብ ፀረ-ፈንገስ:** ለባክቴሪያ እና ፈንገስ ነጠብጣቦች ውጤታማ ነው።\n2.  **Mancozeb:** ሰፊ የጥበቃ ሽፋን።\n3.  **ንፅህና:** ስርጭትን ለመቀነስ የተበከሉ ቅጠሎችን ያስወግዱ።',
      om: '**Tarkaanfii To\'annoo:**\n\n1.  **Farra Fangasii Koopparii:** Tuqaa baakteeriyaa fi fangasii lamaanuu irratti bu\'a qabeessa.\n2.  **Mancozeb:** Eegumsa bal\'aa.\n3.  **Qulqullina:** Babal\'ina hir\'isuuf baala faalame buqqisaa.',
    },
    localRemedy: {
      en: '**Herbal Sprays:**\n\n*   **Aloe Vera Gel:**\n    *   Dissolve fresh gel in water (1:5).\n    *   **Action:** Coats leaf surface with antimicrobial layer.\n\n*   **Turmeric Dusting:**\n    *   Mix turmeric powder with wood ash.\n    *   Dust on affected areas.',
      am: '**የእፅዋት ስፕሬይ:**\n\n*   **የአሎ ቬራ ጄል:**\n    *   ትኩስ ጄልን በውሃ (1:5) ያሟሙ።\n    *   **ተግባር:** የቅጠል ገጽን በፀረ-ተህዋሲያን ሽፋን ይሸፍናል።\n\n*   **የእርድ ብናኝ:**\n    *   የእርድ ዱቄትን ከእንጨት አመድ ጋር ይቀላቅሉ።\n    *   በተጎዱ አካባቢዎች ላይ ይበትኑ።',
      om: '**Ispiree Qorichaa:**\n\n*   **Jeelii Alowee:**\n    *   Jeelii qabbanaa bishaan (1:5) keessatti bulbul.\n    *   **Dalagaa:** Qaama baalaa haguuggii farra jarmiitiin uwwisa.\n\n*   **Hurdii Firfirsuu:**\n    *   Daakuu hurdii daaraa mukaa waliin makaa.\n    *   Bakka miidhame irratti firfirsaa.',
    },
    prevention: {
      en: '**Prevention:**\n1.  **Mulching:** Cover soil to stop spores splashing up.\n2.  **Cleaning:** Disinfect tools (pruners/hoes) with bleach solution.\n3.  **Weed Control:** Eliminate weeds around field borders.',
      am: '**መከላከያ:**\n1.  **ሙልች:** ስፖሮች ወደ ላይ እንዳይፈስሱ አፈርን ይሸፍኑ።\n2.  **ማጽዳት:** መሳሪያዎችን (መቀሶች/ዶማዎች) በብሊች መፍትሄ ያጸዱ።\n3.  **የአረም ቁጥጥር:** በእርሻ ድንበሮች ዙሪያ ያሉ አረሞችን ያስወግዱ።',
      om: '**Ittisa:**\n1.  **Mulchii:** Ispoorii ol utaalu ittisuuf biyyee uwwisaa.\n2.  **Qulqulleessuu:** Meeshaalee (maqasii/akafa) bishaan biliichii qabuun qulqulleessaa.\n3.  **To\'annoo Aramaa:** Daangaa dirree irraa aramaa balleessaa.',
    },
  },

  // ==================== MOSAIC VIRUS ====================
  {
    id: 'mosaic_virus_general',
    disease: 'mosaic_virus',
    condition: 'general',
    title: {
      en: 'Mosaic Virus',
      am: 'የሞዛይክ ቫይረስ (Mosaic Virus)',
      om: 'Vaayirasii Moozaayikii (Mosaic Virus)',
    },
    description: {
      en: '**Diagnosis:** Viral Infection (CMV/TMV)\n\n**Symptoms:**\nMottled light and dark green pattern on leaves. Leaves curled, wrinkled, or stunted. Veins may be yellow.\n\n**Cause:**\nSpread by insect vectors (Aphids, Whiteflies) or mechanical contact (smokers hands).\n\n**Effect:**\n**NO CURE.** Systemic infection leads to stunted plants and deformed, bitter fruit.',
      am: '**ምርመራ:** የቫይረስ ኢንፌክሽን (CMV/TMV)\n\n**ምልክቶች:**\nበቅጠሎች ላይ የብርሃን እና ጥቁር አረንጓዴ ነጠብጣብ ንድፍ። ቅጠሎች ይጠምዘዛሉ፣ ይሸበሸባሉ ወይም ይቀንሳሉ። ደም ስሮች ቢጫ ሊሆኑ ይችላሉ።\n\n**መንስኤ:**\nበነፍሳት ተሸካሚዎች (ቅማሎች፣ ነጭ ዝንቦች) ወይም በሜካኒካዊ ንክኪ (የአጫሾች እጆች) ይሰራጫል።\n\n**ውጤት:**\n**መድኃኒት የለም።** ሥርዓታዊ ኢንፌክሽን ወደ ቀነሱ ተክሎች እና የተዛባ፣ መራራ ፍራፍሬ ይመራል።',
      om: '**Qorannoo:** Faalama Vaayirasii (CMV/TMV)\n\n**Mallattoolee:**\nBifa magariisa ifaa fi dukkanaa\'aa wal makaa baala irratti. Baalli ni maramara, ni shuntuura, ykn ni gabaabbata. Hiddi baalaa keelloo ta\'uu danda\'a.\n\n**Ka\'umsa:**\nIlbiisotaan (Xuxee, Siiniyyoo Adii) ykn tuqaa qaamaatiin (harka namoota sigaaraa xuuxanii) babal\'ata.\n\n**Dhiibbaa:**\n**QORICHI HIN JIRU.** Faalamni sirnaa biqiltuu gabaabbataa fi ija fokkisaa, hadhaa\'aa fida.',
    },
    treatment: {
      en: '**Containment Protocol (NO CHEMICAL CURE):**\n\n1.  **Roguing:** Uproot and BURN infected plants immediately. Do not touch healthy plants after touching sick ones.\n2.  **Vector Control:** Spray **Imidacloprid** or **Acetamiprid** to kill aphids/whiteflies carrying the virus.',
      am: '**የመያዝ ፕሮቶኮል (ኬሚካላዊ መድኃኒት የለም):**\n\n1.  **መንቀል:** የተበከሉ ተክሎችን ወዲያውኑ ንቀሉ እና አቃጥሉ። የታመሙትን ከነኩ በኋላ ጤናማ ተክሎችን አይንኩ።\n2.  **ተሸካሚ ቁጥጥር:** ቫይረሱን የሚሸከሙ ቅማሎችን/ነጭ ዝንቦችን ለመግደል **Imidacloprid** ወይም **Acetamiprid** ይረጩ።',
      om: '**Pirootokoolii To\'annoo (QORICHA KEEMIKAALAA HIN QABU):**\n\n1.  **Buqqisuu:** Biqiltoota faalaman battalumatti buqqisaatii GUBAA. Isaan dhukkubsatan tuqxanii booda kan fayyaa hin tuqinaa.\n2.  **To\'annoo Geessituu:** Xuxee/siiniyyoo adii vaayirasii baatan ajjeesuuf **Imidacloprid** ykn **Acetamiprid** biifaa.',
    },
    localRemedy: {
      en: '**Vector Repellents:**\n\n*   **Chili-Garlic Spray:**\n    *   Very spicy spray to repel aphids.\n    *   **Recipe:** Blend hot peppers + garlic + water. Filter well.\n\n*   **Soap Water:**\n    *   Kills soft-bodied aphids on contact.\n    *   **Recipe:** 1 tbsp soap per liter of water.',
      am: '**ተሸካሚ መከላከያዎች:**\n\n*   **የሚጥሚጣ-ነጭ ሽንኩርት ስፕሬይ:**\n    *   ቅማሎችን ለማባረር በጣም ቅመም ያለው ስፕሬይ።\n    *   **አዘገጃጀት:** ትኩስ በርበሬ + ነጭ ሽንኩርት + ውሃ ይፍጩ። በደንብ ያጣሩ።\n\n*   **የሳሙና ውሃ:**\n    *   ለስላሳ ሰውነት ያላቸውን ቅማሎች በንክኪ ይገድላል።\n    *   **አዘገጃጀት:** በአንድ ሊትር ውሃ 1 የሾርባ ማንኪያ ሳሙና።',
      om: '**Ittisa Geessituu:**\n\n*   **Ispiree Qullubbii-Mimmixaa:**\n    *   Xuxee ari\'uuf ispiree baay\'ee gubaa.\n    *   **Qophii:** Mimmixa gubaa + qullubbii + bishaan makaa. Sirriitti gingilchaa.\n\n*   **Bishaan Saamunaa:**\n    *   Xuxee qaama lallaafaa qaban tuqaadhaan ajjeesa.\n    *   **Qophii:** Bishaan liitira tokkotti saamunaa fal\'aana 1.',
    },
    prevention: {
      en: '**Strict Hygiene:**\n1.  **Viral-Free Seeds:** Buy certified seeds only.\n2.  **Hand Washing:** Wash hands with soap/milk before handling plants (milk deactivates some viruses).\n3.  **Weed-Free:** Aphids hide in weeds. Keep borders clean.',
      am: '**ጥብቅ ንፅህና:**\n1.  **ከቫይረስ ነፃ ዘሮች:** የተረጋገጡ ዘሮችን ብቻ ይግዙ።\n2.  **እጅ መታጠብ:** ተክሎችን ከመያዝዎ በፊት እጅዎን በሳሙና/ወተት ይታጠቡ (ወተት አንዳንድ ቫይረሶችን ያቦዝናል)።\n3.  **ከአረም ነፃ:** ቅማሎች በአረም ውስጥ ይደበቃሉ። ድንበሮችን ንጹህ ያድርጉ።',
      om: '**Qulqullina Cimaa:**\n1.  **Sanyii Vaayirasii Maleessa:** Sanyii mirkanaa\'e qofa bitaa.\n2.  **Harka Dhiqachuu:** Biqiltuu tuquun dura harka saamunaa/aunnaniin dhiqadhaa (aannan vaayirasii tokko tokko dadhabsiisa).\n3.  **Aramaa Maleessa:** Xuxeen aramaa keessa dhokata. Daangaa qulqulleessaa.',
    },
  },

  // ==================== NUTRIENT DEFICIENCY ====================
  {
    id: 'nutrient_deficiency_general',
    disease: 'nutrient_deficiency',
    condition: 'general',
    title: {
      en: 'Nutrient Deficiency',
      am: 'የንጥረ ነገር እጥረት (Nutrient Deficiency)',
      om: 'Hir\'ina Soorataa (Nutrient Deficiency)',
    },
    description: {
      en: '**Diagnosis:** Abiotic Stress (Not a disease)\n\n**Symptoms:**\n*   **Nitrogen:** V-shaped yellowing starting at leaf tips.\n*   **Phosphorus:** Purpling of leaves.\n*   **Potassium:** Yellowing/browning of leaf edges (firing).\n\n**Cause:**\nPoor soil fertility, pH imbalance, or drought preventing nutrient uptake.\n\n**Effect:**\nStunted growth, poor ear development, and significant yield reduction.',
      am: '**ምርመራ:** ግዑዝ ውጥረት (በሽታ አይደለም)\n\n**ምልክቶች:**\n*   **ናይትሮጅን:** በቅጠል ጫፎች የሚጀምር V-ቅርጽ ያለው ቢጫነት።\n*   **ፎስፈረስ:** የቅጠሎች ወደ ሐምራዊነት መለወጥ።\n*   **ፖታስየም:** የቅጠል ጠርዞች ቢጫነት/ቡናማነት (ማቃጠል)።\n\n**መንስኤ:**\nደካማ የአፈር ለምነት፣ የpH አለመመጣጠን፣ ወይም የንጥረ ነገር መምጠጥን የሚከለክል ድርቅ።\n\n**ውጤት:**\nየእድገት መቀነስ፣ ደካማ የፍሬ እድገት እና ከፍተኛ የምርት መቀነስ።',
      om: '**Qorannoo:** Rakkoo Soorataa (Dhukkuba miti)\n\n**Mallattoolee:**\n*   **Naayitiroojiinii:** Keelloo ta\'uu boca-V fiixee baalaa irratti jalqabu.\n*   **Foosfarasii:** Baalli dhiilgee ta\'u.\n*   **Pootaasiyeemii:** Qarqara baalaa keelloo/booraa ta\'uu (gubachuu).\n\n**Ka\'umsa:**\nBiyyee lallaafaa, pH wal hin madaalle, ykn hongee soorata xuuxuu dhoorku.\n\n**Dhiibbaa:**\nGuddina gufate, guddina ijaa dadhabaa, fi hir\'ina oomishaa guddaa.',
    },
    treatment: {
      en: '**Corrective Action:**\n\n1.  **Immediate:** Apply liquid fertilizer or foliar spray for quick uptake.\n2.  **Nitrogen:** Apply **Urea** (top dressing) when soil is moist.\n3.  **Phosphorus/Potassium:** Apply **DAP** or **NPK** near the root zone.',
      am: '**እርምት እርምጃ:**\n\n1.  **ወዲያውኑ:** ለፈጣን መምጠጥ ፈሳሽ ማዳበሪያ ወይም የቅጠል ስፕሬይ ይጠቀሙ።\n2.  **ናይትሮጅን:** አፈር እርጥብ በሚሆንበት ጊዜ **ዩሪያ** (ከላይ ማልበስ) ይጨምሩ።\n3.  **ፎስፈረስ/ፖታስየም:** በስሩ ዞን አቅራቢያ **DAP** ወይም **NPK** ይጨምሩ።',
      om: '**Tarkaanfii Sirreessuu:**\n\n1.  **Battalumatti:** Dafbee akka xuuxamuuf xaa\'oo dhangala\'aa ykn ispiree baalaa fayyadami.\n2.  **Naayitiroojiinii:** Yoo biyyoon jiidha qabaate **Yuuriyaa** (irra gubbaa) fayyadami.\n3.  **Foosfarasii/Pootaasiyeemii:** Naannoo hundaatti **DAP** ykn **NPK** fayyadami.',
    },
    localRemedy: {
      en: '**Organic Amendments:**\n\n*   **Manure:** Well-rotted cow/chicken manure is rich in Nitrogen.\n*   **Bone Meal:** Crushed bones provide Phosphorus.\n*   **Banana Peels:** Bury chopped peels for Potassium release.\n*   **Compost:** Regular application solves most long-term deficiencies.',
      am: '**ኦርጋኒክ ማሻሻያዎች:**\n\n*   **ማዳበሪያ:** በደንብ የበሰበሰ የላም/ዶሮ ማዳበሪያ በናይትሮጅን የበለፀገ ነው።\n*   **የአጥንት ዱቄት:** የተፈጨ አጥንት ፎስፈረስ ይሰጣል።\n*   **የሙዝ ልጣጭ:** ለፖታስየም መለቀቅ የተከተፈ ልጣጭ ይቀብሩ።\n*   **ኮምፖስት:** መደበኛ አጠቃቀም አብዛኛዎቹን የረጅም ጊዜ ጉድለቶች ይፈታል።',
      om: '**Fooyyessa Uumamaa:**\n\n*   **Dikee/Fasii:** Dikeen loonii/lukkuu sirriitti tortore Naayitiroojiiniin badhaadhaa dha.\n*   **Dakuu Lafee:** Lafeen tumame Foosfarasii kenna.\n*   **Qola Muuzii:** Pootaasiyeemii argachuuf qola muuzii murtanii awwaaluu.\n\n*   **Kompostii:** Yeroo hunda fayyadamuun rakkoolee yeroo dheeraa ni fura.',
    },
    prevention: {
      en: '**Soil Management:**\n1.  **Test:** Soil testing every 2-3 years to know pH and nutrient levels.\n2.  **Legumes:** Intercrop with beans to naturally fix Nitrogen.\n3.  **Organic Matter:** Always return crop residues to the soil (mulching).',
      am: '**የአፈር አስተዳደር:**\n1.  **ምርመራ:** የpH እና የንጥረ ነገር ደረጃዎችን ለማወቅ በየ2-3 ዓመቱ አፈርን ይመርምሩ።\n2.  **ጥራጥሬዎች:** ናይትሮጅንን በተፈጥሮ ለማስተካከል ከባቄላ ጋር ይደባለቁ።\n3.  **ኦርጋኒክ ቁስ:** የሰብል ቅሪቶችን ሁልጊዜ ወደ አፈር ይመልሱ (ሙልች)።',
      om: '**Bulchiinsa Biyyee:**\n1.  **Qorannoo:** Sadarkaa pH fi soorataa beekuuf waggaa 2-3tti biyyee qoradhu.\n2.  **Midhaan Sanyii:** Naayitiroojiinii uumamaan bakka buusuuf boloqqee wajjin makaa.\n3.  **Waan Uumamaa:** Yeroo hunda hambaa midhaanii biyyee keessa deebisaa (mulching).',
    },
  },
  
  // ==================== BACTERIAL SPOT ====================
  {
    id: 'bacterial_spot_general',
    disease: 'bacterial_spot',
    condition: 'general',
    title: {
      en: 'Bacterial Spot',
      am: 'የባክቴሪያ ነጠብጣብ (Bacterial Spot)',
      om: 'Tuqaa Baakteeriyaa (Bacterial Spot)',
    },
    description: {
      en: '**Diagnosis:** Xanthomonas vesicatoria\n\n**Symptoms:**\nSmall, water-soaked spots appearing on older leaves. Spots turn black/brown and may drop out ("shot-hole" effect).\n\n**Cause:**\nSeed-borne or survives in debris. Spreads by rain splash and handling wet plants.\n\n**Effect:**\nDefoliation exposes fruits to sunscald. Severe cases attack the fruit itself, causing scabs.',
      am: '**ምርመራ:** Xanthomonas vesicatoria\n\n**ምልክቶች:**\nበዕድሜ የገፉ ቅጠሎች ላይ የሚታዩ ትናንሽ፣ ውሃ የገባባቸው ነጠብጣቦች። ነጠብጣቦች ወደ ጥቁር/ቡናማ ይለወጣሉ እና ሊረግፉ ይችላሉ ("የጥይት ቀዳዳ" ውጤት)።\n\n**መንስኤ:**\nበዘር የሚተላለፍ ወይም በቅሪቶች ውስጥ ይኖራል። በዝናብ መፍሰስ እና እርጥብ ተክሎችን በመያዝ ይሰራጫል።\n\n**ውጤት:**\nቅጠል መውደቅ ፍራፍሬዎችን ለፀሐይ ቃጠሎ ያጋልጣል። ከባድ ሁኔታዎች ፍሬውን እራሱ ያጠቃሉ፣ ይህም ቅርፊት ያስከትላል።',
      om: '**Qorannoo:** Xanthomonas vesicatoria\n\n**Mallattoolee:**\nTuqaa xixiqqoo bishaan jiidhe kan baalota durii irratti mul\'atu. Tuqaan gurraacha/booraa ta\'ee harca\'uu danda\'a (akeeka "qaawwa rasaasaa").\n\n**Ka\'umsa:**\nSanyii irraa dhufa ykn hambaa keessa jiraata. Dhangala\'uu bishaanii fi biqiltuu jiidhaa tuquun babal\'ata.\n\n**Dhiibbaa:**\nBaalli harca\'uun ija gubaa aduuf saaxila. Haala cimaan ijas ni miidha, cittoo fida.',
    },
    treatment: {
      en: '**Chemical Control:**\n\n1.  **Copper:** Fixed Copper bactericides are the standard treatment.\n2.  **Mixture:** Combine Copper with **Mancozeb** to improve effectiveness.\n3.  **Warning:** Bacteria can develop resistance; limit copper use if possible.',
      am: '**የኬሚካል ቁጥጥር:**\n\n1.  **መዳብ:** የመዳብ ባክቴሪያ መድኃኒቶች መደበኛ ሕክምና ናቸው።\n2.  **ድብልቅ:** ውጤታማነትን ለማሻሻል መዳብን ከ **Mancozeb** ጋር ያዋህዱ።\n3.  **ማስጠንቀቂያ:** ባክቴሪያዎች የመቋቋም ችሎታ ሊያዳብሩ ይችላሉ፤ ከተቻለ የመዳብ አጠቃቀምን ይገድቡ።',
      om: '**To\'annoo Keemikaalaa:**\n\n1.  **Koopparii:** Farra baakteeriyaa Koopparii qoricha idilee dha.\n2.  **Makaa:** Bu\'a qabeessummaa dabaluuf Koopparii **Mancozeb** wajjin makaa.\n3.  **Akeekkachiisa:** Baakteeriyaan dandamachuu danda\'a; yoo danda\'ame koopparii qusannoon fayyadamaa.',
    },
    localRemedy: {
      en: '**Antibacterial Sprays:**\n\n*   **Garlic Extract:**\n    *   Garlic has natural antibiotic properties against Xanthomonas.\n    *   Spray concentrated garlic water weekly.\n\n*   **Aloe Vera:**\n    *   Aloe coating prevents bacteria from entering leaf pores (stomata).',
      am: '**ፀረ-ባክቴሪያ ስፕሬይ:**\n\n*   **የነጭ ሽንኩርት ጭማቂ:**\n    *   ነጭ ሽንኩርት በXanthomonas ላይ ተፈጥሯዊ ፀረ-ባክቴሪያ ባህሪዎች አሉት።\n    *   ያልተቀላቀለ የነጭ ሽንኩርት ውሃ በየሳምንቱ ይረጩ።\n\n*   **አሎ ቬራ:**\n    *   የአሎ ሽፋን ባክቴሪያዎች ወደ ቅጠል ቀዳዳዎች (stomata) እንዳይገቡ ይከላከላል።',
      om: '**Ispiree Farra Baakteeriyaa:**\n\n*   **Cuunfaa Qullubbii Adii:**\n    *   Qullubbiin adii amala farra baakteeriyaa Xanthomonas of keessaa qaba.\n    *   Bishaan qullubbii adii furdaa torbaniin biifaa.\n\n*   **Alowee Veeraa:**\n    *   Haguuggiin Alowee baakteeriyaan qaawwa baalaa (stomata) akka hin seenne ittisa.',
    },
    prevention: {
      en: '**Cultural Controls:**\n1.  **Seeds:** Never save seeds from infected plants.\n2.  **Sanitation:** Plow remaining crops deeply into soil immediately after harvest.\n3.  **Rotation:** 2 years away from peppers and tomatoes.',
      am: '**ባህላዊ ቁጥጥሮች:**\n1.  **ዘሮች:** ከተበከሉ ተክሎች ዘሮችን በጭራሽ አያስቀምጡ።\n2.  **ንፅህና:** ከመከር በኋላ የቀሩትን ሰብሎች ወዲያውኑ ወደ አፈር በጥልቀት ያርሱ።\n3.  **ሰብል መዞር:** ከበርበሬ እና ቲማቲም ለ2 ዓመታት ይራቁ።',
      om: '**To\'annoo Aadaa:**\n1.  **Sanyii:** Biqiltuu faalame irraa sanyii gonkumaa hin kuusinaa.\n2.  **Qulqullina:** Sassaabbii booda midhaan hafe battalumatti gadi fageessaa qotaa.\n3.  **Jijjiirraa:** Waggaa 2f barbaree fi timatima irraa fagaadhaa.',
    },
  },
  
  // ==================== PEST DAMAGE ====================
  {
    id: 'pest_damage_general',
    disease: 'pest_damage',
    condition: 'general',
    title: {
      en: 'Pest Damage Detect',
      am: 'የተባይ ጉዳት ተገኝቷል',
      om: 'Miidhaan Ilbiisotaa Argame',
    },
    description: {
      en: '**Diagnosis:** Insect Attack (Stem Borers / Fall Armyworm)\n\n**Symptoms:**\nVisible holes in leaves, "window panes" (transparent patches), or sawdust-like frass (poop) in the funnel.\n\n**Cause:**\nInvasion by moth larvae (caterpillars) that eat plant tissue.\n\n**Effect:**\nDestroyed growing points cause "dead heart". Severe infestation wipes out yield entirely.',
      am: '**ምርመራ:** የነፍሳት ጥቃት (Stem Borers / Fall Armyworm)\n\n**ምልክቶች:**\nበቅጠሎች ላይ የሚታዩ ቀዳዳዎች፣ "የመስኮት መስተዋቶች" (ግልጽ ቦታዎች)፣ ወይም በፋኒል ውስጥ የመጋዝ አቧራ መሰል ፍርስራሽ (ሰገራ)።\n\n**መንስኤ:**\nየተክል ቲሹን በሚበሉ የእሳት እራት እጮች (caterpillars) ወረራ።\n\n**ውጤት:**\nየተበላሹ የእድገት ነጥቦች "የሞተ ልብ" ያስከትላሉ። ከባድ ወረርሽኝ ምርትን ሙሉ በሙሉ ያጠፋል።',
      om: '**Qorannoo:** Haleellaa Ilbiisotaa (Stem Borers / Fall Armyworm)\n\n**Mallattoolee:**\nQaawwa mul\'atu baala irra, "daawwitii foddaa" (bakka ifa dabarsu), ykn udaan akka haraa mukaa jirma keessatti.\n\n**Ka\'umsa:**\nRaammoo (caterpillars) tiishuu biqiltuu nyaatuun weeraramuu.\n\n**Dhiibbaa:**\nBakki guddinaa miidhamuun "onneen du\'uu" fida. Weerarri cimaan oomisha guutummaatti balleessa.',
    },
    treatment: {
      en: '**Integrated Pest Management (IPM):**\n\n1.  **Hand Picking:** Kill visible caterpillars daily.\n2.  **Pesticide:** Apply **Emamectin Benzoate** or **Lambda-cyhalothrin** into the funnel (whorl).\n3.  **Sand/Ash:** Apply abrasive sand or ash into the funnel to kill larvae mechanically.',
      am: '**የተቀናጀ የተባይ አስተዳደር (IPM):**\n\n1.  **በእጅ መልቀም:** የሚታዩ አባጨጓሬዎችን በየቀኑ ይገድሉ።\n2.  **ፀረ-ተባይ:** **Emamectin Benzoate** ወይም **Lambda-cyhalothrin** ወደ ፋኒል (whorl) ውስጥ ይጨምሩ።\n3.  **አሸዋ/አመድ:** እጮችን በሜካኒካዊ መንገድ ለመግደል አሸዋ ወይም አመድ ወደ ፋኒል ይጨምሩ።',
      om: '**To\'annoo Ilbiisotaa Walin Makaa (IPM):**\n\n1.  **Harkaan Guuraa:** Raammoo mul\'atu guyyaa guyyaan ajjeesaa.\n2.  **Farra Ilbiisotaa:** **Emamectin Benzoate** ykn **Lambda-cyhalothrin** jirma/baala gidduu naqaa.\n3.  **Cirracha/Daaraa:** Raammoo ajjeesuuf cirracha ykn daaraa jirma keessa naqaa.',
    },
    localRemedy: {
      en: '**Push-Pull Technology:**\n\n*   **Push:** Plant **Desmodium** between rows (repels moths).\n*   **Pull:** Plant **Napier Grass** around the border (attracts moths away from crop).\n\n**Botanicals:**\n*   **Neem Oil:** Disrupts insect feeding and growth.',
      am: '**ግፋ-ሳብ ቴክኖሎጂ:**\n\n*   **ግፋ:** በተራዎች መካከል **Desmodium** ይትከሉ (እሳት እራቶችን ያባርራል)።\n*   **ሳብ:** በድንበር ዙሪያ **Napier Grass** ይትከሉ (እሳት እራቶችን ከሰብል ያርቃል)።\n\n**ዕፅዋት:**\n*   **የኒም ዘይት:** የነፍሳት መመገብ እና እድገትን ያስተጓጉላል።',
      om: '**Teeknooloojii Dhiibuu-Harkisuu:**\n\n*   **Dhiibuu:** **Desmodium** sarara gidduu dhaabaa (bilibila ofirraa ari\'a).\n*   **Harkisuu:** **Saudan Grass (Napier)** daangaa irratti dhaabaa (bilibila gara ofiitti harkisa).\n\n**Qoricha Biqiltuu:**\n*   **Zayita Niimii:** Nyaataa fi guddina ilbiisotaa jeeqa.',
    },
    prevention: {
      en: '**Strategy:**\n1.  **Early Planting:** Avoid peak pest population times.\n2.  **Monitoring:** Use pheromone traps to detect moth arrival.\n3.  **Intercropping:** Plant with beans/pumpkins to confuse pests.',
      am: '**ስልት:**\n1.  **ቀድሞ መትከል:** የተባይ ብዛት ከፍተኛ ጊዜዎችን ያስወግዱ።\n2.  **ክትትል:** የእሳት እራት መምጣትን ለማወቅ የፌሮሞን ወጥመዶችን ይጠቀሙ።\n3.  **ድብልቅ ሰብል:** ተባዮችን ለማደናገር ከባቄላ/ዱባ ጋር ይትከሉ።',
      om: '**Toftaa:**\n1.  **Dursanii Dhaabuu:** Yeroo baay\'ina ilbiisotaa jalaa miliqaa.\n2.  **Hordoffii:** Dhufaatii bilibilaa beekuuf kiyyoowwan fayyadamaa.\n3.  **Makaa Dhaabuu:** Ilbiisota joonjessuuf boloqqee/buqqee wajjin dhaabaa.',
    },
  },

  // ==================== UNKNOWN ====================
  {
    id: 'unknown_general',
    disease: 'unknown',
    condition: 'general',
    title: {
      en: 'Condition Unknown',
      am: 'ሁኔታው አልታወቀም',
      om: 'Haalli Hin Beekamne',
    },
    description: {
      en: '**Status:** Diagnosis Inconclusive\n\n**Analysis:**\nThe AI could not confidently identify a specific disease pattern. This might be due to:\n1.  Image quality (blur/lighting).\n2.  Early stage symptoms that are not distinct.\n3.  A rare condition not in the database.\n\n**Recommendation:**\nPlease take a closer, clearer photo and try again.',
      am: '**ሁኔታ:** ምርመራው አልተረጋገጠም\n\n**ትንታኔ:**\nAI የተወሰነ የበሽታ ንድፍን በልበ ሙሉነት መለየት አልቻለም። ይህ በሚከተሉት ምክንያቶች ሊሆን ይችላል:\n1.  የምስል ጥራት (ብዥታ/ብርሃን)።\n2.  ግልጽ ያልሆኑ የቅድመ ደረጃ ምልክቶች።\n3.  በመረጃ ቋቱ ውስጥ የሌለ ያልተለመደ ሁኔታ።\n\n**ምክር:**\nእባክዎን የቀረበ፣ ግልጽ ፎቶ ያንሱ እና እንደገና ይሞክሩ።',
      om: '**Haala:** Qorannoon Hin Mirkanoofne\n\n**Xiinxala:**\nAI\'n dhukkuba murtaa\'aa adda baasuu hin dandeenye. Kun ta\'uu kan danda\'uuf:\n1.  Qulqullina suuraa (shirigiggaa\'uu/ibsaa).\n2.  Mallattoo jalqabaa kan adda hin baane.\n3.  Haala darbee kan kuusaa keessa hin jirre.\n\n**Gorsa:**\nMaaloo dhiyeessaa, suuraa qulqulluu kaasaa ammallee yaalaa.',
    },
    treatment: {
      en: '**General Care:**\n1.  Isolate the affected plant to be safe.\n2.  Check for insects under leaves.\n3.  Consult a local agricultural extension worker if symptoms persist.',
      am: '**አጠቃላይ እንክብካቤ:**\n1.  ለደህንነት ሲባል የተጎዳውን ተክል ይለዩ።\n2.  በቅጠሎች ስር ነፍሳትን ይፈልጉ።\n3.  ምልክቶቹ ከቀጠሉ የአካባቢውን የግብርና ኤክስቴንሽን ሰራተኛ ያማክሩ።',
      om: '**Eegumsa Waliigalaa:**\n1.  Nageenyaaf biqiltuu miidhame kopha baasaa.\n2.  Jala baalaatti ilbiisota jiraachuu ilaalaa.\n3.  Mallattoon yoo itti fufe ogeessa qonnaa naannoo mariisisaa.',
    },
    localRemedy: {
      en: '**Observation:**\nMonitor the plant for 24-48 hours. If it worsens, use a general organic fungicide like **Neem Oil** or **Ash Water** as a precaution.',
      am: '**ምልከታ:**\nተክሉን ለ24-48 ሰዓታት ይከታተሉ። ከተባባሰ፣ እንደ ጥንቃቄ **የኒም ዘይት** ወይም **የአመድ ውሃ** የመሳሰሉ አጠቃላይ ኦርጋኒክ ፀረ-ፈንገስ ይጠቀሙ።',
      om: '**Hordoffii:**\nBiqiltuu sa\'aatii 24-48f hordofaa. Yoo itti cime, eeggannoodhaaf farra fangasii uumamaa waliigalaa kan akka **Zayita Niimii** ykn **Bishaan Daaraa** fayyadamaa.',
    },
    prevention: {
      en: '**Best Practice:**\nMaintain good field hygiene and proper watering to minimize risks while diagnosing.',
      am: '**ምርጥ ልምድ:**\nበሚመረመሩበት ጊዜ አደጋዎችን ለመቀነስ ጥሩ የመስክ ንፅህናን እና ትክክለኛ ውሃ ማጠጣትን ይጠብቁ።',
      om: '**Shaakala Gaarii:**\nOsoo qoratamu miidhaa hir\'isuuf qulqullina dirree gaarii fi obaasuu sirrii eegaa.',
    },
  },
];

export function getRecommendation(
  disease: string,
  conditions: { rainfall?: string; temperature?: string; stage?: string },
  language: Language
): { title: string; description: string; treatment: string; localRemedy: string; prevention: string } {
  // Find matching recommendation
  let recommendation = recommendations.find((r) => r.disease === disease);
  
  if (!recommendation) {
    recommendation = recommendations.find((r) => r.disease === 'unknown');
  }

  if (!recommendation) {
    return {
      title: language === 'en' ? 'Unknown Condition' : language === 'am' ? 'ያልታወቀ ሁኔታ' : 'Haala Hin Beekamne',
      description: '',
      treatment: '',
      localRemedy: '',
      prevention: '',
    };
  }

  return {
    title: recommendation.title[language],
    description: recommendation.description[language],
    treatment: recommendation.treatment[language],
    localRemedy: recommendation.localRemedy[language],
    prevention: recommendation.prevention[language],
  };
}

export function getSeverity(confidence: number, disease: string): 'low' | 'medium' | 'high' | 'critical' {
  if (disease === 'healthy') return 'low';
  
  // Critical diseases
  if (['late_blight', 'mosaic_virus', 'bacterial_wilt'].includes(disease)) {
    if (confidence > 0.7) return 'critical';
    if (confidence > 0.5) return 'high';
    return 'medium';
  }
  
  // Moderate diseases
  if (confidence > 0.8) return 'high';
  if (confidence > 0.6) return 'medium';
  return 'low';
}
