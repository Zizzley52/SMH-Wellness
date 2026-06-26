/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ConsultationProfile {
  name: string;
  age: number;
  gender: string;
  weightKg: number;
  heightFt: number;
  heightIn: number;
  goals: string[];
  symptoms: string[];
  otherSymptoms?: string; // For adding custom symptoms
  medications: { name: string; frequency: string }[];
  underlyingConditions: string[];
  otherConditions?: string; // For adding custom conditions
  lifestyleDetails: string[];
  bloodPressure?: string;
  notes: string;
  timestamp?: string;
}

export interface ConsultationResult {
  clinicalSummary: string;
  educationalInsights: string;
  actionableLifestyleHabits: string[];
  recommendations: {
    category: string;
    reasons: string[];
    productIds: string[];
  }[];
  foodsToAvoid: string[];
  healthyFoods?: string[];
  customDisclaimer: string;
  isFallback?: boolean;
  // Risk assessment categories
  cardiovascularRisk: "Low" | "Moderate" | "High";
  metabolicRisk: "Low" | "Moderate" | "High";
  recoveryScore: "Low" | "Moderate" | "High";
  wellnessScore: number;
}

export interface DailyLog {
  waterGlasses: number; // glasses (goal: 8)
  supplementsChecked: { [productId: string]: boolean };
  symptomSeverity: { [symptom: string]: number }; // scale 0-10
  sleepHours: number;
  exerciseMinutes: number;
  date: string; // YYYY-MM-DD
}

export interface HealthReminder {
  id: string;
  title: string;
  time: string; // 'HH:MM'
  productName: string;
  active: boolean;
  frequency: "Daily" | "Weekly" | "Specific Meals";
}
