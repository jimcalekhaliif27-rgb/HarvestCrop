/**
 * Disease Classification Module
 * Provides disease assessment based on visual analysis
 *
 * NOTE: Since we use a general ImageNet classifier (not a plant disease model),
 * this module provides guidance based on general visual patterns and
 * recommends professional consultation for accurate diagnosis.
 */

export interface DiseaseClassificationResult {
  disease: string;
  confidence: number;
  category:
    | "fungal"
    | "bacterial"
    | "viral"
    | "nutrient"
    | "pest"
    | "environmental"
    | "healthy"
    | "needs_inspection";
  severity: "none" | "low" | "medium" | "high" | "critical";
  symptoms: string[];
  matchedIndicators: string[];
  isPlant: boolean;
}

// Map zero-shot candidate labels to disease codes used in UI and recommendations
const labelToDiseaseMap: Record<
  string,
  {
    disease: string;
    category: DiseaseClassificationResult["category"];
    severity: DiseaseClassificationResult["severity"];
    symptoms: string[];
  }
> = {
  // Healthy
  "a photo of a healthy green plant leaf": {
    disease: "healthy",
    category: "healthy",
    severity: "none",
    symptoms: [
      "Uniform green color",
      "Smooth leaf surface",
      "Strong structure",
    ],
  },
  "a photo of a healthy crop plant": {
    disease: "healthy",
    category: "healthy",
    severity: "none",
    symptoms: ["Vibrant leaf color", "No visible lesions", "Normal growth"],
  },
  // Fungal
  "a photo of a plant leaf with northern leaf blight disease": {
    disease: "leaf_blight",
    category: "fungal",
    severity: "medium",
    symptoms: [
      "Cigar-shaped lesions",
      "Tan or gray color",
      "Large areas of dead tissue",
    ],
  },
  "a photo of a plant leaf with common rust disease": {
    disease: "rust",
    category: "fungal",
    severity: "medium",
    symptoms: [
      "Small orange-brown pustules",
      "Powdery spore coating",
      "Premature leaf drying",
    ],
  },
  "a photo of a plant leaf with gray leaf spot disease": {
    disease: "leaf_spot",
    category: "fungal",
    severity: "high",
    symptoms: [
      "Rectangular gray spots",
      "Parallel to leaf veins",
      "Yellow halos around spots",
    ],
  },
  "a photo of a plant leaf with early blight disease": {
    disease: "early_blight",
    category: "fungal",
    severity: "medium",
    symptoms: [
      "Dark concentric rings",
      "Yellowing around lesions",
      "Leaf drop",
    ],
  },
  "a photo of a plant leaf with late blight disease": {
    disease: "late_blight",
    category: "fungal",
    severity: "critical",
    symptoms: [
      "Dark water-soaked patches",
      "White fuzzy growth below",
      "Rapid plant collapse",
    ],
  },
  "a photo of a plant leaf with powdery mildew disease": {
    disease: "powdery_mildew",
    category: "fungal",
    severity: "low",
    symptoms: ["White powdery patches", "Leaf curling", "Premature aging"],
  },
  "a photo of a plant leaf with anthracnose disease": {
    disease: "anthracnose",
    category: "fungal",
    severity: "medium",
    symptoms: [
      "Dark sunken lesions",
      "Leaf spots with dark borders",
      "Stem cankers",
    ],
  },
  "a photo of a plant leaf with downy mildew disease": {
    disease: "downy_mildew",
    category: "fungal",
    severity: "medium",
    symptoms: [
      "Yellow patches",
      "Gray-purple fuzz under leaves",
      "Leaf distortion",
    ],
  },
  // Bacterial
  "a photo of a plant leaf with bacterial spot disease": {
    disease: "bacterial_spot",
    category: "bacterial",
    severity: "medium",
    symptoms: ["Small angular spots", "Translucent center", "Yellow halo"],
  },
  "a photo of a plant leaf with bacterial blight disease": {
    disease: "bacterial_spot",
    category: "bacterial",
    severity: "high",
    symptoms: ["Water-soaked lesions", "Leaf wilting", "Dark streaks"],
  },
  "a photo of a plant leaf with bacterial wilt disease": {
    disease: "bacterial_spot",
    category: "bacterial",
    severity: "high",
    symptoms: ["Sudden wilting", "Leaf yellowing", "Stem browning"],
  },
  // Viral
  "a photo of a plant leaf with mosaic virus disease": {
    disease: "mosaic_virus",
    category: "viral",
    severity: "medium",
    symptoms: [
      "Light and dark green patches",
      "Stunted leaf growth",
      "Crinkled texture",
    ],
  },
  "a photo of a plant leaf with yellow leaf curl virus": {
    disease: "yellow_leaf_curl",
    category: "viral",
    severity: "medium",
    symptoms: ["Yellowing", "Upward leaf curl", "Stunted growth"],
  },
  "a photo of a plant leaf with leaf roll virus": {
    disease: "leaf_curl",
    category: "viral",
    severity: "medium",
    symptoms: ["Leaf rolling", "Stiff leaves", "Reduced vigor"],
  },
  // Pest damage
  "a photo of a plant leaf damaged by insects or pests": {
    disease: "pest_damage",
    category: "pest",
    severity: "medium",
    symptoms: ["Chewed edges", "Holes", "Surface scraping"],
  },
  "a photo of a plant leaf with aphid damage": {
    disease: "pest_damage",
    category: "pest",
    severity: "medium",
    symptoms: ["Curled leaves", "Sticky residue", "Sooty mold"],
  },
  "a photo of a plant leaf with caterpillar damage": {
    disease: "pest_damage",
    category: "pest",
    severity: "medium",
    symptoms: [
      "Large irregular holes",
      "Skeletonized leaves",
      "Dark droppings",
    ],
  },
  // Nutrient deficiencies
  "a photo of a plant leaf with nitrogen deficiency": {
    disease: "nutrient_deficiency",
    category: "nutrient",
    severity: "low",
    symptoms: ["Uniform yellowing", "Pale green color", "Slower growth"],
  },
  "a photo of a plant leaf with yellowing from nutrient deficiency": {
    disease: "nutrient_deficiency",
    category: "nutrient",
    severity: "low",
    symptoms: ["Yellowing between veins", "Pale leaves", "Reduced vigor"],
  },
  "a photo of a plant leaf with iron chlorosis": {
    disease: "nutrient_deficiency",
    category: "nutrient",
    severity: "low",
    symptoms: [
      "Interveinal yellowing",
      "Young leaves affected",
      "White leaves",
    ],
  },
};

/**
 * Analyzes image for potential plant health issues
 * Deeply aligned with Zero-Shot CLIP labels for maximum accuracy
 */
export function classifyDisease(
  labels: Array<{ label: string; score: number }>,
  plantType?: string,
): DiseaseClassificationResult {
  // Check if it's even a plant first
  const nonPlantLabels = [
    "person",
    "face",
    "car",
    "vehicle",
    "room",
    "office",
    "furniture",
    "building",
    "phone",
    "device",
  ];

  const isPossiblyNotPlant = labels
    .slice(0, 2)
    .some((l) =>
      nonPlantLabels.some((kw) => l.label.toLowerCase().includes(kw)),
    );

  if (isPossiblyNotPlant && labels[0].score > 0.4) {
    return {
      disease: "non_plant",
      confidence: labels[0].score,
      category: "needs_inspection",
      severity: "none",
      symptoms: [
        "The image does not appear to be a crop or plant",
        "Please take a clear photo of the affected plant part",
      ],
      matchedIndicators: ["Non-plant object detected"],
      isPlant: false,
    };
  }

  // Find the best match among known labels
  let bestMatch: DiseaseClassificationResult | null = null;
  let topKnownLabelScore = 0;

  for (const { label, score } of labels) {
    const diseaseData = labelToDiseaseMap[label];
    if (diseaseData) {
      // Direct match from our specialized map
      if (score > topKnownLabelScore) {
        bestMatch = {
          disease: diseaseData.disease,
          confidence: score,
          category: diseaseData.category,
          severity: diseaseData.severity,
          symptoms: diseaseData.symptoms,
          matchedIndicators: [
            `AI Pattern: ${label.split("with ")[1] || "Healthy"}`,
          ],
          isPlant: true,
        };
        topKnownLabelScore = score;
      }
    }
  }

  // If we have a strong match from the map
  if (bestMatch && topKnownLabelScore > 0.2) {
    return bestMatch;
  }

  // Keyword-based fallback for healthy checks
  const healthyCheck = labels
    .slice(0, 3)
    .find((l) => l.label.toLowerCase().includes("healthy"));
  if (healthyCheck && healthyCheck.score > 0.25) {
    return {
      disease: "healthy",
      confidence: healthyCheck.score,
      category: "healthy",
      severity: "none",
      symptoms: ["No visible diseases", "Uniform growth", "Vibrant color"],
      matchedIndicators: ["High health score"],
      isPlant: true,
    };
  }

  // General fallback
  return {
    disease: "unknown",
    confidence: labels[0]?.score || 0.1,
    category: "needs_inspection",
    severity: "low",
    symptoms: [
      "Visual pattern is unusual or photo is unclear",
      "Try taking a photo from a different angle",
      "Ensure the affected area is in sharp focus",
    ],
    matchedIndicators: ["Indeterminate profile"],
    isPlant: true,
  };
}

/**
 * Get common diseases for a plant type (for reference)
 */
export function getCommonDiseases(plantType: string): string[] {
  const commonDiseases: Record<string, string[]> = {
    maize: ["leaf_blight", "rust", "gray_leaf_spot"],
    corn: ["leaf_blight", "rust", "gray_leaf_spot"],
    wheat: ["rust", "powdery_mildew", "septoria"],
    rice: ["blast", "brown_spot", "bacterial_blight"],
    tomato: ["late_blight", "early_blight", "bacterial_spot"],
    potato: ["late_blight", "early_blight", "scab"],
    coffee: ["leaf_rust", "berry_disease", "wilt"],
    bean: ["anthracnose", "rust", "bacterial_blight"],
    teff: ["head_smut", "rust", "damping_off"],
    sorghum: ["anthracnose", "leaf_blight", "grain_mold"],
  };

  return (
    commonDiseases[plantType] || ["leaf_blight", "rust", "nutrient_deficiency"]
  );
}
