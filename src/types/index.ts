export type UserRole = "user" | "professional" | "admin";

export type Language = "en" | "si" | "hi";

export type SupportStyle =
  | "meditation"
  | "journaling"
  | "small_actions"
  | "learning"
  | "consultation"
  | "mixed";

export type EmotionChip =
  | "calm"
  | "heavy"
  | "anxious"
  | "tired"
  | "hopeful"
  | "restless"
  | "numb"
  | "grateful";

export type NeedOption =
  | "calm"
  | "clarity"
  | "motivation"
  | "comfort"
  | "connection"
  | "rest";

export type MindCompassCategory =
  | "emotional_load"
  | "rest_energy"
  | "focus"
  | "relationships"
  | "habits"
  | "meaning"
  | "physical"
  | "self_awareness";

export type SafetyLevel = "none" | "elevated" | "crisis";

export interface Profile {
  id: string;
  preferredName: string;
  language: Language;
  supportStyle: SupportStyle;
  onboardingComplete: boolean;
  role: UserRole;
}

export interface DailyCheckin {
  id: string;
  userId: string;
  emotions: EmotionChip[];
  energy: number;
  stress: number;
  sleepQuality: number;
  connection: number;
  reflection?: string;
  need?: NeedOption;
  createdAt: string;
}

export interface Meditation {
  id: string;
  title: string;
  titleSi?: string;
  duration: number;
  category: string;
  purpose: string;
  narrator: string;
  artwork: string;
  transcript: string;
  language: Language;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  mood?: EmotionChip;
  tags: string[];
  isPrivate: boolean;
  createdAt: string;
}

export interface Professional {
  id: string;
  name: string;
  type: string;
  credentials: string[];
  bio: string;
  languages: Language[];
  city: string;
  online: boolean;
  inPerson: boolean;
  specialties: string[];
  priceRange: string;
  verified: boolean;
  rating: number;
  sessionDuration: number;
  price: number;
}

export interface MindCompassSnapshot {
  category: MindCompassCategory;
  trend: number[];
  confidence: "emerging" | "building" | "clearer";
  reflection: string;
  evidence: string[];
  microExperiment: string;
}

export interface SafetyFlag {
  id: string;
  userId: string;
  level: SafetyLevel;
  trigger: string;
  createdAt: string;
  reviewed: boolean;
}
