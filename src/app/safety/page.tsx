import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { BackButton } from "@/components/layout/back-button";
import { CRISIS_RESOURCES } from "@/lib/constants";

export default function SafetyPage() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <BackButton href="/" label="Home" />
      <BrandLogo href="/" size="lg" className="mt-2" />
      <h1 className="text-2xl font-medium mt-8 mb-4">Safety</h1>
      <div className="text-muted-foreground space-y-4 text-sm">
        <p>{CRISIS_RESOURCES.message}</p>
        <p>WAY monitors for safety signals and will show crisis resources when appropriate. We never diagnose or provide emergency intervention.</p>
        <Link href="/crisis" className="text-primary hover:underline">Emergency support resources →</Link>
      </div>
    </div>
  );
}
