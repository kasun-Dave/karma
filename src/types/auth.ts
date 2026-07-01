export interface AppleTrackerMetrics {
  sleep: boolean;
  steps: boolean;
  heartRate: boolean;
  mindfulMinutes: boolean;
  activityRings: boolean;
}

export interface AppleConnection {
  connected: boolean;
  provider: "apple";
  appleIdHint?: string;
  connectedAt?: string;
  lastSyncAt?: string;
  metrics: AppleTrackerMetrics;
  healthKitNote?: string;
}

export interface AuthUser {
  id: string;
  email?: string;
  provider: "email" | "apple" | "google" | "demo";
  name?: string;
}

export const DEFAULT_APPLE_METRICS: AppleTrackerMetrics = {
  sleep: true,
  steps: false,
  heartRate: false,
  mindfulMinutes: true,
  activityRings: true,
};

export const APPLE_STORAGE_KEY = "way-apple-connection";
export const AUTH_STORAGE_KEY = "way-auth-user";
