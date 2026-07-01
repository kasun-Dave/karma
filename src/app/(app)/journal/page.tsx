"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Lock, Mic, Search, Calendar, Plus } from "lucide-react";
import { format } from "date-fns";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { JOURNAL_PROMPTS } from "@/lib/constants";
import { DEMO_JOURNAL } from "@/data/mock";
import { cn } from "@/lib/utils";

function JournalContent() {
  const searchParams = useSearchParams();
  const promptParam = searchParams.get("prompt");
  const [view, setView] = useState<"list" | "write">("list");
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState(promptParam ?? "");
  const [isPrivate, setIsPrivate] = useState(true);

  const filtered = DEMO_JOURNAL.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.content.toLowerCase().includes(search.toLowerCase())
  );

  if (view === "write") {
    return (
      <div className="space-y-4">
        <Input placeholder="Entry title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Textarea
          placeholder="Write freely..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="min-h-[200px]"
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} className="accent-primary" />
          <Lock className="h-3.5 w-3.5" /> Private entry
        </label>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setView("list")}>Cancel</Button>
          <Button onClick={() => setView("list")}>Save entry</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search entries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button onClick={() => setView("write")}><Plus className="h-4 w-4" /></Button>
      </div>

      <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-6">
        {JOURNAL_PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => { setContent(p); setView("write"); }}
            className="shrink-0 rounded-full border border-border px-3 py-1.5 text-xs hover:bg-muted"
          >
            {p.slice(0, 30)}...
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => (
          <Card key={entry.id} className="hover:border-primary/20 transition-colors cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-medium text-sm">{entry.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(entry.createdAt), "MMM d, yyyy")}
                  </p>
                </div>
                {entry.isPrivate && <Lock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />}
              </div>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{entry.content}</p>
              <div className="flex gap-1.5 mt-3">
                {entry.tags.map((t) => (
                  <Badge key={t} variant="outline">{t}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-sm font-medium flex items-center gap-2 mb-3">
          <Calendar className="h-4 w-4" /> Calendar view
        </h3>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "aspect-square rounded-lg flex items-center justify-center",
                [2, 5, 8, 12, 15, 20, 25].includes(i) ? "bg-primary/15 text-primary" : "text-muted-foreground"
              )}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      <Button variant="outline" size="sm" className="mt-4">
        <Mic className="h-4 w-4" /> Voice journal
      </Button>
    </>
  );
}

export default function JournalPage() {
  return (
    <BentoPageLayout
      title="Journal"
      description="Your private space for reflection."
      heroImage="glassesSmile"
      glassStat={String(DEMO_JOURNAL.length)}
      glassStatLabel="Private entries — yours alone"
      exploreHref="/journal"
      sideText="Write freely. No one else needs to see this."
    >
      <Suspense fallback={<div className="text-muted-foreground text-sm">Loading...</div>}>
        <JournalContent />
      </Suspense>
    </BentoPageLayout>
  );
}
