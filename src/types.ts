export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  features: string[];
  detailedDescription?: string;
  frequencies?: string[];
  standards?: string[];
}

export interface ClientType {
  id: string;
  name: string;
  icon: string;
  description: string;
  typicalServices: string[];
}

export interface FeatureBenefit {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  keyAction: string;
}

export interface ConsultationFormState {
  name: string;
  email: string;
  service: string;
  message: string;
  phone?: string;
  facilityType?: string;
}

export interface QuoteCalculationState {
  facilityType: string;
  sqFt: number;
  frequency: 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'one-time';
  services: string[];
  name: string;
  email: string;
  phone: string;
  notes: string;
}
