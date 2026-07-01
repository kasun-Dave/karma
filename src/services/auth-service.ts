import { createClient } from "@/lib/supabase/client";
import type { AuthUser } from "@/types/auth";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  return Boolean(url && key && !url.includes("your-project") && key !== "your-anon-key");
}

function getRedirectUrl(next = "/onboarding"): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? (typeof window !== "undefined" ? window.location.origin : "");
  return `${base}/auth/callback?next=${encodeURIComponent(next)}`;
}

export async function signInWithApple(next = "/onboarding"): Promise<{ ok: boolean; demo?: boolean; error?: string }> {
  if (isSupabaseConfigured()) {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "apple",
      options: {
        redirectTo: getRedirectUrl(next),
        scopes: "name email",
      },
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  // Demo mode — simulate Apple sign-in locally
  const demoUser: AuthUser = {
    id: `apple-demo-${Date.now()}`,
    email: "user@privaterelay.appleid.com",
    provider: "apple",
    name: "Apple User",
  };
  localStorage.setItem("way-auth-user", JSON.stringify(demoUser));
  window.location.href = next;
  return { ok: true, demo: true };
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = createClient();
    await supabase.auth.signOut();
  }
  localStorage.removeItem("way-auth-user");
  localStorage.removeItem("way-apple-connection");
}

export function getDemoAuthUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("way-auth-user");
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export const DEMO_LOGIN = {
  email: "demo@way.app",
  password: "demo",
} as const;

export function signInAsDemo(next = "/home"): void {
  const demoUser: AuthUser = {
    id: "demo-user",
    email: DEMO_LOGIN.email,
    provider: "demo",
    name: "Demo User",
  };
  localStorage.setItem("way-auth-user", JSON.stringify(demoUser));
  window.location.href = next;
}
