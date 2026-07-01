"use client";

import { Phone, MessageCircle, Heart } from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CRISIS_RESOURCES } from "@/lib/constants";

const resources = [
  {
    name: "Emergency Services (Sri Lanka)",
    number: "119",
    description: "For immediate life-threatening emergencies.",
  },
  {
    name: "Sumithrayo",
    number: "011 269 6666",
    description: "24-hour emotional support helpline in Sri Lanka.",
  },
  {
    name: "1990 Suwa Seriya",
    number: "1990",
    description: "Government ambulance and emergency medical service.",
  },
];

export default function CrisisPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <BrandLogo href="/" className="inline-block" />
        </div>

        <Card className="border-sand/40">
          <CardContent className="p-6 space-y-6 text-center">
            <Heart className="h-10 w-10 text-primary mx-auto" />
            <h1 className="text-xl font-medium">{CRISIS_RESOURCES.title}</h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you are in immediate danger, please contact local emergency services,
              a trusted person nearby, or a qualified crisis service. You are not alone.
            </p>
            <p className="text-xs text-muted-foreground italic">
              WAY cannot provide clinical diagnosis or emergency intervention.
              This is not medical advice.
            </p>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {resources.map((r) => (
            <Card key={r.name}>
              <CardContent className="p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-sm">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.description}</p>
                </div>
                <a href={`tel:${r.number.replace(/\s/g, "")}`} className={buttonVariants({ size: "sm" })}>
                  <Phone className="h-4 w-4" /> {r.number}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="p-4 text-center space-y-3">
            <MessageCircle className="h-6 w-6 text-primary mx-auto" />
            <p className="text-sm">Reach out to someone you trust nearby.</p>
            <p className="text-xs text-muted-foreground">
              Sometimes the bravest step is telling one person how you feel.
            </p>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2">
          <ButtonLink href="/consult" className="w-full">Find a professional</ButtonLink>
          <ButtonLink href="/home" variant="outline" className="w-full">Return to WAY</ButtonLink>
        </div>
      </div>
    </div>
  );
}
