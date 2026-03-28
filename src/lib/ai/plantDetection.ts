/**
 * Plant Detection Module
 * Determines if an image contains a plant/crop with lenient detection
 * 
 * NOTE: This uses a general ImageNet classifier, so we apply very lenient
 * thresholds to avoid rejecting valid plant images. Only obviously
 * non-plant images (people, vehicles, phones, etc.) should be rejected.
 */

export interface PlantDetectionResult {
  isPlant: boolean;
  confidence: number;
  detectedCategory: 'plant' | 'non_plant' | 'uncertain';
  matchedKeywords: string[];
  rejectionReason?: string;
}

// Strong non-plant indicators - only reject if these match with high confidence
const strongNonPlantKeywords: Record<string, number> = {
  // People
  'person': 0.9,
  'people': 0.9,
  'man': 0.85,
  'woman': 0.85,
  'face': 0.9,
  'portrait': 0.85,
  
  // Vehicles
  'car': 0.9,
  'vehicle': 0.9,
  'truck': 0.9,
  'motorcycle': 0.9,
  'bus': 0.9,
  'airplane': 0.9,
  
  // Electronics
  'phone': 0.9,
  'computer': 0.9,
  'laptop': 0.9,
  'screen': 0.85,
  'keyboard': 0.85,
  'television': 0.85,
  'monitor': 0.85,
  
  // Indoor objects
  'furniture': 0.8,
  'chair': 0.8,
  'couch': 0.8,
  'bed': 0.8,
  
  // Animals (excluding insects which can be on plants)
  'dog': 0.85,
  'cat': 0.85,
  'horse': 0.8,
  'elephant': 0.9,
  'lion': 0.9,
  'tiger': 0.9,
};

// Plant-positive indicators - boost confidence when these are found
const plantPositiveKeywords: string[] = [
  'leaf', 'leaves', 'plant', 'crop', 'flower', 'tree', 'bush', 'shrub',
  'vegetable', 'fruit', 'garden', 'farm', 'agriculture', 'botanical',
  'seedling', 'sprout', 'vine', 'stem', 'petal', 'bloom',
  // Specific crops
  'corn', 'maize', 'wheat', 'rice', 'tomato', 'potato', 'bean', 'pea',
  'cabbage', 'lettuce', 'pepper', 'cucumber', 'squash', 'carrot',
  'onion', 'garlic', 'coffee', 'tea', 'cotton', 'banana', 'orange',
  'apple', 'grape', 'strawberry', 'mango', 'coconut', 'palm',
  // Nature context
  'greenhouse', 'nursery', 'orchard', 'plantation', 'field',
];

/**
 * Analyzes classification results to determine if image contains a plant
 * Uses improved zero-shot classification results
 */
export function detectPlant(
  labels: Array<{ label: string; score: number }>
): PlantDetectionResult {
  let nonPlantScore = 0;
  let plantPositiveScore = 0;
  const matchedNonPlant: string[] = [];
  const matchedPlant: string[] = [];
  
  // Check top predictions
  const topN = Math.min(10, labels.length);
  
  for (let i = 0; i < topN; i++) {
    const { label, score } = labels[i];
    const lowerLabel = label.toLowerCase();
    
    // Direct non-plant detection from our candidate labels
    if (lowerLabel.includes('person') || lowerLabel.includes('human') || 
        lowerLabel.includes('face') || lowerLabel.includes('vehicle') || 
        lowerLabel.includes('car') || lowerLabel.includes('machine') ||
        lowerLabel.includes('building') || lowerLabel.includes('indoor') ||
        lowerLabel.includes('electronic') || lowerLabel.includes('device') ||
        lowerLabel.includes('phone') || lowerLabel.includes('animal') || 
        lowerLabel.includes('pet')) {
      nonPlantScore += score;
      const keyword = lowerLabel.split(' ').find(w => 
        ['person', 'human', 'face', 'vehicle', 'car', 'building', 'phone', 'animal'].includes(w)
      ) || 'non-plant object';
      if (!matchedNonPlant.includes(keyword)) {
        matchedNonPlant.push(keyword);
      }
    }
    
    // Direct plant detection from our candidate labels
    if (lowerLabel.includes('plant') || lowerLabel.includes('leaf') || 
        lowerLabel.includes('leaves') || lowerLabel.includes('crop') ||
        lowerLabel.includes('corn') || lowerLabel.includes('maize') ||
        lowerLabel.includes('tomato') || lowerLabel.includes('potato') ||
        lowerLabel.includes('wheat') || lowerLabel.includes('rice') ||
        lowerLabel.includes('bean') || lowerLabel.includes('pepper') ||
        lowerLabel.includes('cabbage') || lowerLabel.includes('cucumber') ||
        lowerLabel.includes('coffee') || lowerLabel.includes('tea') ||
        lowerLabel.includes('cotton') || lowerLabel.includes('banana') ||
        lowerLabel.includes('sugarcane') || lowerLabel.includes('healthy') ||
        lowerLabel.includes('disease') || lowerLabel.includes('blight') ||
        lowerLabel.includes('rust') || lowerLabel.includes('spot') ||
        lowerLabel.includes('mildew') || lowerLabel.includes('virus') ||
        lowerLabel.includes('deficiency')) {
      plantPositiveScore += score;
      const keyword = lowerLabel.includes('healthy') ? 'healthy plant' :
                     lowerLabel.includes('disease') ? 'diseased plant' : 'plant';
      if (!matchedPlant.includes(keyword)) {
        matchedPlant.push(keyword);
      }
    }
  }
  
  // Decision: Reject only if top result is clearly non-plant with high confidence
  const topLabel = labels[0]?.label.toLowerCase() || '';
  const topScore = labels[0]?.score || 0;
  
  const isDefinitelyNotPlant = 
    (topLabel.includes('person') || topLabel.includes('vehicle') || 
     topLabel.includes('building') || topLabel.includes('phone') ||
     topLabel.includes('animal')) && 
    topScore > 0.3 &&
    plantPositiveScore < 0.2;
  
  if (isDefinitelyNotPlant) {
    return {
      isPlant: false,
      confidence: Math.min(topScore * 1.2, 0.95),
      detectedCategory: 'non_plant',
      matchedKeywords: matchedNonPlant,
      rejectionReason: `Image appears to be: ${matchedNonPlant[0] || 'not a plant'}`,
    };
  }
  
  // Accept as plant
  const confidence = plantPositiveScore > 0.3 
    ? Math.min(0.75 + plantPositiveScore * 0.25, 0.95)
    : 0.65; // Moderate confidence
  
  return {
    isPlant: true,
    confidence,
    detectedCategory: matchedPlant.length > 0 ? 'plant' : 'uncertain',
    matchedKeywords: matchedPlant,
  };
}
