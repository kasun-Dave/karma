"use client";

import { useParams } from "next/navigation";
import { MapPin, Globe, Star, BadgeCheck, Calendar } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_PROFESSIONALS } from "@/data/mock";

export default function ProfessionalProfilePage() {
  const params = useParams();
  const pro = DEMO_PROFESSIONALS.find((p) => p.id === params.id);

  if (!pro) {
    return (
      <main className="px-4 lg:px-8 py-8 max-w-2xl mx-auto">
        <PageHeader title="Professional not found" backHref="/consult" />
      </main>
    );
  }

  const slots = ["Mon 10:00", "Mon 14:00", "Tue 11:00", "Wed 09:00", "Thu 15:00"];

  return (
    <main className="px-4 lg:px-8 py-8 max-w-2xl mx-auto space-y-6">
      <PageHeader title={pro.name} description={pro.type} backHref="/consult" />

      <div className="flex gap-4 items-start">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary/20 to-lavender/20 flex items-center justify-center text-2xl font-display shrink-0">
          {pro.name.charAt(0)}
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            {pro.verified && (
              <Badge variant="verified" className="gap-1">
                <BadgeCheck className="h-3 w-3" /> Verified
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{pro.city}</span>
            {pro.online && <span className="flex items-center gap-1"><Globe className="h-3.5 w-3.5" />Online</span>}
            <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" />{pro.rating}</span>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Credentials</p>
            <ul className="text-sm space-y-1">
              {pro.credentials.map((c) => <li key={c}>· {c}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">About</p>
            <p className="text-sm">{pro.bio}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Languages</p>
            <div className="flex gap-2">
              {pro.languages.map((l) => (
                <Badge key={l} variant="outline">{l === "en" ? "English" : "සිංහල"}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Specialties</p>
            <div className="flex flex-wrap gap-1">
              {pro.specialties.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <p className="text-sm font-medium flex items-center gap-2 mb-3">
            <Calendar className="h-4 w-4" /> Availability
          </p>
          <div className="flex flex-wrap gap-2">
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                className="rounded-xl border border-border px-3 py-2 text-xs hover:border-primary hover:bg-primary/5 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between rounded-xl bg-muted p-4">
        <div>
          <p className="font-medium">LKR {pro.price.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">{pro.sessionDuration} minute session</p>
        </div>
        <Button>Book session</Button>
      </div>
    </main>
  );
}
