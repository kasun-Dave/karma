"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Clock } from "lucide-react";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { MEDITATION_CATEGORIES } from "@/lib/constants";
import { DEMO_MEDITATIONS } from "@/data/mock";
import { useLocale } from "@/components/providers/locale-provider";

const artworkClasses: Record<string, string> = {
  "gradient-sage": "from-sage/30 to-sage/10",
  "gradient-lavender": "from-lavender/30 to-lavender/10",
  "gradient-blue": "from-muted-blue/30 to-muted-blue/10",
  "gradient-sand": "from-sand/30 to-sand/10",
};

export default function MeditatePage() {
  const [category, setCategory] = useState<string | null>(null);
  const { t } = useLocale();
  const filtered = category
    ? DEMO_MEDITATIONS.filter((m) => m.category === category)
    : DEMO_MEDITATIONS;

  return (
    <BentoPageLayout
      title={t.nav.meditate}
      description={t.microcopy.lighterMinutes}
      heroImage="forestSmile"
      glassStat={String(DEMO_MEDITATIONS.length)}
      glassStatLabel="Guided sessions to choose from"
      exploreHref="/meditate"
      sideText={t.microcopy.noPressure}
    >
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          <button
            type="button"
            onClick={() => setCategory(null)}
            className={cn(
              "shrink-0 rounded-full px-4 py-2 text-xs border",
              !category ? "border-primary bg-primary/10" : "border-border"
            )}
          >
            All
          </button>
          {MEDITATION_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs border whitespace-nowrap",
                category === c ? "border-primary bg-primary/10" : "border-border"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <Link key={m.id} href={`/meditate/${m.id}`}>
              <Card className="overflow-hidden hover:border-primary/30 transition-colors h-full">
                <div className={cn("h-24 bg-gradient-to-br", artworkClasses[m.artwork] ?? "from-muted to-muted/50")} />
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-sm">{m.title}</h3>
                    <button type="button" className="text-muted-foreground hover:text-primary" onClick={(e) => e.preventDefault()}>
                      <Heart className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.purpose}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{m.duration} min</span>
                    <span>{m.narrator}</span>
                    {m.language === "si" && <Badge variant="secondary">සිංහල</Badge>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
    </BentoPageLayout>
  );
}
