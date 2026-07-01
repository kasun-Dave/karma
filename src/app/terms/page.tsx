import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { BackButton } from "@/components/layout/back-button";

export default function TermsPage() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <BackButton href="/" label="Home" />
      <BrandLogo href="/" size="lg" className="mt-2" />
      <h1 className="text-2xl font-medium mt-8 mb-4">Terms of Service</h1>
      <div className="text-muted-foreground space-y-4 text-sm">
        <p>WAY is a self-reflection and wellbeing platform, not a medical or therapeutic service.</p>
        <p>By using WAY, you agree that AI reflections are not diagnosis, treatment, or medical advice.</p>
        <p>Full terms placeholder — replace with legal review before production.</p>
      </div>
    </div>
  );
}
