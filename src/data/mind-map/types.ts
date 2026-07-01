export type TopicSlug =
  | "depression"
  | "anxiety"
  | "adhd"
  | "schizophrenia"
  | "bipolar"
  | "ocd"
  | "ptsd"
  | "panic-attacks"
  | "burnout"
  | "social-anxiety"
  | "sleep"
  | "grief";

export type ActivityType =
  | "breathing-thoughts"
  | "small-steps-garden"
  | "focus-trail"
  | "thought-sorting"
  | "breathing-orb"
  | "energy-balance"
  | "memory-lantern"
  | "grounding-anchor"
  | "mood-waves"
  | "safe-space"
  | "gentle-steps"
  | "sleep-rhythm";

export type MindLensQuestionType = "slider" | "emoji";

export interface MindLensQuestion {
  id: string;
  type: MindLensQuestionType;
  prompt: string;
  lowLabel?: string;
  highLabel?: string;
  emojis?: { value: number; label: string; symbol: string }[];
}

export interface MindMapTopicContent {
  title: string;
  shortDescription: string;
  heroExplanation: string;
  feelLikeHeading: string;
  feelLike: string[];
  symptomsHeading: string;
  symptomGroups: {
    emotional: { label: string; items: string[] };
    physical: { label: string; items: string[] };
    thoughts: { label: string; items: string[] };
    dailyLife: { label: string; items: string[] };
  };
  symptomsNote: string;
  mindLens: {
    title: string;
    disclaimer: string;
    progressLabel: string;
    submitLabel: string;
    questions: MindLensQuestion[];
    results: { gentle: string; moderate: string; elevated: string };
  };
  activity: {
    title: string;
    instructions: string;
    completeLabel: string;
    type: ActivityType;
  };
  /** @deprecated use experiencePack — kept for legacy locale builders */
  story?: {
    label: string;
    paragraphs: string[];
  };
  experiencePack?: ExperiencePack;
  supportHeading: string;
  supportPathway: string[];
  urgentHeading: string;
  urgentSigns: string[];
  urgentCta: string;
  relatedHeading: string;
}

export interface TopicMeta {
  slug: TopicSlug;
  icon: string;
  color: string;
  glow: string;
  x: number;
  y: number;
  related: TopicSlug[];
  activityType: ActivityType;
}

export type MindMapLocaleContent = Record<TopicSlug, MindMapTopicContent>;

export interface RealStory {
  id: string;
  title: string;
  person: string;
  summary: string;
  body: string;
}

export interface StoryCategory {
  id: string;
  label: string;
  stories: RealStory[];
}

export interface MediaLink {
  id: string;
  title: string;
  url: string;
  creator?: string;
  duration?: string;
}

export interface MotivationQuote {
  id: string;
  text: string;
  author?: string;
}

export interface ExperiencePack {
  storiesHeading: string;
  storiesDisclaimer: string;
  categories: StoryCategory[];
  mediaHeading: string;
  youtubeLabel: string;
  tiktokLabel: string;
  youtube: MediaLink[];
  tiktok: MediaLink[];
  motivationHeading: string;
  motivations: MotivationQuote[];
}
