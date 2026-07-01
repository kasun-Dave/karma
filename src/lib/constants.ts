export const BRAND = {
  name: "WAY",
  expanded: "Who Are You?",
  tagline: "Understand your inner world. Find your way forward.",
  featureName: "Mind Compass",
} as const;

export const MICROCOPY = {
  noPressure: "No pressure. Even one honest check-in matters.",
  pauseProgress: "A pause is still progress.",
  patternsTime: "Patterns take time to become visible.",
  notToday: "You do not need to solve everything today.",
  lighterMinutes: "Let's make the next few minutes lighter.",
  privateSpace: "You decide what belongs in your private space.",
  welcomeCard: "Your WAY begins with noticing, not fixing.",
  insightsDisclaimer:
    "WAY offers reflections based on what you choose to share. It cannot diagnose or replace professional care.",
  notMedicalAdvice: "This is not medical advice.",
} as const;

export const NAV_ITEMS = [
  { href: "/home", label: "Home", labelSi: "මුල් පිටුව", icon: "Home" },
  {
    href: "/mind-compass",
    label: "Mind Compass",
    labelSi: "Mind Compass",
    icon: "Compass",
  },
  {
    href: "/meditate",
    label: "Meditate",
    labelSi: "භාවනා",
    icon: "Flower2",
  },
  {
    href: "/journal",
    label: "Journal",
    labelSi: "දිනපොත",
    icon: "BookOpen",
  },
  {
    href: "/insights",
    label: "Insights",
    labelSi: "Insight",
    icon: "LineChart",
  },
  {
    href: "/consult",
    label: "Consult",
    labelSi: "Consult",
    icon: "Users",
  },
  {
    href: "/profile",
    label: "Profile",
    labelSi: "Profile",
    icon: "User",
  },
] as const;

export const ONBOARDING_REASONS = [
  { id: "stress", label: "Stress", labelSi: "Stress" },
  { id: "sadness", label: "Sadness", labelSi: "Sadness" },
  { id: "relationship", label: "Relationship pain", labelSi: "Relationship" },
  { id: "grief", label: "Grief", labelSi: "Grief" },
  { id: "focus", label: "Focus", labelSi: "Focus" },
  { id: "habits", label: "Habits", labelSi: "Habits" },
  { id: "sleep", label: "Sleep", labelSi: "Sleep" },
  { id: "physical", label: "Physical pain", labelSi: "Physical" },
  { id: "meditation", label: "Meditation", labelSi: "Meditation" },
  { id: "self", label: "Self-understanding", labelSi: "Self" },
  { id: "other", label: "Other", labelSi: "Other" },
] as const;

export const EMOTION_CHIPS = [
  { id: "calm", label: "Calm", color: "bg-sage/20 text-sage-dark" },
  { id: "heavy", label: "Heavy", color: "bg-lavender/20 text-lavender-dark" },
  { id: "anxious", label: "Anxious", color: "bg-sand/30 text-sand-dark" },
  { id: "tired", label: "Tired", color: "bg-muted-blue/20 text-muted-blue" },
  { id: "hopeful", label: "Hopeful", color: "bg-sage/30 text-sage-dark" },
  { id: "restless", label: "Restless", color: "bg-lavender/30 text-lavender-dark" },
  { id: "numb", label: "Numb", color: "bg-muted text-muted-foreground" },
  { id: "grateful", label: "Grateful", color: "bg-sand/20 text-sand-dark" },
] as const;

export const NEED_OPTIONS = [
  { id: "calm", label: "Calm" },
  { id: "clarity", label: "Clarity" },
  { id: "motivation", label: "Motivation" },
  { id: "comfort", label: "Comfort" },
  { id: "connection", label: "Connection" },
  { id: "rest", label: "Rest" },
] as const;

export const SRI_LANKA_CITIES = [
  "Colombo",
  "Kandy",
  "Galle",
  "Negombo",
  "Kurunegala",
  "Online nationwide",
] as const;

export const CRISIS_RESOURCES = {
  title: "You deserve immediate support.",
  message:
    "If you are in immediate danger, please contact local emergency services or reach out to someone you trust nearby.",
  actions: [
    { label: "Talk to someone now", href: "/crisis" },
    { label: "Emergency: 119 (Sri Lanka)", href: "tel:119" },
    { label: "Sumithrayo: 011 269 6666", href: "tel:0112696666" },
  ],
} as const;

export const MIND_COMPASS_CATEGORIES = [
  {
    id: "emotional_load",
    label: "Emotional load",
    description: "How much you have been carrying emotionally",
  },
  {
    id: "rest_energy",
    label: "Rest and energy",
    description: "Your sense of rest and vitality",
  },
  { id: "focus", label: "Focus", description: "Attention and mental clarity" },
  {
    id: "relationships",
    label: "Relationships",
    description: "Connection and relational patterns",
  },
  {
    id: "habits",
    label: "Habits and routines",
    description: "Daily rhythms and habits",
  },
  {
    id: "meaning",
    label: "Sense of meaning",
    description: "Purpose and direction",
  },
  {
    id: "physical",
    label: "Physical discomfort",
    description: "Body sensations and comfort",
  },
  {
    id: "self_awareness",
    label: "Self-awareness",
    description: "Understanding your inner patterns",
  },
] as const;

export const JOURNAL_PROMPTS = [
  "What feels heavy right now?",
  "What did you need today but did not ask for?",
  "What thought keeps returning?",
  "What gave you even a small sense of relief?",
] as const;

export const MEDITATION_CATEGORIES = [
  "2-minute reset",
  "Sleep wind-down",
  "Anxiety and overwhelm",
  "Body relaxation",
  "Grief and emotional heaviness",
  "Focus and clarity",
  "Self-compassion",
  "Deep observation",
  "Walking meditation",
  "Sinhala meditation collection",
] as const;
