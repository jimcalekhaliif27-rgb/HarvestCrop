/**
 * Mock Classifier for Development and Testing
 * Provides realistic plant disease classification without requiring heavy AI models
 */

export interface MockClassificationResult {
  label: string;
  score: number;
}

/**
 * Mock image classifier that simulates AI model behavior
 * Useful for development, testing, and as a fallback
 */
export class MockImageClassifier {
  private isReady = false;
  
  async initialize(): Promise<void> {
    // Simulate model loading time
    await new Promise(resolve => setTimeout(resolve, 2000));
    this.isReady = true;
  }

  async classify(imageData: string): Promise<MockClassificationResult[]> {
    if (!this.isReady) {
      throw new Error("Mock classifier not initialized");
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 500));

    // Analyze image characteristics to provide realistic mock results
    const results = this.analyzeImageCharacteristics(imageData);
    
    return results;
  }

  private analyzeImageCharacteristics(imageData: string): MockClassificationResult[] {
    // Simple heuristics based on image data
    const imageSize = imageData.length;
    const hasGreenish = imageData.includes('data:image'); // Basic check
    
    // Generate realistic mock results based on simple heuristics
    if (imageSize < 50000) {
      // Small image - might be unclear
      return [
        { label: "a photo of a plant leaf with unclear health status", score: 0.45 },
        { label: "a photo of a healthy green plant leaf", score: 0.35 },
        { label: "a photo of something that is not a plant", score: 0.20 }
      ];
    }
    
    // Generate different scenarios randomly but consistently
    const scenarios = [
      // Healthy plant scenario
      [
        { label: "a photo of a healthy green plant leaf", score: 0.85 },
        { label: "a photo of corn or maize plant leaves", score: 0.72 },
        { label: "a photo of a healthy crop plant", score: 0.68 },
        { label: "a photo of a plant leaf with northern leaf blight disease", score: 0.15 },
        { label: "a photo of something that is not a plant", score: 0.05 }
      ],
      // Diseased plant scenario
      [
        { label: "a photo of a plant leaf with early blight disease", score: 0.78 },
        { label: "a photo of tomato plant leaves", score: 0.85 },
        { label: "a photo of a plant leaf with bacterial spot disease", score: 0.45 },
        { label: "a photo of a healthy green plant leaf", score: 0.12 },
        { label: "a photo of something that is not a plant", score: 0.08 }
      ],
      // Corn with rust scenario
      [
        { label: "a photo of a plant leaf with common rust disease", score: 0.82 },
        { label: "a photo of corn or maize plant leaves", score: 0.88 },
        { label: "a photo of a healthy green plant leaf", score: 0.25 },
        { label: "a photo of something that is not a plant", score: 0.03 }
      ],
      // Non-plant scenario
      [
        { label: "a photo of a person or human face", score: 0.95 },
        { label: "a photo of a vehicle, car, or machine", score: 0.15 },
        { label: "a photo of a healthy green plant leaf", score: 0.05 },
        { label: "a photo of corn or maize plant leaves", score: 0.02 }
      ],
      // Nutrient deficiency scenario
      [
        { label: "a photo of a plant leaf with nitrogen deficiency", score: 0.75 },
        { label: "a photo of a plant leaf with yellowing from nutrient deficiency", score: 0.68 },
        { label: "a photo of corn or maize plant leaves", score: 0.60 },
        { label: "a photo of a healthy green plant leaf", score: 0.20 }
      ]
    ];
    
    // Use image size as a simple hash to consistently return same scenario for same image
    const scenarioIndex = imageSize % scenarios.length;
    return scenarios[scenarioIndex];
  }
}

/**
 * Create a mock classifier instance
 */
export function createMockClassifier(): MockImageClassifier {
  return new MockImageClassifier();
}