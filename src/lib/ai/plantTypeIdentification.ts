/**
 * Plant Type Identification Module
 * Identifies specific plant species/types from classification results
 */

export interface PlantTypeResult {
  plantType: string;
  plantFamily: string;
  confidence: number;
  alternativeTypes: Array<{ type: string; confidence: number }>;
  characteristics: string[];
}

// Comprehensive plant type database with families and characteristics
const plantDatabase: Record<string, {
  family: string;
  aliases: string[];
  characteristics: string[];
}> = {
  // Cereals and Grains
  maize: {
    family: 'cereals',
    aliases: ['corn', 'maize', 'zea mays', 'sweet corn', 'field corn', 'dent corn'],
    characteristics: ['tall stalks', 'broad leaves', 'tassels', 'grain crop', 'C4 photosynthesis'],
  },
  wheat: {
    family: 'cereals',
    aliases: ['wheat', 'triticum', 'bread wheat', 'durum wheat', 'winter wheat', 'spring wheat'],
    characteristics: ['grass-like', 'grain heads', 'narrow leaves', 'tillering growth'],
  },
  rice: {
    family: 'cereals',
    aliases: ['rice', 'oryza', 'paddy rice', 'upland rice', 'lowland rice'],
    characteristics: ['semi-aquatic', 'grain panicles', 'narrow leaves', 'flooded cultivation'],
  },
  barley: {
    family: 'cereals',
    aliases: ['barley', 'hordeum', 'malt barley', 'feed barley'],
    characteristics: ['awned heads', 'grass-like', 'drought tolerant', 'cool season crop'],
  },
  sorghum: {
    family: 'cereals',
    aliases: ['sorghum', 'milo', 'grain sorghum', 'sweet sorghum', 'durra'],
    characteristics: ['tall grass', 'grain heads', 'drought resistant', 'warm season crop'],
  },
  millet: {
    family: 'cereals',
    aliases: ['millet', 'finger millet', 'pearl millet', 'foxtail millet', 'proso millet'],
    characteristics: ['small grains', 'drought tolerant', 'grass-like', 'nutritious'],
  },
  oat: {
    family: 'cereals',
    aliases: ['oat', 'oats', 'avena', 'common oat'],
    characteristics: ['drooping panicles', 'cool climate', 'grass-like', 'hull-covered grains'],
  },
  teff: {
    family: 'cereals',
    aliases: ['teff', 'eragrostis tef', 'lovegrass', 'ethiopian grass'],
    characteristics: ['fine grains', 'Ethiopian staple', 'grass-like', 'gluten-free'],
  },
  
  // Legumes
  bean: {
    family: 'legumes',
    aliases: ['bean', 'beans', 'common bean', 'kidney bean', 'snap bean', 'green bean', 'french bean'],
    characteristics: ['climbing vine', 'pod bearing', 'nitrogen fixing', 'trifoliate leaves'],
  },
  pea: {
    family: 'legumes',
    aliases: ['pea', 'peas', 'garden pea', 'field pea', 'green pea'],
    characteristics: ['climbing tendrils', 'pod bearing', 'cool weather', 'compound leaves'],
  },
  chickpea: {
    family: 'legumes',
    aliases: ['chickpea', 'garbanzo', 'chana', 'bengal gram'],
    characteristics: ['bushy plant', 'small pods', 'drought tolerant', 'protein rich'],
  },
  lentil: {
    family: 'legumes',
    aliases: ['lentil', 'lentils', 'lens culinaris', 'red lentil', 'green lentil'],
    characteristics: ['small plant', 'lens-shaped seeds', 'cool weather', 'bushy growth'],
  },
  soybean: {
    family: 'legumes',
    aliases: ['soybean', 'soya', 'glycine max', 'edamame'],
    characteristics: ['bushy plant', 'trifoliate leaves', 'oil and protein crop', 'warm season'],
  },
  groundnut: {
    family: 'legumes',
    aliases: ['groundnut', 'peanut', 'arachis hypogaea', 'monkey nut'],
    characteristics: ['underground pods', 'yellow flowers', 'oil crop', 'warm climate'],
  },
  
  // Solanaceae (Nightshades)
  tomato: {
    family: 'solanaceae',
    aliases: ['tomato', 'tomatoes', 'solanum lycopersicum', 'cherry tomato', 'roma tomato'],
    characteristics: ['fruiting vine', 'compound leaves', 'red fruits', 'warm season crop'],
  },
  potato: {
    family: 'solanaceae',
    aliases: ['potato', 'potatoes', 'solanum tuberosum', 'irish potato', 'white potato'],
    characteristics: ['tuber crop', 'compound leaves', 'underground storage', 'cool season'],
  },
  pepper: {
    family: 'solanaceae',
    aliases: ['pepper', 'bell pepper', 'capsicum', 'chili', 'hot pepper', 'sweet pepper'],
    characteristics: ['bushy plant', 'colorful fruits', 'spicy varieties', 'warm season'],
  },
  eggplant: {
    family: 'solanaceae',
    aliases: ['eggplant', 'aubergine', 'brinjal', 'solanum melongena'],
    characteristics: ['bushy plant', 'purple fruit', 'large leaves', 'warm season'],
  },
  tobacco: {
    family: 'solanaceae',
    aliases: ['tobacco', 'nicotiana', 'virginia tobacco', 'burley tobacco'],
    characteristics: ['large leaves', 'tall plant', 'commercial crop', 'warm season'],
  },
  
  // Brassicas (Cruciferous vegetables)
  cabbage: {
    family: 'brassicas',
    aliases: ['cabbage', 'brassica oleracea', 'head cabbage', 'white cabbage'],
    characteristics: ['head forming', 'large leaves', 'cool weather', 'compact growth'],
  },
  broccoli: {
    family: 'brassicas',
    aliases: ['broccoli', 'brassica oleracea italica', 'calabrese'],
    characteristics: ['flowering head', 'green florets', 'cool weather', 'nutritious'],
  },
  cauliflower: {
    family: 'brassicas',
    aliases: ['cauliflower', 'brassica oleracea botrytis', 'white cauliflower'],
    characteristics: ['white head', 'compact florets', 'cool weather', 'blanched curd'],
  },
  kale: {
    family: 'brassicas',
    aliases: ['kale', 'collard', 'collards', 'brassica oleracea acephala'],
    characteristics: ['leafy green', 'cold hardy', 'nutritious', 'curly leaves'],
  },
  mustard: {
    family: 'brassicas',
    aliases: ['mustard', 'mustard greens', 'brassica juncea', 'leaf mustard'],
    characteristics: ['leafy green', 'spicy flavor', 'fast growing', 'cool season'],
  },
  
  // Cucurbits (Gourd family)
  cucumber: {
    family: 'cucurbits',
    aliases: ['cucumber', 'cucumis sativus', 'pickling cucumber', 'slicing cucumber'],
    characteristics: ['climbing vine', 'yellow flowers', 'cylindrical fruit', 'warm season'],
  },
  squash: {
    family: 'cucurbits',
    aliases: ['squash', 'pumpkin', 'zucchini', 'gourd', 'cucurbita', 'winter squash', 'summer squash'],
    characteristics: ['spreading vine', 'large leaves', 'fruit variety', 'warm season'],
  },
  melon: {
    family: 'cucurbits',
    aliases: ['melon', 'watermelon', 'cantaloupe', 'muskmelon', 'honeydew'],
    characteristics: ['spreading vine', 'sweet fruit', 'warm weather', 'large fruits'],
  },
  
  // Root vegetables and tubers
  carrot: {
    family: 'root_vegetables',
    aliases: ['carrot', 'carrots', 'daucus carota', 'baby carrot'],
    characteristics: ['feathery leaves', 'orange taproot', 'cool weather', 'biennial'],
  },
  sweet_potato: {
    family: 'root_vegetables',
    aliases: ['sweet potato', 'sweetpotato', 'ipomoea batatas', 'yam', 'orange potato'],
    characteristics: ['vine plant', 'tuberous roots', 'heart-shaped leaves', 'warm season'],
  },
  cassava: {
    family: 'root_vegetables',
    aliases: ['cassava', 'manioc', 'yuca', 'tapioca', 'manihot esculenta'],
    characteristics: ['shrub-like', 'starchy tubers', 'palmate leaves', 'tropical crop'],
  },
  radish: {
    family: 'brassicas',
    aliases: ['radish', 'raphanus sativus', 'daikon', 'white radish'],
    characteristics: ['fast growing', 'edible root', 'cool season', 'peppery flavor'],
  },
  
  // Alliums
  onion: {
    family: 'alliums',
    aliases: ['onion', 'onions', 'allium cepa', 'bulb onion', 'yellow onion'],
    characteristics: ['bulb forming', 'hollow leaves', 'pungent', 'layered structure'],
  },
  garlic: {
    family: 'alliums',
    aliases: ['garlic', 'allium sativum', 'hardneck garlic', 'softneck garlic'],
    characteristics: ['bulb forming', 'flat leaves', 'strong flavor', 'cloved bulbs'],
  },
  leek: {
    family: 'alliums',
    aliases: ['leek', 'allium porrum', 'baby leek'],
    characteristics: ['thick white stems', 'flat leaves', 'mild onion flavor', 'cool season'],
  },
  
  // Leafy greens
  lettuce: {
    family: 'leafy_greens',
    aliases: ['lettuce', 'lactuca sativa', 'salad greens', 'head lettuce', 'leaf lettuce'],
    characteristics: ['rosette forming', 'tender leaves', 'cool weather', 'various types'],
  },
  spinach: {
    family: 'leafy_greens',
    aliases: ['spinach', 'spinacia oleracea', 'baby spinach'],
    characteristics: ['dark green leaves', 'fast growing', 'cool weather', 'nutritious'],
  },
  
  // Cash crops
  coffee: {
    family: 'cash_crops',
    aliases: ['coffee', 'coffea', 'arabica', 'robusta', 'coffee plant', 'coffee tree'],
    characteristics: ['evergreen shrub', 'red berries', 'glossy leaves', 'tropical crop'],
  },
  tea: {
    family: 'cash_crops',
    aliases: ['tea', 'camellia sinensis', 'tea plant', 'tea bush'],
    characteristics: ['evergreen shrub', 'small leaves', 'caffeine rich', 'pruned bushes'],
  },
  cotton: {
    family: 'cash_crops',
    aliases: ['cotton', 'gossypium', 'cotton plant', 'upland cotton'],
    characteristics: ['fiber crop', 'white bolls', 'warm weather', 'industrial crop'],
  },
  sugarcane: {
    family: 'cash_crops',
    aliases: ['sugarcane', 'sugar cane', 'saccharum', 'cane'],
    characteristics: ['tall grass', 'thick stalks', 'sweet juice', 'tropical crop'],
  },
  
  // Fruits
  banana: {
    family: 'fruits',
    aliases: ['banana', 'musa', 'plantain', 'banana plant'],
    characteristics: ['large herbaceous', 'fruit bunches', 'broad leaves', 'tropical'],
  },
  citrus: {
    family: 'fruits',
    aliases: ['orange', 'lemon', 'lime', 'citrus', 'grapefruit', 'mandarin'],
    characteristics: ['evergreen trees', 'fragrant flowers', 'citrus fruits', 'glossy leaves'],
  },
  apple: {
    family: 'fruits',
    aliases: ['apple', 'malus', 'apple tree', 'crabapple'],
    characteristics: ['deciduous tree', 'pink/white flowers', 'pome fruits', 'temperate crop'],
  },
  grape: {
    family: 'fruits',
    aliases: ['grape', 'vitis', 'grapevine', 'wine grape', 'table grape'],
    characteristics: ['climbing vine', 'fruit clusters', 'lobed leaves', 'tendrils'],
  },
};

/**
 * Identifies plant type from classification labels
 * Enhanced with better pattern matching from zero-shot results
 */
export function identifyPlantType(
  labels: Array<{ label: string; score: number }>
): PlantTypeResult {
  const candidates: Array<{ type: string; score: number; matchedAlias: string }> = [];
  
  // Search through labels for plant matches
  for (const { label, score } of labels.slice(0, 15)) {
    const lowerLabel = label.toLowerCase();
    
    // Skip non-plant labels
    if (lowerLabel.includes('person') || lowerLabel.includes('vehicle') || 
        lowerLabel.includes('building') || lowerLabel.includes('phone')) {
      continue;
    }
    
    for (const [plantType, data] of Object.entries(plantDatabase)) {
      for (const alias of data.aliases) {
        if (lowerLabel.includes(alias)) {
          // Higher weight for exact matches in our candidate labels
          const isDirectMatch = lowerLabel.includes(`${alias} plant`) || 
                               lowerLabel.includes(`${alias} leaf`);
          const aliasMatchStrength = alias.length / lowerLabel.length;
          const adjustedScore = score * (isDirectMatch ? 1.0 : 0.5 + aliasMatchStrength * 0.5);
          
          candidates.push({
            type: plantType,
            score: adjustedScore,
            matchedAlias: alias,
          });
          break;
        }
      }
    }
  }
  
  // If no specific plant found, return unknown but still accept image
  if (candidates.length === 0) {
    return {
      plantType: 'unknown',
      plantFamily: 'unidentified',
      confidence: 0.5, // Moderate confidence - we accept it as a plant
      alternativeTypes: [],
      characteristics: [
        'Plant detected but specific type not identified',
        'Analysis will provide general guidance',
        'For precise identification, consult a local expert',
      ],
    };
  }
  
  // Aggregate scores by plant type
  const typeScores: Record<string, number> = {};
  for (const candidate of candidates) {
    typeScores[candidate.type] = (typeScores[candidate.type] || 0) + candidate.score;
  }
  
  // Sort by score
  const sortedTypes = Object.entries(typeScores)
    .sort(([, a], [, b]) => b - a);
  
  const [topType, topScore] = sortedTypes[0];
  const plantData = plantDatabase[topType];
  
  // Get alternative types
  const alternativeTypes = sortedTypes.slice(1, 4).map(([type, score]) => ({
    type,
    confidence: Math.min(score / 2, 0.8),
  }));
  
  return {
    plantType: topType,
    plantFamily: plantData.family,
    confidence: Math.min(topScore * 1.2, 0.95),
    alternativeTypes,
    characteristics: plantData.characteristics,
  };
}

/**
 * Get display name for plant type (for translations)
 */
export function getPlantDisplayKey(plantType: string): string {
  return `plant.${plantType}`;
}
