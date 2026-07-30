export interface AnalysisResult {
  plantName: string;
  diseaseName: string;
  confidence: number;
  cause: string;
  riskLevel: 'Düşük' | 'Orta' | 'Yüksək' | 'Kritik';
  treatment: string;
  fertilizerAdvice: string;
  irrigationAdvice: string;
}

export interface AnalysisHistoryItem {
  id: string;
  date: string;
  imageUrl: string;
  plantName: string;
  diseaseName: string;
  status: 'Sağlam' | 'Yoluxmuş';
  result?: AnalysisResult;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Bitkiçilik' | 'Torpaq' | 'Suvarma' | 'Texnologiya' | 'Yeniliklər';
  imageUrl: string;
  readTime: string;
  date: string;
  author: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  imageUrl?: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
}

export interface FarmerField {
  id: string;
  name: string;
  cropType: string;
  area: number; // in hectares
  location: string;
}

export interface SoilAnalysisInput {
  soilType: string;
  region: string;
  ph: number;
  moisture: number;
}

export interface SoilAnalysisResult {
  healthScore: number;
  npk: {
    nitrogen: number; // N%
    phosphorus: number; // P%
    potassium: number; // K%
  };
  suitableCrops: string[];
  fertilizerAdvice: string;
  soilImprovement: string;
}

export interface IrrigationInput {
  cropType: string;
  area: number; // in m2
  soilType: string;
  growthStage: string;
}

export interface IrrigationScheduleDay {
  day: string;
  liters: number;
}

export interface IrrigationResult {
  weeklySchedule: IrrigationScheduleDay[];
  totalLiters: number;
  tips: string[];
}
