export interface HealthData {
  heartRate: number;
  spo2: number;
  temperature: number;
  gsr: number;
  motionMagnitude: number;
  latitude: number;
  longitude: number;
  riskScore: number;
  timestamp: string;
}

export type UserRole = 'patient' | 'doctor';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

export interface ThingSpeakConfig {
  channelId: string;
  apiKey: string;
  isOnline: boolean;
}
