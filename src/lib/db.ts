import Dexie, { Table } from 'dexie';

export interface FarmerProfile {
  id?: number;
  name: string;
  phone?: string;
  region: string;
  zone: string;
  village?: string;
  cropType: string;
  growthStage: string;
  farmSize: string;
  irrigation: string;
  rainfall: string;
  temperature: string;
  season: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecommendationData {
  title: string;
  description: string;
  treatment: string;
  localRemedy: string;
  prevention: string;
}

export interface DiagnosisRecord {
  id?: number;
  imageData: string;
  disease: string;
  confidence: number;
  severity: string;
  recommendation: RecommendationData;
  recommendationLanguage: string;
  cropType: string;
  growthStage: string;
  rainfall: string;
  temperature: string;
  createdAt: Date;
}

class CropCareDB extends Dexie {
  farmerProfiles!: Table<FarmerProfile, number>;
  diagnoses!: Table<DiagnosisRecord, number>;

  constructor() {
    super('CropCareDB');
    this.version(1).stores({
      farmerProfiles: '++id, name, region, createdAt',
      diagnoses: '++id, disease, cropType, createdAt',
    });
  }
}

export const db = new CropCareDB();

// Helper functions
export async function saveFarmerProfile(profile: Omit<FarmerProfile, 'id' | 'createdAt' | 'updatedAt'>) {
  const now = new Date();
  const existing = await db.farmerProfiles.toCollection().first();
  
  if (existing) {
    return db.farmerProfiles.update(existing.id!, {
      ...profile,
      updatedAt: now,
    });
  }
  
  return db.farmerProfiles.add({
    ...profile,
    createdAt: now,
    updatedAt: now,
  });
}

export async function getFarmerProfile(): Promise<FarmerProfile | undefined> {
  return db.farmerProfiles.toCollection().first();
}

export async function saveDiagnosis(diagnosis: Omit<DiagnosisRecord, 'id' | 'createdAt'>) {
  return db.diagnoses.add({
    ...diagnosis,
    createdAt: new Date(),
  });
}

export async function getDiagnoses(): Promise<DiagnosisRecord[]> {
  return db.diagnoses.orderBy('createdAt').reverse().toArray();
}

export async function getDiagnosisById(id: number): Promise<DiagnosisRecord | undefined> {
  return db.diagnoses.get(id);
}
