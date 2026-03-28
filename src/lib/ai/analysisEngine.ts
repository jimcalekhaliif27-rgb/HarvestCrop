/**
 * Analysis Engine - Orchestrates multi-stage crop analysis
 * Combines plant detection, type identification, and disease classification
 * 
 * This provides helpful guidance using a general image classifier.
 * For precise disease diagnosis, we recommend consulting agricultural experts.
 */

import { detectPlant, type PlantDetectionResult } from './plantDetection';
import { identifyPlantType, type PlantTypeResult } from './plantTypeIdentification';
import { classifyDisease, type DiseaseClassificationResult } from './diseaseClassification';

export interface AnalysisResult {
  // Stage 1: Is it a plant?
  plantDetection: PlantDetectionResult;
  
  // Stage 2: What type of plant?
  plantType: PlantTypeResult;
  
  // Stage 3: Disease classification
  diseaseClassification: DiseaseClassificationResult;
  
  // Overall analysis
  isPlant: boolean;
  disease: string;
  confidence: number;
  overallSeverity: string;
  analysisStages: AnalysisStage[];
  rawLabels: Array<{ label: string; score: number }>;
}

export interface AnalysisStage {
  name: string;
  status: 'passed' | 'failed' | 'warning';
  result: string;
  confidence: number;
  details?: string;
}

/**
 * Performs comprehensive multi-stage analysis on classification results
 * Enhanced for better mobile decision-making
 */
export function performAnalysis(
  labels: Array<{ label: string; score: number }>
): AnalysisResult {
  const stages: AnalysisStage[] = [];
  
  // ===== STAGE 1: Plant Detection =====
  const plantDetection = detectPlant(labels);
  
  stages.push({
    name: 'Plant Detection',
    status: plantDetection.isPlant ? 'passed' : 'failed',
    result: plantDetection.isPlant 
      ? 'Plant material detected in image'
      : plantDetection.rejectionReason || 'No plant detected',
    confidence: plantDetection.confidence,
    details: plantDetection.matchedKeywords.length > 0
      ? `Indicators: ${plantDetection.matchedKeywords.slice(0, 4).join(', ')}`
      : plantDetection.isPlant ? 'General plant characteristics detected' : undefined,
  });
  
  // If not a plant, return early with clear guidance
  if (!plantDetection.isPlant) {
    return {
      plantDetection,
      plantType: {
        plantType: 'unknown',
        plantFamily: 'unknown',
        confidence: 0,
        alternativeTypes: [],
        characteristics: [],
      },
      diseaseClassification: {
        disease: 'not_applicable',
        confidence: 0,
        category: 'healthy',
        severity: 'none',
        symptoms: ['Please take a photo of plant leaves for analysis'],
        matchedIndicators: [],
      },
      isPlant: false,
      disease: 'not_plant',
      confidence: plantDetection.confidence,
      overallSeverity: 'none',
      analysisStages: stages,
      rawLabels: labels,
    };
  }
  
  // ===== STAGE 2: Plant Type Identification =====
  const plantType = identifyPlantType(labels);
  
  const identificationStatus = plantType.plantType !== 'unknown' ? 'passed' : 
                              plantType.confidence > 0.4 ? 'warning' : 'warning';
  
  stages.push({
    name: 'Crop Identification',
    status: identificationStatus,
    result: plantType.plantType !== 'unknown'
      ? `Identified as ${formatPlantName(plantType.plantType)}`
      : 'Plant type could not be determined - analysis will provide general guidance',
    confidence: plantType.plantType !== 'unknown' ? plantType.confidence : 0.5,
    details: plantType.plantFamily !== 'unidentified'
      ? `Family: ${formatFamilyName(plantType.plantFamily)}`
      : 'For better identification, take a clearer photo of the whole plant',
  });
  
  // ===== STAGE 3: Health Analysis =====
  const diseaseClassification = classifyDisease(labels, plantType.plantType);
  
  const isHealthy = diseaseClassification.disease === 'healthy';
  const hasConcern = diseaseClassification.severity !== 'none' && diseaseClassification.severity !== 'low';
  const needsInspection = diseaseClassification.category === 'needs_inspection';
  
  let healthStatus: 'passed' | 'warning' | 'failed' = 'passed';
  if (needsInspection) healthStatus = 'warning';
  else if (hasConcern) healthStatus = 'warning';
  else if (!isHealthy && diseaseClassification.severity === 'high') healthStatus = 'failed';
  
  stages.push({
    name: 'Health Analysis',
    status: healthStatus,
    result: isHealthy
      ? 'No visible disease symptoms detected'
      : needsInspection
      ? 'Plant health needs closer inspection'
      : `Potential issue detected: ${formatDiseaseName(diseaseClassification.disease)}`,
    confidence: diseaseClassification.confidence,
    details: diseaseClassification.symptoms[0] || 'Continue monitoring plant health',
  });
  
  // ===== Calculate Overall Confidence =====
  // Enhanced confidence calculation for better mobile decisions
  let baseConfidence = 0;
  
  // Plant detection confidence (40% weight)
  baseConfidence += plantDetection.confidence * 0.4;
  
  // Plant type confidence (30% weight)
  const typeConfidence = plantType.plantType !== 'unknown' ? plantType.confidence : 0.5;
  baseConfidence += typeConfidence * 0.3;
  
  // Disease classification confidence (30% weight)
  baseConfidence += diseaseClassification.confidence * 0.3;
  
  // Boost confidence for clear healthy plants
  if (isHealthy && plantDetection.confidence > 0.7) {
    baseConfidence = Math.min(baseConfidence * 1.1, 0.95);
  }
  
  // Reduce confidence for unclear cases
  if (needsInspection || plantType.plantType === 'unknown') {
    baseConfidence = Math.min(baseConfidence * 0.9, 0.75);
  }
  
  const overallConfidence = Math.max(0.3, Math.min(baseConfidence, 0.95));
  
  return {
    plantDetection,
    plantType,
    diseaseClassification,
    isPlant: true,
    disease: diseaseClassification.disease,
    confidence: overallConfidence,
    overallSeverity: diseaseClassification.severity,
    analysisStages: stages,
    rawLabels: labels,
  };
}

/**
 * Format plant name for display
 */
function formatPlantName(type: string): string {
  return type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Format family name for display
 */
function formatFamilyName(family: string): string {
  const familyNames: Record<string, string> = {
    cereals: 'Cereals & Grains',
    legumes: 'Legumes',
    solanaceae: 'Nightshade Family',
    brassicas: 'Brassica Family',
    cucurbits: 'Gourd Family',
    root_vegetables: 'Root Vegetables',
    alliums: 'Allium Family',
    leafy_greens: 'Leafy Greens',
    cash_crops: 'Cash Crops',
    fruits: 'Fruits',
  };
  
  return familyNames[family] || family.charAt(0).toUpperCase() + family.slice(1);
}

/**
 * Format disease name for display
 */
function formatDiseaseName(disease: string): string {
  return disease
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get analysis summary for UI - Enhanced for better mobile user experience
 */
export function getAnalysisSummary(result: AnalysisResult): string {
  if (!result.isPlant) {
    const rejectionReason = result.plantDetection.rejectionReason;
    if (rejectionReason) {
      return `This image appears to show ${rejectionReason.toLowerCase()}. Please take a clear photo of plant leaves for crop analysis.`;
    }
    return 'This image does not appear to contain a plant. Please upload a clear photo of crop leaves for analysis.';
  }
  
  const plantName = formatPlantName(result.plantType.plantType);
  const hasPlantName = result.plantType.plantType !== 'unknown';
  const confidence = Math.round(result.confidence * 100);
  
  // Healthy plant case
  if (result.diseaseClassification.disease === 'healthy') {
    if (hasPlantName) {
      return `✅ Your ${plantName} appears healthy with no visible signs of disease (${confidence}% confidence). Continue regular monitoring and care.`;
    }
    return `✅ The plant appears healthy with no visible signs of disease (${confidence}% confidence). Continue regular monitoring.`;
  }
  
  // Disease detected case
  const diseaseName = formatDiseaseName(result.diseaseClassification.disease);
  const severity = result.overallSeverity;
  const category = result.diseaseClassification.category;
  
  // Special handling for inspection needed cases
  if (category === 'needs_inspection') {
    if (hasPlantName) {
      return `🔍 ${plantName} health status unclear from current image. Try taking a closer, well-lit photo of affected leaves for better analysis.`;
    }
    return `🔍 Plant health status unclear from current image. Try taking a closer, well-lit photo of affected leaves for better analysis.`;
  }
  
  // Disease severity indicators
  const severityIcon = severity === 'high' ? '🚨' : 
                      severity === 'medium' ? '⚠️' : 
                      severity === 'low' ? '💡' : '🔍';
  
  const severityText = severity === 'high' ? 'High Priority' :
                      severity === 'medium' ? 'Moderate Concern' :
                      severity === 'low' ? 'Minor Issue' : 'Monitor';
  
  if (hasPlantName) {
    return `${severityIcon} Analysis suggests possible ${diseaseName} affecting your ${plantName}. Severity: ${severityText} (${confidence}% confidence). Review the recommendations below and consider consulting a local agricultural expert for confirmation.`;
  }
  
  return `${severityIcon} Analysis suggests possible ${diseaseName}. Severity: ${severityText} (${confidence}% confidence). Review recommendations below and consider consulting an agricultural expert for confirmation.`;
}
