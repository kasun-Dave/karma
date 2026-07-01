"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mic, MicOff } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ButtonLink } from "@/components/ui/button-link";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { EMOTION_CHIPS, NEED_OPTIONS } from "@/lib/constants";
import { wellbeingAssistant } from "@/services/wellbeing-assistant";
import type { CheckinReflection } from "@/services/wellbeing-assistant";

const BODY_SENSATIONS = ["Head tension", "Chest tightness", "Stomach knots", "Shoulder pain", "Fatigue", "Restlessness"];

export default function CheckInPage() {
  const router = useRouter();
  const [emotions, setEmotions] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");
  const [recording, setRecording] = useState(false);
  const [sensations, setSensations] = useState<string[]>([]);
  const [energy, setEnergy] = useState(5);
  const [stress, setStress] = useState(5);
  const [sleep, setSleep] = useState(5);
  const [connection, setConnection] = useState(5);
  const [need, setNeed] = useState("");
  const [response, setResponse] = useState<CheckinReflection | null>(null);
  const [loading, setLoading] = useState(false);

  const toggle = (arr: string[], set: (v: string[]) => void, val: string) => {
    set(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);
  };

  const submit = async () => {
    setLoading(true);
    const result = await wellbeingAssistant.generateCheckinReflection({
      emotions,
      stress,
      need,
      reflection,
    });
    setResponse(result);
    setLoading(false);
    if (result.safetyLevel === "crisis") {
      router.push("/crisis");
    }
  };

  if (response && response.safetyLevel !== "crisis") {
    return (
      <main className="px-4 lg:px-8 py-8 max-w-lg mx-auto">
        <PageHeader title="Check-in complete" backHref="/home" />
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <CardContent className="p-6 space-y-4">
                <p className="text-lg">{response.acknowledgement}</p>
                <p className="text-muted-foreground">{response.suggestion}</p>
                {response.activity && (
                  <ButtonLink href={response.activity.href} variant="outline" className="w-full">
                    {response.activity.label}
                  </ButtonLink>
                )}
                {response.suggestProfessional && (
                  <div className="rounded-xl bg-muted p-4 text-sm">
                    <p>This pattern may be worth discussing with a qualified professional.</p>
                    <Link href="/consult" className="text-primary hover:underline mt-2 inline-block">
                      Explore verified professionals →
                    </Link>
                  </div>
                )}
                <ButtonLink href="/home" className="w-full">Return home</ButtonLink>
              </CardContent>
            </Card>
          </motion.div>
      </main>
    );
  }

  return (
    <main className="px-4 lg:px-8 py-8 max-w-lg mx-auto space-y-6">
      <PageHeader title="Daily check-in" description="How are you arriving today?" />
        <section>
          <h2 className="font-medium mb-3">How are you feeling?</h2>
          <div className="flex flex-wrap gap-2">
            {EMOTION_CHIPS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => toggle(emotions, setEmotions, e.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm border transition-colors",
                  emotions.includes(e.id) ? e.color + " border-transparent" : "border-border hover:bg-muted"
                )}
              >
                {e.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-medium mb-3">Optional reflection</h2>
          <Textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="What's on your mind? You are in control of what you share."
          />
          <Button
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => setRecording(!recording)}
          >
            {recording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {recording ? "Stop recording" : "Voice note"}
          </Button>
        </section>

        <section>
          <h2 className="font-medium mb-3">Body sensations</h2>
          <div className="flex flex-wrap gap-2">
            {BODY_SENSATIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggle(sensations, setSensations, s)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs border",
                  sensations.includes(s) ? "border-primary bg-primary/10" : "border-border"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <Slider label="Energy" value={energy} onChange={setEnergy} lowLabel="Low" highLabel="High" />
          <Slider label="Stress" value={stress} onChange={setStress} lowLabel="Calm" highLabel="High" />
          <Slider label="Sleep quality" value={sleep} onChange={setSleep} lowLabel="Poor" highLabel="Restful" />
          <Slider label="Connection" value={connection} onChange={setConnection} lowLabel="Alone" highLabel="Connected" />
        </section>

        <section>
          <h2 className="font-medium mb-3">What do you need most right now?</h2>
          <div className="grid grid-cols-2 gap-2">
            {NEED_OPTIONS.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setNeed(n.id)}
                className={cn(
                  "rounded-xl border p-3 text-sm",
                  need === n.id ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                )}
              >
                {n.label}
              </button>
            ))}
          </div>
        </section>

        <Button className="w-full" onClick={submit} disabled={loading}>
          {loading ? "Reflecting..." : "Complete check-in"}
        </Button>
    </main>
  );
}
