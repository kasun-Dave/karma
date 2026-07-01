"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { DEMO_MEDITATIONS } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function MeditationPlayerPage() {
  const params = useParams();
  const id = params.id as string;
  const meditation = DEMO_MEDITATIONS.find((m) => m.id === id);

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [soundscape, setSoundscape] = useState(true);
  const [postMood, setPostMood] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setPlaying(false);
          setCompleted(true);
          return 100;
        }
        return p + 0.5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [playing]);

  if (!meditation) {
    return (
      <main className="px-4 lg:px-8 py-8 max-w-lg mx-auto">
        <PageHeader title="Meditation not found" backHref="/meditate" />
      </main>
    );
  }

  if (completed && postMood === null) {
    return (
      <main className="px-4 lg:px-8 py-8 max-w-md mx-auto">
        <PageHeader title="Session complete" description="A pause is still progress." backHref="/meditate" />
        <Card>
          <CardContent className="p-6 space-y-4 text-center">
            <p className="text-lg font-medium">How do you feel now?</p>
            <Slider label="Overall feeling" value={5} onChange={setPostMood} lowLabel="Same" highLabel="Lighter" />
            <Button className="w-full" onClick={() => setPostMood(5)}>Done</Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="px-4 lg:px-8 py-8 max-w-lg mx-auto space-y-6">
      <PageHeader title={meditation.title} description={meditation.purpose} backHref="/meditate" />

      <div className={cn("h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-lavender/20 flex items-center justify-center")}>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
        >
          {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
        </button>
      </div>

      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>{Math.floor((progress / 100) * meditation.duration)} min</span>
          <span>{meditation.duration} min</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => setSoundscape(!soundscape)}>
          {soundscape ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          Soundscape {soundscape ? "on" : "off"}
        </Button>
        <span className="text-xs text-muted-foreground">{meditation.narrator}</span>
      </div>

      <Card>
        <CardContent className="p-4">
          <p className="text-xs font-medium text-muted-foreground mb-2">Transcript</p>
          <p className="text-sm leading-relaxed">{meditation.transcript}</p>
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center italic">
        Audio placeholder — connect real files when ready.
      </p>
    </main>
  );
}
