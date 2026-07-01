import { BrandLogo } from "@/components/layout/brand-logo";
import { BackButton } from "@/components/layout/back-button";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <BackButton href="/" label="Home" />
      <BrandLogo href="/" size="lg" className="mt-2" />
      <h1 className="text-2xl font-medium mt-8 mb-4">Privacy Policy</h1>
      <div className="prose prose-sm text-muted-foreground space-y-4">
        <p>Your data is private by default. You control what is stored, exported, or deleted.</p>
        <p>WAY does not sell personal data. Journal entries are never public. AI reflections are not diagnosis or therapy.</p>
        <p>Full privacy policy placeholder — replace with legal review before production.</p>
      </div>
    </div>
  );
}
