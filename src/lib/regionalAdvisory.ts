// Static Regional Knowledge Base for Ethiopian Farming Advisory
// This data is based on historical patterns - NOT real-time data

import { Language } from './i18n/translations';

export interface RegionalRisk {
  diseases: string[];
  climateRisks: string[];
  soilType: string;
  commonPests: string[];
  seasonalWarnings: {
    dry: string;
    rainy: string;
    small_rains: string;
  };
}

export interface RegionalAdvisory {
  [region: string]: RegionalRisk;
}

// Static regional data - hardcoded and editable
export const regionalData: RegionalAdvisory = {
  oromia: {
    diseases: ['rust', 'leaf_blight', 'powdery_mildew', 'bacterial_wilt'],
    climateRisks: ['drought', 'flood_lowlands', 'hailstorms'],
    soilType: 'Clay-loam and red soils dominant',
    commonPests: ['stem_borer', 'armyworm', 'aphids'],
    seasonalWarnings: {
      dry: 'High drought risk. Irrigate if possible. Watch for spider mites.',
      rainy: 'High rust and fungal disease risk. Apply preventive fungicides.',
      small_rains: 'Moderate disease pressure. Good planting window.',
    },
  },
  amhara: {
    diseases: ['rust', 'septoria', 'powdery_mildew', 'leaf_spot'],
    climateRisks: ['frost_highlands', 'drought', 'erosion'],
    soilType: 'Vertisols (black cotton soil) in lowlands, brown soils in highlands',
    commonPests: ['weevils', 'aphids', 'cutworms'],
    seasonalWarnings: {
      dry: 'Frost risk in highlands. Protect seedlings. Drought stress in lowlands.',
      rainy: 'Waterlogging risk in vertisols. Septoria and rust common.',
      small_rains: 'Good for teff planting. Watch for early blight.',
    },
  },
  snnpr: {
    diseases: ['anthracnose', 'bacterial_wilt', 'leaf_blight', 'mosaic_virus'],
    climateRisks: ['excess_rainfall', 'landslides', 'flooding'],
    soilType: 'Volcanic soils, highly fertile but acidic',
    commonPests: ['coffee_berry_borer', 'banana_weevil', 'mealybugs'],
    seasonalWarnings: {
      dry: 'Irrigation needed for enset. Coffee berry disease risk.',
      rainy: 'High fungal pressure. Root rot common in poorly drained areas.',
      small_rains: 'Ideal for coffee flowering. Watch anthracnose on beans.',
    },
  },
  tigray: {
    diseases: ['rust', 'smut', 'powdery_mildew', 'downy_mildew'],
    climateRisks: ['severe_drought', 'erratic_rainfall', 'heat_stress'],
    soilType: 'Shallow soils, limestone-derived, low organic matter',
    commonPests: ['locusts', 'grasshoppers', 'stem_borer'],
    seasonalWarnings: {
      dry: 'Critical water stress. Mulching essential. Heat damage risk.',
      rainy: 'Short window for planting. Make most of available moisture.',
      small_rains: 'Unreliable. Plan for drought contingency.',
    },
  },
  sidama: {
    diseases: ['coffee_wilt', 'bacterial_wilt', 'anthracnose', 'leaf_rust'],
    climateRisks: ['excess_moisture', 'temperature_fluctuation'],
    soilType: 'Rich volcanic loam, well-drained',
    commonPests: ['coffee_berry_borer', 'antestia_bug', 'root_mealybug'],
    seasonalWarnings: {
      dry: 'Coffee irrigation needed. Spider mite increase.',
      rainy: 'Coffee berry disease peak. Improve drainage.',
      small_rains: 'Good for vegetable planting. Monitor aphids.',
    },
  },
  somali: {
    diseases: ['powdery_mildew', 'bacterial_wilt', 'fusarium'],
    climateRisks: ['extreme_drought', 'flash_floods', 'heat_waves'],
    soilType: 'Sandy soils, low water retention',
    commonPests: ['locusts', 'grasshoppers', 'termites'],
    seasonalWarnings: {
      dry: 'Extreme water stress. Only drought-tolerant varieties survive.',
      rainy: 'Flash flood risk. Plant on elevated areas.',
      small_rains: 'Best planting opportunity. Act quickly.',
    },
  },
  afar: {
    diseases: ['fusarium', 'bacterial_wilt', 'heat_stress_disorders'],
    climateRisks: ['extreme_heat', 'drought', 'sandstorms'],
    soilType: 'Saline soils, alluvial in river areas',
    commonPests: ['locusts', 'termites'],
    seasonalWarnings: {
      dry: 'Extreme conditions. Focus on oasis/irrigated agriculture only.',
      rainy: 'Brief opportunity for cropping. Use fast-maturing varieties.',
      small_rains: 'Unreliable. Not recommended for rainfed farming.',
    },
  },
  gambela: {
    diseases: ['bacterial_wilt', 'anthracnose', 'rice_blast', 'leaf_blight'],
    climateRisks: ['flooding', 'excess_humidity', 'waterlogging'],
    soilType: 'Alluvial soils, high fertility but flood-prone',
    commonPests: ['stem_borer', 'rice_gall_midge', 'armyworm'],
    seasonalWarnings: {
      dry: 'Best cropping season. Lower disease pressure.',
      rainy: 'Severe flooding risk. Move crops to higher ground.',
      small_rains: 'Moderate flooding. Prepare drainage systems.',
    },
  },
  benishangul: {
    diseases: ['rust', 'leaf_blight', 'anthracnose', 'downy_mildew'],
    climateRisks: ['high_humidity', 'flooding', 'erosion'],
    soilType: 'Red laterite soils, moderately fertile',
    commonPests: ['stem_borer', 'weevils', 'termites'],
    seasonalWarnings: {
      dry: 'Good for harvesting. Prepare storage against pests.',
      rainy: 'High fungal disease pressure. Crop rotation essential.',
      small_rains: 'Moderate conditions. Good planting window.',
    },
  },
  harari: {
    diseases: ['powdery_mildew', 'leaf_spot', 'bacterial_wilt', 'fusarium'],
    climateRisks: ['water_scarcity', 'urban_pollution'],
    soilType: 'Urban/peri-urban mixed soils',
    commonPests: ['aphids', 'whiteflies', 'thrips'],
    seasonalWarnings: {
      dry: 'Irrigation essential. Container gardening recommended.',
      rainy: 'Good for vegetables. Watch for fungal diseases.',
      small_rains: 'Short growing window. Choose fast crops.',
    },
  },
  addis: {
    diseases: ['powdery_mildew', 'leaf_spot', 'rust', 'bacterial_diseases'],
    climateRisks: ['frost', 'pollution', 'water_quality'],
    soilType: 'Urban soils, variable quality',
    commonPests: ['aphids', 'whiteflies', 'snails'],
    seasonalWarnings: {
      dry: 'Frost risk at night. Protect sensitive crops.',
      rainy: 'Waterlogging in poorly drained areas. Good for leafy greens.',
      small_rains: 'Ideal for urban gardening. Plant cool-season crops.',
    },
  },
  dire: {
    diseases: ['powdery_mildew', 'fusarium', 'bacterial_wilt', 'leaf_curl'],
    climateRisks: ['heat_stress', 'water_scarcity', 'dust'],
    soilType: 'Sandy loam, requires organic matter',
    commonPests: ['whiteflies', 'spider_mites', 'fruit_flies'],
    seasonalWarnings: {
      dry: 'Severe heat stress. Shade cloth recommended. Evening irrigation.',
      rainy: 'Short season. Plant immediately when rains start.',
      small_rains: 'Unreliable. Supplement with irrigation.',
    },
  },
};

// Translations for advisory content
export const advisoryTranslations = {
  'advisory.title': {
    en: 'Regional Farming Advisory',
    am: 'የክልል የግብርና ምክር',
    om: 'Gorsa Qonnaa Naannoo',
  },
  'advisory.subtitle': {
    en: 'Based on historical patterns for your region',
    am: 'በክልልዎ ታሪካዊ ንድፎች ላይ የተመሰረተ',
    om: 'Akkaataa seenaa naannoo keessanii irratti hundaa\'e',
  },
  'advisory.disclaimer': {
    en: 'This advisory is based on historical regional patterns, not real-time data. Conditions may vary.',
    am: 'ይህ ምክር በታሪካዊ የክልል ንድፎች ላይ የተመሰረተ ነው፣ በቀጥታ ዳታ አይደለም። ሁኔታዎች ሊለያዩ ይችላሉ።',
    om: 'Gorsi kun akkaataa seenaa naannoo irratti hundaa\'e malee odeeffannoo yeroo dhugaa miti. Haalli garaagarummaa qabaachuu danda\'a.',
  },
  'advisory.diseaseRisks': {
    en: 'Common Disease Risks',
    am: 'የተለመዱ የበሽታ ስጋቶች',
    om: 'Balaa Dhukkubaa Beekamaa',
  },
  'advisory.climateRisks': {
    en: 'Climate Risks',
    am: 'የአየር ንብረት ስጋቶች',
    om: 'Balaa Qilleensaa',
  },
  'advisory.soilInfo': {
    en: 'Typical Soil Type',
    am: 'የተለመደ የአፈር ዓይነት',
    om: 'Gosa Biyyoo Beekamaa',
  },
  'advisory.pestRisks': {
    en: 'Common Pests',
    am: 'የተለመዱ ተባዮች',
    om: 'Ilbiisota Beekamaa',
  },
  'advisory.seasonalWarning': {
    en: 'Seasonal Advisory',
    am: 'የወቅታዊ ምክር',
    om: 'Gorsa Yeroo',
  },
  'advisory.currentConditions': {
    en: 'Current Conditions Advisory',
    am: 'የአሁኑ ሁኔታ ምክር',
    om: 'Gorsa Haala Ammaa',
  },
  'advisory.riskLevel': {
    en: 'Risk Level',
    am: 'የአደጋ ደረጃ',
    om: 'Sadarkaa Balaa',
  },
  'advisory.high': {
    en: 'High',
    am: 'ከፍተኛ',
    om: 'Olaanaa',
  },
  'advisory.medium': {
    en: 'Medium',
    am: 'መካከለኛ',
    om: 'Giddugaleessa',
  },
  'advisory.low': {
    en: 'Low',
    am: 'ዝቅተኛ',
    om: 'Gadi aanaa',
  },
  'advisory.preventiveActions': {
    en: 'Recommended Preventive Actions',
    am: 'የሚመከሩ የመከላከያ እርምጃዎች',
    om: 'Tarkaanfiiwwan Ittisaa Gorfaman',
  },
  'advisory.noProfile': {
    en: 'Please complete your farmer profile to see personalized advisory.',
    am: 'ለግል ምክር ለማየት እባክዎ የአርሶ አደር መገለጫዎን ያጠናቅቁ።',
    om: 'Gorsa dhuunfaa ilaaluuf maaloo eenyummaa qonnaan bulaa keessan guutaa.',
  },

  // Climate risks translations
  'risk.drought': { en: 'Drought', am: 'ድርቅ', om: 'Gogiinsa' },
  'risk.flood_lowlands': { en: 'Flooding in lowlands', am: 'በዝቅተኛ ቦታዎች ጎርፍ', om: 'Lolaa naannoo gadi aanaa' },
  'risk.hailstorms': { en: 'Hailstorms', am: 'የበረዶ ዝናብ', om: 'Rooba Cabbii' },
  'risk.frost_highlands': { en: 'Frost in highlands', am: 'በከፍተኛ ቦታዎች ውርጭ', om: 'Qorra naannoo olka\'aa' },
  'risk.erosion': { en: 'Soil erosion', am: 'የአፈር መሸርሸር', om: 'Manca\'uu biyyoo' },
  'risk.excess_rainfall': { en: 'Excess rainfall', am: 'ከመጠን ያለፈ ዝናብ', om: 'Rooba humnaa ol' },
  'risk.landslides': { en: 'Landslides', am: 'የመሬት መንሸራተት', om: 'Dhangala\'uu lafaa' },
  'risk.flooding': { en: 'Flooding', am: 'ጎርፍ', om: 'Lolaa' },
  'risk.severe_drought': { en: 'Severe drought', am: 'ከባድ ድርቅ', om: 'Gogiinsa cimaa' },
  'risk.erratic_rainfall': { en: 'Erratic rainfall', am: 'ተለዋዋጭ ዝናብ', om: 'Rooba jijjiiramaa' },
  'risk.heat_stress': { en: 'Heat stress', am: 'የሙቀት ጫና', om: 'Dhiibbaa ho\'aa' },
  'risk.extreme_drought': { en: 'Extreme drought', am: 'እጅግ ከባድ ድርቅ', om: 'Gogiinsa hamaa' },
  'risk.flash_floods': { en: 'Flash floods', am: 'ድንገተኛ ጎርፍ', om: 'Lolaa tasaa' },
  'risk.heat_waves': { en: 'Heat waves', am: 'የሙቀት ሞገድ', om: "Dambalii ho'aa" },
  'risk.extreme_heat': { en: 'Extreme heat', am: 'እጅግ ከባድ ሙቀት', om: "Ho'a hamaa" },
  'risk.sandstorms': { en: 'Sandstorms', am: 'የአሸዋ አውሎ ነፋስ', om: 'Bubbee cirrachaa' },
  'risk.excess_humidity': { en: 'Excess humidity', am: 'ከመጠን ያለፈ እርጥበት', om: 'Jiidhina humnaa ol' },
  'risk.waterlogging': { en: 'Waterlogging', am: 'የውሃ መጥለቅለቅ', om: 'Bishaan kuufamuu' },
  'risk.high_humidity': { en: 'High humidity', am: 'ከፍተኛ እርጥበት', om: 'Jiidhina olaanaa' },
  'risk.water_scarcity': { en: 'Water scarcity', am: 'የውሃ እጥረት', om: 'Hanqina bishaan' },
  'risk.urban_pollution': { en: 'Urban pollution', am: 'የከተማ ብክለት', om: 'Faalama magaalaa' },
  'risk.frost': { en: 'Frost', am: 'ውርጭ', om: 'Qorra' },
  'risk.pollution': { en: 'Pollution', am: 'ብክለት', om: 'Faalama' },
  'risk.water_quality': { en: 'Water quality issues', am: 'የውሃ ጥራት ችግሮች', om: 'Rakkoo qulqullina bishaanii' },
  'risk.dust': { en: 'Dust', am: 'አቧራ', om: 'Awwaara' },
  'risk.temperature_fluctuation': { en: 'Temperature fluctuation', am: 'የሙቀት መለዋወጥ', om: "Jijjiirama ho'a" },

  // Pests translations
  'pest.stem_borer': { en: 'Stem Borer', am: 'ግንድ ቆርቁር', om: 'Ilbiisa Jirma Uree' },
  'pest.armyworm': { en: 'Armyworm', am: 'አርሚወርም', om: 'Raammoo Loltuu' },
  'pest.aphids': { en: 'Aphids', am: 'አፊዶች', om: 'Afidii' },
  'pest.weevils': { en: 'Weevils', am: 'ዊቪልስ', om: 'Wiiviliiwwan' },
  'pest.cutworms': { en: 'Cutworms', am: 'ቆራጭ ትሎች', om: 'Raammoo Kutaa' },
  'pest.coffee_berry_borer': { en: 'Coffee Berry Borer', am: 'የቡና ፍሬ ቆርቁር', om: 'Ilbiisa Firii Bunaa' },
  'pest.banana_weevil': { en: 'Banana Weevil', am: 'የሙዝ ዊቪል', om: 'Wiivila Muuzii' },
  'pest.mealybugs': { en: 'Mealybugs', am: 'ሚልባግስ', om: 'Miilbaagii' },
  'pest.locusts': { en: 'Locusts', am: 'አንበጣ', om: 'Awwannisa' },
  'pest.grasshoppers': { en: 'Grasshoppers', am: 'ፌንጣ', om: 'Korophiyaa' },
  'pest.antestia_bug': { en: 'Antestia Bug', am: 'አንቴስቲያ ተባይ', om: 'Ilbiisa Antestiyaa' },
  'pest.root_mealybug': { en: 'Root Mealybug', am: 'የስር ሚልባግ', om: 'Miilbaagii Hidda' },
  'pest.termites': { en: 'Termites', am: 'ጉንዳን', om: 'Gogoggoo' },
  'pest.rice_gall_midge': { en: 'Rice Gall Midge', am: 'የሩዝ ጋል ሚጅ', om: 'Ilbiisa Ruuzii' },
  'pest.whiteflies': { en: 'Whiteflies', am: 'ነጭ ዝንቦች', om: 'Bineensa Adii' },
  'pest.thrips': { en: 'Thrips', am: 'ትሪፕስ', om: 'Tiriippii' },
  'pest.snails': { en: 'Snails', am: 'ቅንጫቢዎች', om: 'Sibiilaa' },
  'pest.spider_mites': { en: 'Spider Mites', am: 'የሸረሪት ማይቶች', om: 'Maayitii Saaree' },
  'pest.fruit_flies': { en: 'Fruit Flies', am: 'የፍራፍሬ ዝንቦች', om: 'Bineensa Fuduraa' },
} as const;

// Helper function to calculate risk level based on conditions
export function calculateRiskLevel(
  region: string,
  season: string,
  rainfall: string,
  temperature: string
): 'high' | 'medium' | 'low' {
  const data = regionalData[region];
  if (!data) return 'medium';

  let riskScore = 0;

  // Season-based risk
  if (season === 'rainy' && data.climateRisks.includes('flooding')) riskScore += 2;
  if (season === 'dry' && data.climateRisks.includes('drought')) riskScore += 2;
  if (season === 'dry' && data.climateRisks.includes('severe_drought')) riskScore += 3;

  // Rainfall-based risk
  if (rainfall === 'heavy' && data.climateRisks.includes('flooding')) riskScore += 2;
  if (rainfall === 'low' && data.climateRisks.includes('drought')) riskScore += 2;

  // Temperature-based risk
  if (temperature === 'hot' && data.climateRisks.includes('heat_stress')) riskScore += 2;
  if (temperature === 'cool' && data.climateRisks.includes('frost_highlands')) riskScore += 1;

  if (riskScore >= 4) return 'high';
  if (riskScore >= 2) return 'medium';
  return 'low';
}

// Generate condition-specific advisory
export function generateConditionAdvisory(
  region: string,
  season: string,
  rainfall: string,
  temperature: string,
  language: Language
): string {
  const advisories: { [key: string]: { en: string; am: string; om: string } } = {
    high_fungal: {
      en: 'Based on your area and current conditions, fungal disease risk is HIGH. Apply preventive fungicides and ensure good drainage.',
      am: 'በአካባቢዎ እና በአሁኑ ሁኔታ ላይ በመመስረት የፈንገስ በሽታ ስጋት ከፍተኛ ነው። የመከላከያ ፈንጊሳይድ ይጠቀሙ እና ጥሩ ፍሳሽ ማስወገድ ያረጋግጡ።',
      om: 'Naannoo fi haala ammaa keessan irratti hundaa\'uun, balaan dhukkuba fangasii OLKA\'AA dha. Qoricha fangasii ittisaa fayyadamaa fi dhangala\'aa gaarii mirkaneeffadhaa.',
    },
    drought_stress: {
      en: 'Drought conditions detected. Prioritize irrigation, apply mulch, and consider drought-resistant varieties.',
      am: 'የድርቅ ሁኔታ ተለይቷል። ለመስኖ ቅድሚያ ይስጡ፣ ሙልች ይጠቀሙ፣ እና ድርቅን የሚቋቋሙ ዝርያዎችን ያስቡ።',
      om: 'Haalli gogiinsaa argameera. Jallisiidhaaf dursa kennaa, cirracha itti dabalaa, fi gosa gogiinsa dandamatan yaadaa.',
    },
    flood_risk: {
      en: 'Flood risk is elevated. Plant on raised beds, improve drainage, and avoid low-lying areas.',
      am: 'የጎርፍ አደጋ ከፍ ብሏል። በከፍ ያሉ አልጋዎች ላይ ይዝሩ፣ ፍሳሽ ማስወገድን ያሻሽሉ፣ እና ዝቅተኛ ቦታዎችን ያስወግዱ።',
      om: 'Balaan lolaa olka\'eera. Siree olka\'aa irratti dhaabaa, dhangala\'aa fooyyessaa, fi naannoo gadi aanaa irraa fagaadhaa.',
    },
    normal: {
      en: 'Conditions are favorable for farming. Continue regular monitoring and follow good agricultural practices.',
      am: 'ሁኔታዎች ለግብርና ምቹ ናቸው። መደበኛ ክትትልን ይቀጥሉ እና ጥሩ የግብርና ልምዶችን ይከተሉ።',
      om: 'Haalli qonnaadhaaf mijataa dha. Hordoffii idilee itti fufaa fi sirna qonnaa gaarii hordofaa.',
    },
  };

  // Determine which advisory to show
  if (rainfall === 'heavy' || (season === 'rainy' && temperature !== 'hot')) {
    return advisories.high_fungal[language];
  }
  if (rainfall === 'low' && season === 'dry') {
    return advisories.drought_stress[language];
  }
  if (rainfall === 'heavy' && season === 'rainy') {
    return advisories.flood_risk[language];
  }
  return advisories.normal[language];
}
