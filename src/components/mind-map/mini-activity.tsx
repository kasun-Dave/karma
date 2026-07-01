"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ActivityType } from "@/data/mind-map/types";

interface MiniActivityProps {
  type: ActivityType;
  title: string;
  instructions: string;
  completeLabel: string;
}

export function MiniActivity({ type, title, instructions, completeLabel }: MiniActivityProps) {
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();

  if (done) {
    return (
      <Card className="border-sage/30 bg-sage/5">
        <CardContent className="p-6 text-center text-sm">{completeLabel}</CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{instructions}</p>
        <ActivityBody type={type} reduceMotion={!!reduceMotion} onComplete={() => setDone(true)} />
      </CardContent>
    </Card>
  );
}

function ActivityBody({
  type,
  reduceMotion,
  onComplete,
}: {
  type: ActivityType;
  reduceMotion: boolean;
  onComplete: () => void;
}) {
  const [count, setCount] = useState(0);

  if (type === "breathing-orb" || type === "breathing-thoughts") {
    return (
      <div className="flex flex-col items-center gap-4 py-4">
        <motion.div
          className="h-24 w-24 rounded-full bg-primary/20 border border-primary/30"
          animate={reduceMotion ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="text-xs text-muted-foreground text-center">Breathe in as it grows, out as it softens.</p>
        <Button type="button" variant="outline" size="sm" onClick={onComplete}>Finish pause</Button>
      </div>
    );
  }

  if (type === "small-steps-garden") {
    const steps = ["Drink water", "Open a window", "Stretch gently", "Text someone kind"];
    return (
      <div className="flex flex-wrap gap-2">
        {steps.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="rounded-xl border border-border px-3 py-2 text-xs hover:border-primary/40 hover:bg-primary/5"
          >
            {s}
          </button>
        ))}
        <div className="w-full flex gap-1 mt-2 h-8 items-end">
          {Array.from({ length: Math.min(count, 6) }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: 8 + i * 4 }}
              className="w-3 rounded-t bg-sage/60"
            />
          ))}
        </div>
        {count > 0 && (
          <Button type="button" size="sm" className="w-full mt-2" onClick={onComplete}>Rest here</Button>
        )}
      </div>
    );
  }

  if (type === "focus-trail") {
    return (
      <div className="relative h-32 rounded-xl bg-muted/50 overflow-hidden">
        {[20, 50, 80].map((x, i) => (
          <motion.div
            key={i}
            className="absolute h-3 w-3 rounded-full bg-primary/60"
            animate={reduceMotion ? undefined : { left: [`${x}%`, `${(x + 30) % 90}%`, `${x}%`], top: ["30%", "60%", "40%"] }}
            transition={{ duration: 3 + i, repeat: Infinity }}
            style={{ left: `${x}%`, top: "40%" }}
          />
        ))}
        <Button type="button" variant="outline" size="sm" className="absolute bottom-2 right-2" onClick={onComplete}>
          Done
        </Button>
      </div>
    );
  }

  if (type === "thought-sorting") {
    const thoughts = ["Did I lock the door?", "They might be upset", "Just a passing idea"];
    return (
      <div className="space-y-2">
        {thoughts.map((t) => (
          <div key={t} className="flex gap-2">
            <span className="text-xs flex-1 rounded-lg bg-muted px-3 py-2">{t}</span>
            <Button type="button" size="sm" variant="outline" onClick={() => setCount((c) => c + 1)}>Release</Button>
          </div>
        ))}
        {count >= 2 && <Button type="button" size="sm" className="w-full" onClick={onComplete}>Complete</Button>}
      </div>
    );
  }

  if (type === "energy-balance") {
    return (
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-border p-3 space-y-2">
          <p className="font-medium">Giving</p>
          {["Work", "Caregiving"].map((l) => (
            <button key={l} type="button" className="block w-full text-left rounded-lg bg-muted px-2 py-1" onClick={() => setCount((c) => c + 1)}>{l}</button>
          ))}
        </div>
        <div className="rounded-xl border border-sage/30 p-3 space-y-2">
          <p className="font-medium">Restoring</p>
          {["Quiet", "Nature"].map((l) => (
            <button key={l} type="button" className="block w-full text-left rounded-lg bg-sage/10 px-2 py-1" onClick={() => setCount((c) => c + 1)}>{l}</button>
          ))}
        </div>
        {count >= 2 && <Button type="button" className="col-span-2" size="sm" onClick={onComplete}>Notice balance</Button>}
      </div>
    );
  }

  if (type === "memory-lantern") {
    return (
      <div className="text-center py-6">
        <motion.div
          className="mx-auto h-16 w-10 rounded-t-full bg-sand/40 border border-sand/60"
          animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <Button type="button" variant="outline" size="sm" className="mt-4" onClick={onComplete}>Light gently</Button>
      </div>
    );
  }

  // Default: grounding, safe-space, mood-waves, gentle-steps, sleep-rhythm
  return (
    <div className="space-y-3">
      <div className={cn("h-20 rounded-xl bg-gradient-to-r from-lavender/20 to-sage/20 flex items-center justify-center")}>
        <motion.span
          animate={reduceMotion ? undefined : { opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-2xl"
        >
          ✦
        </motion.span>
      </div>
      <Button type="button" variant="outline" size="sm" className="w-full" onClick={onComplete}>
        Complete gentle pause
      </Button>
    </div>
  );
}
