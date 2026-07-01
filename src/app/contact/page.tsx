import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { BackButton } from "@/components/layout/back-button";

export default function ContactPage() {
  return (
    <div className="min-h-screen px-6 py-16 max-w-2xl mx-auto">
      <BackButton href="/" label="Home" />
      <BrandLogo href="/" size="lg" className="mt-2" />
      <h1 className="text-2xl font-medium mt-8 mb-4">Contact</h1>
      <div className="text-muted-foreground space-y-4 text-sm">
        <p>Email: hello@way.lk (placeholder)</p>
        <p>For emergency support, please visit our <Link href="/crisis" className="text-primary hover:underline">crisis resources page</Link>.</p>
      </div>
    </div>
  );
}
