import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { wellbeingAssistant } from "@/services/wellbeing-assistant";

const checkinSchema = z.object({
  emotions: z.array(z.string()),
  stress: z.number().min(1).max(10),
  need: z.string().optional(),
  reflection: z.string().optional(),
});

const rateLimitMap = new Map<string, { count: number; reset: number }>();
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.reset) {
    rateLimitMap.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT) return false;
  entry.count++;
  return true;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = checkinSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }

    const result = await wellbeingAssistant.generateCheckinReflection(parsed.data);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const action = request.nextUrl.searchParams.get("action");

  switch (action) {
    case "patterns":
      return NextResponse.json(await wellbeingAssistant.summarizePatterns());
    case "journal-prompt": {
      const mood = request.nextUrl.searchParams.get("mood") ?? undefined;
      return NextResponse.json({ prompt: await wellbeingAssistant.generateJournalPrompt(mood) });
    }
    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
