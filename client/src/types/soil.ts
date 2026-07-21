export interface SoilAnalysis {
  colorScore: number;
  textureScore: number;
  organicScore: number;
  overallScore: number;
  recommendations: string[];
}

export interface LocationData {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  icon?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

export interface PlantRecommendation {
  id: string;
  name: string;
  description: string;
  image: string;
  suitabilityScore: number;
  requirements: string[];
}

export interface UserProgress {
  totalPoints: number;
  currentStreak: number;
  level: number;
  soilTestsCount: number;
  badgesEarned: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: {
    points: number;
    badge?: string;
  };
  expiresAt: Date;
}
