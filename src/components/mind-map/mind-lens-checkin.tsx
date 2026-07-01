"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { MindMapTopicContent } from "@/data/mind-map/types";

export function MindLensCheckin({
  mindLens,
  progressLabel,
}: {
  mindLens: MindMapTopicContent["mindLens"];
  progressLabel: string;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const [resultAvg, setResultAvg] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const questions = mindLens.questions;
  const q = questions[step];
  const progress = progressLabel
    .replace("{current}", String(step + 1))
    .replace("{total}", String(questions.length));

  const submit = () => {
    const vals = questions.map((q) => answers[q.id] ?? 5);
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    setResultAvg(avg);
    setDone(true);
  };

  const resultKey =
    resultAvg === null ? "gentle" : resultAvg >= 6 ? "elevated" : resultAvg >= 4 ? "moderate" : "gentle";

  if (done) {
    return (
      <Card className="border-primary/20">
        <CardContent className="p-6 space-y-4">
          <p className="text-lg">{mindLens.results[resultKey as keyof typeof mindLens.results]}</p>
          <p className="text-xs text-muted-foreground italic">{mindLens.disclaimer}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="font-medium text-lg">{mindLens.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{progress}</p>
          <div className="h-1 rounded-full bg-muted mt-3 overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.3 }}
            />
          </div>
        </div>

        {q.type === "slider" && (
          <Slider
            label={q.prompt}
            value={answers[q.id] ?? 5}
            onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
            lowLabel={q.lowLabel}
            highLabel={q.highLabel}
          />
        )}

        {q.type === "emoji" && q.emojis && (
          <div className="space-y-3">
            <p className="text-sm font-medium">{q.prompt}</p>
            <div className="grid grid-cols-2 gap-2">
              {q.emojis.map((e) => (
                <button
                  key={e.value}
                  type="button"
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: e.value }))}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors",
                    answers[q.id] === e.value
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <span className="text-2xl">{e.symbol}</span>
                  <span className="block text-xs mt-1 text-muted-foreground">{e.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between gap-2">
          <Button
            type="button"
            variant="ghost"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
          >
            ←
          </Button>
          {step < questions.length - 1 ? (
            <Button type="button" onClick={() => setStep((s) => s + 1)}>
              →
            </Button>
          ) : (
            <Button type="button" onClick={submit}>
              {mindLens.submitLabel}
            </Button>
          )}
        </div>

        <p className="text-xs text-muted-foreground">{mindLens.disclaimer}</p>
      </CardContent>
    </Card>
  );
}
