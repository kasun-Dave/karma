import type { MindMapLocaleContent, MindMapTopicContent } from "../types";

export const enShared = {
  feelLikeHeading: "What it can feel like",
  symptomsHeading: "Common signs and symptoms",
  symptomsNote:
    "People experience these differently. Having one or more signs does not confirm a condition.",
  symptomGroups: {
    emotional: "Emotional signs",
    physical: "Physical signs",
    thoughts: "Thought patterns",
    dailyLife: "Changes in daily life",
  },
  mindLensDisclaimer: "This is a reflection tool, not a clinical assessment.",
  mindLensProgress: "Question {current} of {total}",
  mindLensSubmit: "See reflection",
  supportHeading: "What can help",
  supportPathway: [
    "Talk with someone you trust",
    "Speak with a counsellor or psychologist",
    "Support your sleep and daily rhythm",
    "Gentle movement",
    "Journaling or emotional tracking",
    "Medication only through a qualified doctor or psychiatrist",
    "Urgent support when someone may be at risk",
  ],
  urgentHeading: "When urgent support may be needed",
  urgentSigns: [
    "Thoughts of self-harm",
    "Feeling unsafe",
    "Hearing or seeing things others do not",
    "Feeling disconnected from reality",
    "Being unable to manage food, sleep, hygiene, or basic needs",
    "Severe mood changes, unsafe impulses, or risky behaviour",
  ],
  urgentCta: "View crisis support resources",
  relatedHeading: "Related experiences",
  storyLabel: "A fictional composite story inspired by common experiences.",
  activityComplete: "Thank you for taking this gentle pause.",
};

export const enMindLensResults = {
  gentle:
    "You may be moving through a difficult stretch. Noticing how you feel is already a meaningful step.",
  moderate:
    "Your answers suggest that stress may be affecting your everyday life. Speaking with someone you trust could be a helpful next step.",
  elevated:
    "You seem to be carrying a lot right now. Reaching out to a counsellor, psychologist, or someone you trust may offer meaningful support.",
};

function lens(title: string, questions: MindMapLocaleContent["depression"]["mindLens"]["questions"]) {
  return {
    title,
    disclaimer: enShared.mindLensDisclaimer,
    progressLabel: enShared.mindLensProgress,
    submitLabel: enShared.mindLensSubmit,
    questions,
    results: enMindLensResults,
  };
}

const defaultQuestions = [
  {
    id: "q1",
    type: "slider" as const,
    prompt: "How heavy have everyday tasks felt lately?",
    lowLabel: "Light",
    highLabel: "Very heavy",
  },
  {
    id: "q2",
    type: "emoji" as const,
    prompt: "Which best matches your recent mood?",
    emojis: [
      { value: 1, symbol: "🌤", label: "Mostly steady" },
      { value: 3, symbol: "🌥", label: "Up and down" },
      { value: 5, symbol: "🌧", label: "Often low" },
      { value: 7, symbol: "⛈", label: "Very difficult" },
    ],
  },
  {
    id: "q3",
    type: "slider" as const,
    prompt: "How connected do you feel to people around you?",
    lowLabel: "Connected",
    highLabel: "Very distant",
  },
  {
    id: "q4",
    type: "slider" as const,
    prompt: "How rested do you feel most mornings?",
    lowLabel: "Rested",
    highLabel: "Exhausted",
  },
  {
    id: "q5",
    type: "emoji" as const,
    prompt: "How often do worries visit your mind?",
    emojis: [
      { value: 1, symbol: "🍃", label: "Rarely" },
      { value: 3, symbol: "🌿", label: "Sometimes" },
      { value: 5, symbol: "🌀", label: "Often" },
      { value: 7, symbol: "💫", label: "Almost always" },
    ],
  },
  {
    id: "q6",
    type: "slider" as const,
    prompt: "How hopeful do you feel about the near future?",
    lowLabel: "Hopeful",
    highLabel: "Uncertain",
  },
];

function topic(
  partial: Omit<
    MindMapTopicContent,
    | "feelLikeHeading"
    | "symptomsHeading"
    | "symptomsNote"
    | "supportHeading"
    | "urgentHeading"
    | "urgentCta"
    | "relatedHeading"
    | "mindLens"
    | "supportPathway"
    | "urgentSigns"
    | "activity"
    | "story"
  > & {
    mindLensTitle: string;
    activityType: MindMapTopicContent["activity"]["type"];
    activity: Pick<MindMapTopicContent["activity"], "title" | "instructions">;
    story: Pick<MindMapTopicContent["story"], "paragraphs">;
  }
): MindMapTopicContent {
  const { mindLensTitle, activityType, activity, story, ...rest } = partial;
  return {
    ...rest,
    feelLikeHeading: enShared.feelLikeHeading,
    symptomsHeading: enShared.symptomsHeading,
    symptomsNote: enShared.symptomsNote,
    supportHeading: enShared.supportHeading,
    urgentHeading: enShared.urgentHeading,
    urgentCta: enShared.urgentCta,
    relatedHeading: enShared.relatedHeading,
    mindLens: lens(mindLensTitle, defaultQuestions),
    activity: {
      ...activity,
      type: activityType,
      completeLabel: enShared.activityComplete,
    },
    story: { ...story, label: enShared.storyLabel },
    supportPathway: enShared.supportPathway,
    urgentSigns: enShared.urgentSigns,
  };
}

export const enTopics: MindMapLocaleContent = {
  depression: topic({
    title: "Depression",
    shortDescription: "When life feels heavier, quieter, and harder to move through.",
    heroExplanation:
      "Depression can be more than sadness. It may make ordinary life feel heavier, quieter, and harder to move through.",
    feelLike: [
      "Losing interest in things you used to enjoy",
      "Feeling tired even after rest",
      "Small tasks feeling overwhelming",
      "Wanting to pull away from others",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Persistent sadness or emptiness", "Feeling numb or flat", "Irritability or frustration", "Loss of interest or pleasure"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Low energy or fatigue", "Changes in sleep", "Changes in appetite", "Body feeling heavy or slowed"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Self-criticism or guilt", "Difficulty concentrating", "Hopelessness about the future", "Thoughts that life is burdensome"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Withdrawing from friends or activities", "Struggling with work or study", "Neglecting self-care", "Finding it hard to start tasks"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "small-steps-garden",
    activity: {
      title: "Small steps garden",
      instructions: "Tap a gentle action. Watch a quiet garden grow — one small step at a time.",
    },
    story: {
      paragraphs: [
        "Amara noticed she stopped answering messages and felt tired before the day began. At first she thought she was just busy.",
        "A close friend listened without judging. Amara began seeing a counsellor and started short walks after lunch.",
        "Progress was gradual — some days were still hard. Over months, colour returned to small moments: cooking, music, a morning cup of tea.",
      ],
    },
  }),
  anxiety: topic({
    title: "Anxiety",
    shortDescription: "When the mind and body stay on high alert.",
    heroExplanation:
      "Anxiety is the body and mind preparing for threat — sometimes when no immediate danger is present. It can feel exhausting and persistent.",
    feelLike: [
      "A racing mind that will not settle",
      "Tension in chest, stomach, or shoulders",
      "Avoiding situations that feel uncertain",
      "Checking or planning repeatedly for safety",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Persistent worry or dread", "Feeling on edge", "Irritability", "Fear of losing control"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Rapid heartbeat", "Muscle tension", "Stomach discomfort", "Restlessness or shakiness"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["What-if thinking", "Catastrophising", "Difficulty letting go of worries", "Seeking reassurance often"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Avoiding places or people", "Procrastination from fear", "Sleep disruption", "Needing routines to feel safe"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "breathing-thoughts",
    activity: {
      title: "Untangle your thoughts",
      instructions: "Follow the breath. Tap floating thoughts to gently release them — they can pass without you holding on.",
    },
    story: {
      paragraphs: [
        "Ravi's mind raced before meetings and at night. He thought he should simply push through.",
        "He spoke with a mentor and later a psychologist who taught grounding and breathing skills.",
        "Anxiety did not vanish overnight, but he learned to notice early signs and take small pauses. Support made the load lighter.",
      ],
    },
  }),
  adhd: topic({
    title: "ADHD",
    shortDescription: "When attention, impulse, and organisation feel harder to manage.",
    heroExplanation:
      "Attention and hyperactivity challenges can affect focus, planning, and follow-through — not laziness or lack of care.",
    feelLike: [
      "Starting many tasks but finishing few",
      "Time slipping away unnoticed",
      "Restlessness when sitting still",
      "Forgotten appointments or messages",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Frustration with oneself", "Sensitivity to criticism", "Mood shifts with overload", "Feeling misunderstood"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Restlessness or fidgeting", "Difficulty relaxing", "Sleep irregularities", "Fatigue after mental effort"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Racing ideas", "Difficulty prioritising", "Daydreaming or zoning out", "Impulsive decisions"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Missed deadlines", "Cluttered spaces", "Relationship strain", "Inconsistent routines"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "focus-trail",
    activity: {
      title: "Focus trail",
      instructions: "Watch how attention moves between gentle points of light — many paths, no wrong way.",
    },
    story: {
      paragraphs: [
        "Dinithi always felt 'behind' despite working hard. Teachers called her bright but scattered.",
        "An assessment with a psychologist helped her understand ADHD. She learned planning tools and asked for workplace adjustments.",
        "Life did not become perfect, but self-blame softened. Support helped her build systems that fit her mind.",
      ],
    },
  }),
  schizophrenia: topic({
    title: "Schizophrenia and psychosis",
    shortDescription: "When perception, thinking, and reality feel altered.",
    heroExplanation:
      "Psychosis can include experiences such as hearing or seeing things others do not, or feeling disconnected from reality. Support and treatment can help.",
    feelLike: [
      "Sounds or voices others do not hear",
      "Ideas that feel intensely real but confusing",
      "Difficulty trusting your own senses",
      "Withdrawing to feel safer",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Fear or confusion", "Flat or reduced emotion", "Anxiety around others", "Feeling watched or unsafe"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Agitation or slowed movement", "Sleep disruption", "Fatigue", "Reduced self-care"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Unusual beliefs", "Disorganised thinking", "Difficulty focusing", "Suspicion or mistrust"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Social withdrawal", "Difficulty at work or study", "Inconsistent routines", "Struggling with daily tasks"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "grounding-anchor",
    activity: {
      title: "Grounding anchor",
      instructions: "Name five gentle anchors you can return to — sights, sounds, or textures in the present moment.",
    },
    story: {
      paragraphs: [
        "Kamal began hearing whispers at night and felt afraid to tell anyone.",
        "His sister encouraged a hospital visit where he received compassionate care and a psychiatrist's support.",
        "With medication, therapy, and family understanding, Kamal rebuilt daily routines. Recovery looked different each month, but hope grew steadily.",
      ],
    },
  }),
  bipolar: topic({
    title: "Bipolar disorder",
    shortDescription: "When mood swings between highs and lows feel extreme.",
    heroExplanation:
      "Bipolar disorder involves significant shifts in mood and energy — from elevated or irritable periods to deep lows. Professional care can stabilise and support.",
    feelLike: [
      "Periods of unusually high energy or confidence",
      "Later crashing into exhaustion or sadness",
      "Sleeping very little yet feeling wired",
      "Impulsive choices that later feel confusing",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Elevated or irritable mood", "Deep sadness or emptiness", "Rapid mood shifts", "Feeling unstoppable then hopeless"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Reduced need for sleep", "Restlessness or slowed movement", "Fatigue during lows", "Changes in appetite"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Racing thoughts", "Grandiose ideas", "Poor concentration", "Hopelessness during lows"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Risky spending or behaviour", "Relationship conflict", "Work or study disruption", "Inconsistent routines"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "mood-waves",
    activity: {
      title: "Mood waves",
      instructions: "Watch gentle waves rise and fall. Notice that feelings move — they are not permanent states.",
    },
    story: {
      paragraphs: [
        "Nethmi had weeks of brilliant ideas followed by days she could not leave bed.",
        "A psychiatrist explained bipolar disorder. With mood stabilisers and therapy, patterns became clearer.",
        "She still monitors sleep and stress, but life feels more predictable. She describes it as learning to sail changing winds.",
      ],
    },
  }),
  ocd: topic({
    title: "OCD",
    shortDescription: "When unwanted thoughts and repetitive actions take hold.",
    heroExplanation:
      "Obsessive-compulsive patterns involve intrusive thoughts and rituals meant to reduce distress. They are not quirks or character flaws.",
    feelLike: [
      "Unwanted thoughts that keep returning",
      "A urge to repeat actions until they 'feel right'",
      "Shame about thoughts you do not choose",
      "Hours lost to checking or washing",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Intense anxiety", "Shame or guilt", "Irritability when interrupted", "Relief after rituals — briefly"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Tension or fatigue", "Skin irritation from washing", "Headaches", "Sleep loss"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Intrusive images or fears", "Need for symmetry or order", "Moral or harm worries", "Repeated mental reviewing"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Late for appointments", "Avoiding triggers", "Relationship strain", "Difficulty completing tasks"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "thought-sorting",
    activity: {
      title: "Thoughts are not commands",
      instructions: "Drag thoughts into 'just a thought' or 'needs care'. Practice noticing without obeying every idea.",
    },
    story: {
      paragraphs: [
        "Suresh hid counting rituals for years, fearing others would think he was strange.",
        "Exposure and response prevention therapy with a psychologist helped him tolerate uncertainty.",
        "Thoughts still appear, but they no longer rule his day. He describes freedom as learning to live alongside them.",
      ],
    },
  }),
  ptsd: topic({
    title: "PTSD and trauma",
    shortDescription: "When past events echo in the present.",
    heroExplanation:
      "After traumatic experiences, the mind and body may stay on guard — through flashbacks, nightmares, or avoidance. Healing is possible with support.",
    feelLike: [
      "Sudden memories that feel like the past is now",
      "Jumpiness at loud sounds or surprises",
      "Avoiding places that hold reminders",
      "Feeling numb or disconnected",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Fear or hypervigilance", "Shame or anger", "Emotional numbness", "Guilt or self-blame"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Startle response", "Sleep nightmares", "Body tension", "Fatigue"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Intrusive memories", "Negative beliefs about self", "Difficulty trusting", "Foreshortened future"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Avoidance of reminders", "Relationship distance", "Work difficulty", "Loss of interests"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "safe-space",
    activity: {
      title: "Safe space",
      instructions: "Build a calm inner space with colours and objects that feel safe. Return here when you need grounding.",
    },
    story: {
      paragraphs: [
        "After a serious accident, Priya flinched at car horns and stopped driving.",
        "Trauma-focused therapy helped her process memories slowly, with tools to stay grounded.",
        "She drives short distances again. The memory remains, but it no longer owns every moment.",
      ],
    },
  }),
  "panic-attacks": topic({
    title: "Panic attacks",
    shortDescription: "Sudden waves of intense fear in the body.",
    heroExplanation:
      "Panic attacks are brief surges of fear with strong physical sensations. They are frightening but not physically dangerous for most people.",
    feelLike: [
      "Heart pounding suddenly",
      "Shortness of breath or dizziness",
      "Fear of losing control or fainting",
      "Urge to escape immediately",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Intense fear or dread", "Feeling unreal or detached", "Fear of dying", "Anticipatory anxiety"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Racing heart", "Chest tightness", "Sweating or shaking", "Nausea or dizziness"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Something terrible is happening", "Need to escape now", "Body-focused worry", "Fear of future attacks"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Avoiding triggers", "Carrying safety items", "Missing events", "Checking health repeatedly"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "breathing-orb",
    activity: {
      title: "Breathing with the orb",
      instructions: "Follow the expanding orb — breathe in as it grows, out as it softens. There is no rush.",
    },
    story: {
      paragraphs: [
        "During a crowded bus ride, Anjali's heart raced. She thought she was having a heart attack.",
        "A doctor explained panic attacks. She learned paced breathing and slowly faced avoided situations.",
        "Attacks became less frequent. She still carries water and kindness toward herself.",
      ],
    },
  }),
  burnout: topic({
    title: "Burnout",
    shortDescription: "When chronic stress empties mind and body.",
    heroExplanation:
      "Burnout builds from prolonged stress — especially when rest and recovery are scarce. It is not weakness; it is a signal to change pace.",
    feelLike: [
      "Cynicism about work or caregiving",
      "Exhaustion that sleep does not fix",
      "Feeling ineffective despite effort",
      "Irritability with people you care about",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Emotional exhaustion", "Detachment or cynicism", "Irritability", "Loss of motivation"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Chronic fatigue", "Headaches or body pain", "Sleep problems", "Frequent illness"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Nothing makes a difference", "Difficulty concentrating", "Self-doubt", "Resentment toward demands"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Reduced performance", "Missing breaks", "Social withdrawal", "Neglecting hobbies"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "energy-balance",
    activity: {
      title: "Energy balance",
      instructions: "Drag energy tokens between 'giving' and 'restoring'. Notice what fills you versus what drains you.",
    },
    story: {
      paragraphs: [
        "As a nurse working extra shifts, Malini stopped feeling joy at work.",
        "She took leave, spoke with a supervisor, and began counselling. Boundaries felt uncomfortable at first.",
        "She returned part-time with clearer limits. Recovery meant relearning rest as necessary, not lazy.",
      ],
    },
  }),
  "social-anxiety": topic({
    title: "Social anxiety",
    shortDescription: "When being around others feels intensely judged or unsafe.",
    heroExplanation:
      "Social anxiety involves fear of embarrassment or negative evaluation in social situations. It is common and treatable.",
    feelLike: [
      "Replaying conversations afterward",
      "Avoiding speaking in groups",
      "Physical blushing, sweating, or shaking",
      "Relief when plans are cancelled",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Intense self-consciousness", "Fear of humiliation", "Shame after social events", "Loneliness"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Blushing or sweating", "Trembling voice", "Nausea", "Muscle tension"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Others are judging me", "I will say something wrong", "Mind going blank", "Post-event rumination"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Avoiding gatherings", "Declining opportunities", "Only feeling safe with close friends", "Over-preparing for interactions"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "gentle-steps",
    activity: {
      title: "Gentle steps outward",
      instructions: "Choose one tiny social step — a smile, a message, a short hello. Progress is personal.",
    },
    story: {
      paragraphs: [
        "Tharindu skipped university presentations and ate lunch alone.",
        "Group therapy showed him others felt similarly. He practiced small exposures with a counsellor.",
        "He still prepares for talks, but no longer avoids every room with people. Connection grew slowly.",
      ],
    },
  }),
  sleep: topic({
    title: "Sleep and mental wellbeing",
    shortDescription: "When rest and mind deeply affect each other.",
    heroExplanation:
      "Sleep and mental health influence each other. Poor rest can worsen mood and stress; emotional difficulty can disrupt sleep.",
    feelLike: [
      "Mind racing at bedtime",
      "Waking tired despite hours in bed",
      "Relying on screens to drift off",
      "Mood dropping after bad nights",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Irritability after poor sleep", "Anxiety about sleeping", "Low mood on waking", "Feeling overwhelmed"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Difficulty falling asleep", "Night waking", "Early morning waking", "Daytime sleepiness"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Clock-watching", "Worry about tomorrow", "Rumination at night", "Catastrophising about fatigue"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Irregular schedule", "Caffeine late in day", "Reduced productivity", "Avoiding morning commitments"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "sleep-rhythm",
    activity: {
      title: "Sleep rhythm",
      instructions: "Set a gentle wind-down rhythm — dim light, slow breath, one quiet habit repeated nightly.",
    },
    story: {
      paragraphs: [
        "After night shifts, Ishara's sleep flipped completely. Anxiety followed every sleepless night.",
        "A sleep therapist helped her rebuild routine and limit late scrolling.",
        "Sleep is not perfect, but most nights feel restful again. Her mood followed.",
      ],
    },
  }),
  grief: topic({
    title: "Grief and loss",
    shortDescription: "When loss reshapes daily life and identity.",
    heroExplanation:
      "Grief after loss — of a person, relationship, or chapter of life — can bring waves of sadness, anger, and longing. There is no single timeline.",
    feelLike: [
      "Sudden waves of sadness",
      "Guilt about laughing again",
      "Avoiding reminders of who or what was lost",
      "Feeling disconnected from others",
    ],
    symptomGroups: {
      emotional: { label: enShared.symptomGroups.emotional, items: ["Deep sadness", "Anger or numbness", "Yearning", "Guilt or regret"] },
      physical: { label: enShared.symptomGroups.physical, items: ["Fatigue", "Chest heaviness", "Sleep changes", "Appetite changes"] },
      thoughts: { label: enShared.symptomGroups.thoughts, items: ["Replay of memories", "Questions of meaning", "Difficulty accepting loss", "Feeling life is unfair"] },
      dailyLife: { label: enShared.symptomGroups.dailyLife, items: ["Withdrawal from social life", "Difficulty at work", "Avoiding places or objects", "Changes in identity or roles"] },
    },
    mindLensTitle: "Mind Lens",
    activityType: "memory-lantern",
    activity: {
      title: "Memory lantern",
      instructions: "Light a gentle lantern for a memory you cherish. Honor what was meaningful — no need to rush.",
    },
    story: {
      paragraphs: [
        "When her father died, Chamari felt frozen. Friends did not know what to say.",
        "A grief counsellor normalized her waves of emotion. She joined a support group.",
        "She still misses him deeply, but has found ways to carry his memory while living forward.",
      ],
    },
  }),
};

export default enTopics;
