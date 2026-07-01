"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Globe, Star, BadgeCheck, Filter } from "lucide-react";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { SRI_LANKA_CITIES } from "@/lib/constants";
import { DEMO_PROFESSIONALS } from "@/data/mock";
import { useLocale } from "@/components/providers/locale-provider";

const TYPES = ["All", "Therapist", "Counselor", "Psychologist", "Meditation Teacher", "Life Coach"];

export default function ConsultPage() {
  const { t } = useLocale();
  const [city, setCity] = useState<string | null>(null);
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = DEMO_PROFESSIONALS.filter((p) => {
    if (city && city !== "Online nationwide" && p.city !== city && !(city === "Online nationwide" && p.online)) return false;
    if (type !== "All" && p.type !== type) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.specialties.some((s) => s.toLowerCase().includes(search.toLowerCase()))) return false;
    return true;
  });

  return (
    <BentoPageLayout
      title={t.nav.consult}
      description="Find verified professionals when you choose to reach out. The choice is always yours."
      heroImage="cafeSriLanka"
      glassStat={String(DEMO_PROFESSIONALS.length)}
      glassStatLabel="Verified professionals across Sri Lanka"
      exploreHref="/consult"
      sideText="Online and in-person options — your pace, your choice."
    >
        <div className="flex gap-2">
          <Input placeholder="Search by name or specialty..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <Button variant="outline" size="icon" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        {showFilters && (
          <Card>
            <CardContent className="p-4 space-y-4">
              <div>
                <p className="text-xs font-medium mb-2">Location</p>
                <div className="flex flex-wrap gap-2">
                  {SRI_LANKA_CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(city === c ? null : c)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs border",
                        city === c ? "border-primary bg-primary/10" : "border-border"
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium mb-2">Type</p>
                <div className="flex flex-wrap gap-2">
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs border",
                        type === t ? "border-primary bg-primary/10" : "border-border"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {filtered.map((p) => (
            <Link key={p.id} href={`/consult/${p.id}`}>
              <Card className="hover:border-primary/30 transition-colors">
                <CardContent className="p-4 flex gap-4">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-lavender/20 shrink-0 flex items-center justify-center text-lg font-display">
                    {p.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium">{p.name}</h3>
                      {p.verified && (
                        <Badge variant="verified" className="gap-1">
                          <BadgeCheck className="h-3 w-3" /> Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{p.type}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{p.city}</span>
                      {p.online && <span className="flex items-center gap-1"><Globe className="h-3 w-3" />Online</span>}
                      <span className="flex items-center gap-1"><Star className="h-3 w-3" />{p.rating}</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {p.specialties.slice(0, 3).map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-medium">LKR {p.price.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{p.sessionDuration} min</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
    </BentoPageLayout>
  );
}
