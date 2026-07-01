"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signInWithApple } from "@/services/auth-service";
import { cn } from "@/lib/utils";

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("h-4 w-4 fill-current", className)} aria-hidden>
      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

interface AppleSignInButtonProps {
  label?: string;
  next?: string;
  className?: string;
  variant?: "dark" | "outline";
}

export function AppleSignInButton({
  label = "Continue with Apple",
  next = "/onboarding",
  className,
  variant = "dark",
}: AppleSignInButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    const result = await signInWithApple(next);
    if (!result.ok && result.error) {
      setError(result.error);
      setLoading(false);
    }
    // OAuth redirect or demo redirect — keep loading state
  };

  return (
    <div className={className}>
      <Button
        type="button"
        variant={variant === "outline" ? "outline" : "default"}
        className={cn(
          "w-full gap-2",
          variant === "dark" && "bg-black text-white hover:bg-black/90 border-black"
        )}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <AppleLogo />}
        {label}
      </Button>
      {error && <p className="text-xs text-destructive mt-2 text-center">{error}</p>}
    </div>
  );
}
