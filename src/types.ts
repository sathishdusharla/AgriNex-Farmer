export type AppState = 'onboarding' | 'auth' | 'main';
export type MainView = 'home' | 'market' | 'disease' | 'assistant' | 'profile' | 'soil' | 'field-visit' | 'crop-market' | 'tracking' | 'learning';

export interface Product {
  id: string;
  name: string;
  company: string;
  price: number;
  discount: number;
  image: string;
  category: 'seed' | 'fertilizer' | 'pesticide' | 'equipment' | 'micronutrients' | 'organic';
  stock: number;
  rating: number;
  deliveryETA: string;
  isAuthentic: boolean;
}

export interface DiseaseDetection {
  diseaseName: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  cause: string;
  recommendation: string;
  medicines: string[];
  preventionTips: string[];
}

