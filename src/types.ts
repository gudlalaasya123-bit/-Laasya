export type Role = 'onboarding' | 'farmer' | 'collector' | 'buyer' | 'science';

export interface WasteListing {
  id: string;
  type: string;
  quantity: number; // in kg
  status: 'processing' | 'verified' | 'collected';
  date: string;
  isFlower?: boolean;
  flowerType?: string;
  isEWaste?: boolean;
  eWasteType?: string;
  vendorName?: string;
}

export interface FlowerVendor {
  id: string;
  name: string;
  location: string;
  specialtyWaste: string; // e.g. Marigold floral waste, Rose petals, Temple waste
  monthlyCapacity: number; // in kg
  contact: string;
  joinedDate: string;
}

export interface PickupRoute {
  id: string;
  title: string;
  subtitle: string;
  distance: string;
  icon: 'eco' | 'grass' | 'compost' | 'local_florist';
  type: 'On-Demand' | 'Scheduled';
  incentive: number; // in ₹
  status: 'new' | 'assigned' | 'completed';
  isFlower?: boolean;
  isEWaste?: boolean;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  material: string;
  type: 'notebook' | 'wrap' | 'card' | 'stationery' | 'tech-upcycled' | 'jewelry' | 'clothes';
}

export interface SensorData {
  timestamp: string;
  temperature: number; // °C
  humidity: number; // %
  methane: number; // ppm (CH4 emissions)
  co2: number; // ppm (CO2 emissions)
  ph: number; // Soil/Slurry pH
  moisture: number; // Soil/Fibres moisture %
  decayRate: number; // % degradation
}

export interface SensorState {
  profile: 'stubble' | 'marigold' | 'bagasse' | 'husk' | 'ewaste';
  isStreaming: boolean;
  alertSpike: boolean;
  calibrationOffset: number;
}
