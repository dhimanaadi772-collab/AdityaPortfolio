export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  points: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
}

export interface Skill {
  name: string;
  category: 'core' | 'design' | 'technical' | 'workflow';
  percentage: number;
  iconName: string;
}

export interface Photo {
  id: string;
  title: string;
  category: 'Landscape' | 'Architecture' | 'Minimalist' | 'Composition';
  url: string;
  description: string;
  location: string;
  // Simulated photographic details to enhance authenticity
  camera?: string;
  lens?: string;
  shutter?: string;
  aperture?: string;
  iso?: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gridSystem: string;
  typefaceUsed: string;
  image: string;
  features: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
