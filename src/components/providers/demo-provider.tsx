"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { DEMO_PROFILE } from "@/data/mock";
import type { Profile } from "@/types";

interface DemoContextValue {
  profile: Profile;
  isDemo: boolean;
  setProfile: (profile: Profile) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile>(DEMO_PROFILE);
  const [isDemo] = useState(true);

  const updateProfile = useCallback((p: Profile) => setProfile(p), []);

  return (
    <DemoContext.Provider value={{ profile, isDemo, setProfile: updateProfile }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
