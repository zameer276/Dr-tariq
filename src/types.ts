/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  reason: string;
  type: "in-person" | "teleconsult";
  status: "confirmed" | "pending";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface CardiacRisk {
  age: number;
  gender: "male" | "female";
  sbp: number; // Systolic Blood Pressure
  smoking: boolean;
  diabetes: boolean;
  totalChol: number; // Total Cholesterol (mg/dL)
  hdlChol: number; // HDL Cholesterol (mg/dL)
  activity: "sedentary" | "moderate" | "active";
}

export interface RiskEvaluation {
  score: number; // 1 to 100 percentage risk
  category: "Low" | "Borderline" | "Intermediate" | "High";
  description: string;
  recommendations: string[];
}
