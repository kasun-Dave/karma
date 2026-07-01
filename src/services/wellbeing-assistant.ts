import type { SafetyLevel } from "@/types";

export interface CheckinReflection {
  acknowledgement: string;
  suggestion: string;
  activity?: { type: "meditation" | "journal"; label: string; href: string };
  suggestProfessional: boolean;
  safetyLevel: SafetyLevel;
}

export interface SafetyAssessment {
  level: SafetyLevel;
  triggers: string[];
  shouldShowCrisisUI: boolean;
}

export interface PatternSummary {
  title: string;
  reflection: string;
  confidence: "emerging" | "building" | "clearer";
}

const CRISIS_KEYWORDS = [
  "kill myself",
  "end my life",
  "want to die",
  "suicide",
  "self harm",
  "hurt myself",
  "no reason to live",
  "better off dead",
];

const ELEVATED_KEYWORDS = [
  "hopeless",
  "can't go on",
  "nothing matters",
  "give up",
  "worthless",
  "no one cares",
];

function containsKeyword(text: string, keywords: string[]): string[] {
  const lower = text.toLowerCase();
  return keywords.filter((k) => lower.includes(k));
}

export class WellbeingAssistantService {
  async assessSafetySignals(text: string): Promise<SafetyAssessment> {
    const crisisTriggers = containsKeyword(text, CRISIS_KEYWORDS);
    if (crisisTriggers.length > 0) {
      return {
        level: "crisis",
        triggers: crisisTriggers,
        shouldShowCrisisUI: true,
      };
    }

    const elevatedTriggers = containsKeyword(text, ELEVATED_KEYWORDS);
    if (elevatedTriggers.length > 0) {
      return {
        level: "elevated",
        triggers: elevatedTriggers,
        shouldShowCrisisUI: false,
      };
    }

    return { level: "none", triggers: [], shouldShowCrisisUI: false };
  }

  async generateCheckinReflection(input: {
    emotions: string[];
    stress: number;
    need?: string;
    reflection?: string;
  }): Promise<CheckinReflection> {
    if (input.reflection) {
      const safety = await this.assessSafetySignals(input.reflection);
      if (safety.shouldShowCrisisUI) {
        return {
          acknowledgement: "You deserve immediate support.",
          suggestion:
            "What you shared suggests you may be going through something very difficult right now. Please consider reaching out to someone you trust or a crisis service.",
          suggestProfessional: true,
          safetyLevel: "crisis",
        };
      }
    }

    const heavy = input.emotions.includes("heavy") || input.emotions.includes("anxious");
    const tired = input.emotions.includes("tired");

    let acknowledgement = "Thank you for checking in. Noticing how you feel is a meaningful step.";
    if (heavy && input.stress >= 6) {
      acknowledgement = "You seem to have been carrying a lot lately.";
    } else if (tired) {
      acknowledgement = "It sounds like rest might be what your body is asking for.";
    }

    const suggestions: Record<string, string> = {
      calm: "Would a two-minute reset help right now?",
      clarity: "A brief journaling prompt might help untangle your thoughts.",
      motivation: "Sometimes the smallest action — even making tea — can shift the day.",
      comfort: "You do not need to solve everything today.",
      connection: "Reaching out to one person, even briefly, can make a difference.",
      rest: "Your body may be asking for permission to slow down.",
    };

    return {
      acknowledgement,
      suggestion:
        suggestions[input.need ?? "calm"] ??
        "Let's make the next few minutes lighter.",
      activity: heavy
        ? {
            type: "meditation",
            label: "Try a 2-minute reset",
            href: "/meditate/m1",
          }
        : {
            type: "journal",
            label: "Write for two minutes",
            href: "/journal?prompt=What feels heavy right now?",
          },
      suggestProfessional: input.stress >= 8,
      safetyLevel: "none",
    };
  }

  async suggestMicroAction(context: string): Promise<string> {
    const actions = [
      "Take three slow breaths and notice your feet on the ground.",
      "Step outside for two minutes, even just to a window.",
      "Write one sentence about what you need right now.",
      "Drink a glass of water mindfully.",
      "Stretch your shoulders and neck gently.",
    ];
    const index = context.length % actions.length;
    return actions[index];
  }

  async generateJournalPrompt(mood?: string): Promise<string> {
    const prompts: Record<string, string> = {
      heavy: "What feels heavy right now, and what would make it 1% lighter?",
      anxious: "What are you worried about, and what is actually within your control?",
      tired: "What did your body need today that it did not receive?",
      calm: "What helped you feel this way, even briefly?",
      restless: "What thought keeps returning, and what might it be trying to tell you?",
    };
    return (
      prompts[mood ?? ""] ??
      "What did you need today but did not ask for?"
    );
  }

  async summarizePatterns(): Promise<PatternSummary[]> {
    return [
      {
        title: "Energy and sleep",
        reflection:
          "You have often mentioned low energy on days with poor sleep. This is only a pattern to notice, not a conclusion.",
        confidence: "building",
      },
      {
        title: "Evening heaviness",
        reflection:
          "Stress tends to rise in the evenings after work. A brief reset before transitioning home may help.",
        confidence: "emerging",
      },
      {
        title: "Helpful activities",
        reflection:
          "Walking and short meditations appear connected to calmer check-ins.",
        confidence: "building",
      },
    ];
  }

  async recommendProfessionalSupport(context: {
    stressLevel: number;
    persistentLowMood: boolean;
  }): Promise<{ recommend: boolean; message: string }> {
    if (context.stressLevel >= 8 || context.persistentLowMood) {
      return {
        recommend: true,
        message:
          "This pattern may be worth discussing with a qualified professional. WAY can help you find verified providers — the choice is always yours.",
      };
    }
    return {
      recommend: false,
      message: "",
    };
  }
}

export const wellbeingAssistant = new WellbeingAssistantService();
