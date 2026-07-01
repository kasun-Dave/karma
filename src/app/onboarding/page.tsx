"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/providers/locale-provider";
import type { Locale } from "@/lib/i18n";
import { ONBOARDING_REASONS } from "@/lib/constants";

const STEPS = 6;

const supportStyles = [
  { id: "meditation", label: "Meditation" },
  { id: "journaling", label: "Journaling" },
  { id: "small_actions", label: "Small actions" },
  { id: "learning", label: "Learning" },
  { id: "consultation", label: "Consultation" },
  { id: "mixed", label: "A mix of everything" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { t, locale, setLocale } = useLocale();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<Locale>(locale);
  const [reasons, setReasons] = useState<string[]>([]);
  const [mood, setMood] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [supportStyle, setSupportStyle] = useState("");
  const [shareJournal, setShareJournal] = useState(true);
  const [done, setDone] = useState(false);

  const toggleReason = (id: string) => {
    setReasons((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const goBack = () => {
    if (step === 0) router.push("/signup");
    else setStep(step - 1);
  };

  const next = () => {
    if (step < STEPS - 1) setStep(step + 1);
    else setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center p-8 shadow-lg">
            <CardContent className="space-y-6 pt-6">
              <div className="text-4xl">🌿</div>
              <h1 className="font-display text-2xl">{t.microcopy.welcomeCard}</h1>
              <p className="text-muted-foreground text-sm">
                Welcome{name ? `, ${name}` : ""}. Your private space is ready.
              </p>
              <Button className="w-full" onClick={() => router.push("/home")}>
                Enter WAY
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <BrandLogo href="/" className="inline-block" />
          <div className="flex gap-1.5 justify-center mt-4">
            {Array.from({ length: STEPS }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1 rounded-full transition-all",
                  i <= step ? "w-8 bg-primary" : "w-4 bg-muted"
                )}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardContent className="p-6 space-y-6">
                {step === 0 && (
                  <>
                    <h2 className="text-lg font-medium">What should we call you?</h2>
                    <div className="space-y-2">
                      <Label htmlFor="name">Preferred name</Label>
                      <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2 className="text-lg font-medium">{t.pages.language}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(
                        [
                          { id: "en" as const, label: t.language.en },
                          { id: "si" as const, label: t.language.si },
                          { id: "hi" as const, label: t.language.hi },
                        ] as const
                      ).map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => {
                            setLanguage(l.id);
                            setLocale(l.id);
                          }}
                          className={cn(
                            "rounded-xl border p-4 text-sm transition-colors",
                            language === l.id ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                          )}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <h2 className="text-lg font-medium">What brings you here?</h2>
                    <p className="text-sm text-muted-foreground">Select all that resonate.</p>
                    <div className="flex flex-wrap gap-2">
                      {ONBOARDING_REASONS.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => toggleReason(r.id)}
                          className={cn(
                            "rounded-full px-4 py-2 text-sm border transition-colors",
                            reasons.includes(r.id)
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border hover:bg-muted"
                          )}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2 className="text-lg font-medium">How have recent days felt?</h2>
                    <p className="text-sm text-muted-foreground">Simple sliders, not clinical scales.</p>
                    <Slider label="Overall mood" value={mood} onChange={setMood} lowLabel="Heavy" highLabel="Light" />
                    <Slider label="Energy" value={energy} onChange={setEnergy} lowLabel="Low" highLabel="High" />
                  </>
                )}

                {step === 4 && (
                  <>
                    <h2 className="text-lg font-medium">Preferred support style</h2>
                    <div className="space-y-2">
                      {supportStyles.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSupportStyle(s.id)}
                          className={cn(
                            "w-full rounded-xl border p-4 text-sm text-left transition-colors",
                            supportStyle === s.id ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                          )}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 5 && (
                  <>
                    <h2 className="text-lg font-medium">Privacy preferences</h2>
                    <div className="space-y-4 text-sm">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={shareJournal} onChange={(e) => setShareJournal(e.target.checked)} className="mt-1 accent-primary" />
                        <span>Store journal entries privately in my account</span>
                      </label>
                      <p className="text-muted-foreground">{t.microcopy.privateSpace}</p>
                    </div>
                  </>
                )}

                <div className="flex justify-between pt-2">
                  <Button variant="ghost" onClick={goBack}>
                    Back
                  </Button>
                  <Button onClick={next}>
                    {step === STEPS - 1 ? "Finish" : "Continue"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
