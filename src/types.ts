export type Budget = 'low' | 'medium' | 'high';

export interface TravelPreferences {
  budget: Budget;
  interests: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  preferences?: TravelPreferences;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface TripRequest {
  destination: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  travelers: number;
  budget: Budget;
  interests: string[];
  notes?: string;
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  category: string;
  estimatedCost: number;
}

export interface DayPlan {
  day: number;
  date: string;
  title: string;
  activities: Activity[];
}

export interface Trip {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: Budget;
  interests: string[];
  notes?: string;
  days: DayPlan[];
  tips: string[];
  estimatedTotal: number;
  currency: string;
  createdAt: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  emoji: string;
  tags: string[];
  bestTime: string;
  avgDailyCost: number;
}
