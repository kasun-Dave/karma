import type { ExperiencePack, TopicSlug } from "../types";
import type { Locale } from "@/lib/i18n";

type PackLocale = "en" | "si";

const HEADINGS: Record<
  PackLocale,
  Pick<
    ExperiencePack,
    "storiesHeading" | "storiesDisclaimer" | "mediaHeading" | "youtubeLabel" | "tiktokLabel" | "motivationHeading"
  >
> = {
  en: {
    storiesHeading: "Real experiences",
    storiesDisclaimer:
      "Composite stories inspired by common lived experiences. Names and details are changed to protect privacy — not medical case studies.",
    mediaHeading: "Watch & learn",
    youtubeLabel: "YouTube",
    tiktokLabel: "TikTok",
    motivationHeading: "Words that help",
  },
  si: {
    storiesHeading: "සැබෑ අත්දැකීම්",
    storiesDisclaimer:
      "සාමාන්‍ය ජීවිත අත්දැකීම්වලින් සම්පාදනය කළ කතා. නම් සහ විස්තර රහස්‍යතාව සඳහා වෙනස් කර ඇත — වෛද්‍ය අවස්ථා අධ්‍යයන නොවේ.",
    mediaHeading: "නරඹන්න & දැනගන්න",
    youtubeLabel: "YouTube",
    tiktokLabel: "TikTok",
    motivationHeading: "ඔබට ශක්තිය දෙන වචන",
  },
};

const CAT: Record<PackLocale, { recognition: string; help: string; forward: string }> = {
  en: {
    recognition: "When it first showed up",
    help: "Asking for help",
    forward: "What changed over time",
  },
  si: {
    recognition: "පළමුවෙන් පෙනුණු අවස්ථාව",
    help: "උදව් ඉල්ලූ මොහොත",
    forward: "කාලයත් සමඟ වෙනස් වූ දේ",
  },
};

function packLocale(locale: Locale): PackLocale {
  return locale === "si" ? "si" : "en";
}

function storiesFromParagraphs(
  loc: PackLocale,
  names: {
    recognition: { title: string; person: string };
    help: { title: string; person: string };
    forward: { title: string; person: string };
  },
  paragraphs: [string, string, string]
): ExperiencePack["categories"] {
  return [
    {
      id: "recognition",
      label: CAT[loc].recognition,
      stories: [
        {
          id: "s1",
          title: names.recognition.title,
          person: names.recognition.person,
          summary: paragraphs[0].slice(0, 140) + (paragraphs[0].length > 140 ? "…" : ""),
          body: paragraphs[0],
        },
      ],
    },
    {
      id: "help",
      label: CAT[loc].help,
      stories: [
        {
          id: "s2",
          title: names.help.title,
          person: names.help.person,
          summary: paragraphs[1].slice(0, 140) + (paragraphs[1].length > 140 ? "…" : ""),
          body: paragraphs[1],
        },
      ],
    },
    {
      id: "forward",
      label: CAT[loc].forward,
      stories: [
        {
          id: "s3",
          title: names.forward.title,
          person: names.forward.person,
          summary: paragraphs[2].slice(0, 140) + (paragraphs[2].length > 140 ? "…" : ""),
          body: paragraphs[2],
        },
      ],
    },
  ];
}

const MEDIA: Record<TopicSlug, { youtube: ExperiencePack["youtube"]; tiktok: ExperiencePack["tiktok"] }> = {
  depression: {
    youtube: [
      { id: "yt1", title: "I had a black dog, his name was depression", url: "https://www.youtube.com/watch?v=XiCrziLQGzE", creator: "WHO", duration: "4 min" },
      { id: "yt2", title: "Depression explained", url: "https://www.youtube.com/watch?v=z-IR48Mb3W0", creator: "Psych2Go", duration: "5 min" },
    ],
    tiktok: [
      { id: "tt1", title: "Small steps on hard days", url: "https://www.tiktok.com/tag/depressionawareness", creator: "#depressionawareness" },
      { id: "tt2", title: "What depression is not", url: "https://www.tiktok.com/tag/mentalhealthmatters", creator: "#mentalhealthmatters" },
    ],
  },
  anxiety: {
    youtube: [
      { id: "yt1", title: "Understanding anxiety", url: "https://www.youtube.com/watch?v=WWloIA_zlkM", creator: "NIMH", duration: "3 min" },
      { id: "yt2", title: "The science of anxiety", url: "https://www.youtube.com/watch?v=rhgwIhB58PA", creator: "TED-Ed", duration: "5 min" },
    ],
    tiktok: [
      { id: "tt1", title: "Grounding when anxious", url: "https://www.tiktok.com/tag/anxietyrelief", creator: "#anxietyrelief" },
      { id: "tt2", title: "Anxiety tips", url: "https://www.tiktok.com/tag/anxietytips", creator: "#anxietytips" },
    ],
  },
  adhd: {
    youtube: [
      { id: "yt1", title: "ADHD in adults explained", url: "https://www.youtube.com/watch?v=Jiwqe10u0qs", creator: "How to ADHD", duration: "12 min" },
    ],
    tiktok: [{ id: "tt1", title: "ADHD life hacks", url: "https://www.tiktok.com/tag/adhd", creator: "#adhd" }],
  },
  schizophrenia: {
    youtube: [
      { id: "yt1", title: "Schizophrenia: an overview", url: "https://www.youtube.com/watch?v=PURvJV70RMY", creator: "Osmosis", duration: "10 min" },
    ],
    tiktok: [{ id: "tt1", title: "Psychosis awareness", url: "https://www.tiktok.com/tag/schizophreniaawareness", creator: "#schizophreniaawareness" }],
  },
  bipolar: {
    youtube: [
      { id: "yt1", title: "Bipolar disorder basics", url: "https://www.youtube.com/watch?v=SWEtFNWYYIo", creator: "NIMH", duration: "4 min" },
    ],
    tiktok: [{ id: "tt1", title: "Bipolar lived experience", url: "https://www.tiktok.com/tag/bipolar", creator: "#bipolar" }],
  },
  ocd: {
    youtube: [
      { id: "yt1", title: "OCD explained simply", url: "https://www.youtube.com/watch?v=co3htk0Mw-o", creator: "OCD Action", duration: "5 min" },
    ],
    tiktok: [{ id: "tt1", title: "OCD awareness", url: "https://www.tiktok.com/tag/ocdawareness", creator: "#ocdawareness" }],
  },
  ptsd: {
    youtube: [
      { id: "yt1", title: "PTSD: what you need to know", url: "https://www.youtube.com/watch?v=5-kbFTxQac4", creator: "NIMH", duration: "4 min" },
    ],
    tiktok: [{ id: "tt1", title: "Trauma recovery", url: "https://www.tiktok.com/tag/ptsd", creator: "#ptsd" }],
  },
  "panic-attacks": {
    youtube: [
      { id: "yt1", title: "Panic attacks explained", url: "https://www.youtube.com/watch?v=WV7X74C81-k", creator: "Anxiety Canada", duration: "4 min" },
    ],
    tiktok: [{ id: "tt1", title: "Panic grounding", url: "https://www.tiktok.com/tag/panicattack", creator: "#panicattack" }],
  },
  burnout: {
    youtube: [
      { id: "yt1", title: "Burnout vs stress", url: "https://www.youtube.com/watch?v=HGiT7ZF2pos", creator: "Psych2Go", duration: "5 min" },
    ],
    tiktok: [{ id: "tt1", title: "Burnout at work", url: "https://www.tiktok.com/tag/burnout", creator: "#burnout" }],
  },
  "social-anxiety": {
    youtube: [
      { id: "yt1", title: "Social anxiety disorder", url: "https://www.youtube.com/watch?v=yg7OJifQ3FQ", creator: "NIMH", duration: "3 min" },
    ],
    tiktok: [{ id: "tt1", title: "Social anxiety tips", url: "https://www.tiktok.com/tag/socialanxiety", creator: "#socialanxiety" }],
  },
  sleep: {
    youtube: [
      { id: "yt1", title: "Sleep and mental health", url: "https://www.youtube.com/watch?v=NMqKqWr_AoY", creator: "Harvard Medicine", duration: "6 min" },
    ],
    tiktok: [{ id: "tt1", title: "Sleep hygiene", url: "https://www.tiktok.com/tag/sleephygiene", creator: "#sleephygiene" }],
  },
  grief: {
    youtube: [
      { id: "yt1", title: "Understanding grief", url: "https://www.youtube.com/watch?v=tzMSLsfrajs", creator: "What's Your Grief", duration: "7 min" },
    ],
    tiktok: [{ id: "tt1", title: "Grief is not linear", url: "https://www.tiktok.com/tag/grief", creator: "#grief" }],
  },
};

const MOTIVATIONS: Record<TopicSlug, Record<PackLocale, ExperiencePack["motivations"]>> = {
  depression: {
    en: [
      { id: "m1", text: "You are not lazy. You are carrying something heavy.", author: "WAY" },
      { id: "m2", text: "Healing is rarely linear — a hard day does not erase progress.", author: "WAY" },
      { id: "m3", text: "Asking for help is strength, not failure.", author: "WAY" },
    ],
    si: [
      { id: "m1", text: "ඔබ කම්මැලි නොවේ. ඔබ බරක් දරමින් සිටියි.", author: "WAY" },
      { id: "m2", text: "සුවය සෑම විටම සෘජු නොවේ — අපහසු දවසක් ප්‍රගතිය මකා නොදමයි.", author: "WAY" },
      { id: "m3", text: "උදව් ඉල්ලීම ශක්තියකි, අසමත් වීමක් නොවේ.", author: "WAY" },
    ],
  },
  anxiety: {
    en: [
      { id: "m1", text: "Your nervous system is trying to protect you — even when it overshoots.", author: "WAY" },
      { id: "m2", text: "You can feel afraid and still be safe.", author: "WAY" },
    ],
    si: [
      { id: "m1", text: "ඔබේ ස්නායු පද්ධතිය ඔබව ආරක්ෂා කිරීමට උත්සාහ කරයි.", author: "WAY" },
      { id: "m2", text: "ඔබ බියක් දැනෙන අතරේ ආරක්ෂිත විය හැක.", author: "WAY" },
    ],
  },
  adhd: {
    en: [{ id: "m1", text: "Different brains need different systems — not more shame.", author: "WAY" }],
    si: [{ id: "m1", text: "වෙනස් මොළොත්ට වෙනස් ක්‍රම අවශ්‍යයි — වැඩි වරද හැඟීමක් නොව.", author: "WAY" }],
  },
  schizophrenia: {
    en: [{ id: "m1", text: "You deserve dignity, care, and people who listen.", author: "WAY" }],
    si: [{ id: "m1", text: "ඔබට ගෞරවය, care, සහ සවන් දෙන අය deserving.", author: "WAY" }],
  },
  bipolar: {
    en: [{ id: "m1", text: "Mood shifts are not your character — they are experiences you navigate.", author: "WAY" }],
    si: [{ id: "m1", text: "මනෝභාව වෙනස්කම් ඔබේ character නොවේ.", author: "WAY" }],
  },
  ocd: {
    en: [{ id: "m1", text: "Intrusive thoughts are not wishes. You are not your thoughts.", author: "WAY" }],
    si: [{ id: "m1", text: "අනිෂ්ට සිතුවිලි wish නොවේ.", author: "WAY" }],
  },
  ptsd: {
    en: [{ id: "m1", text: "Your reactions made sense for what you survived.", author: "WAY" }],
    si: [{ id: "m1", text: "ඔබ දිගටම ජීවත් වූ දේට ඔබේ reactions sense.", author: "WAY" }],
  },
  "panic-attacks": {
    en: [{ id: "m1", text: "Panic peaks and passes. You have survived every wave so far.", author: "WAY" }],
    si: [{ id: "m1", text: "Panic peak වී passes. ඔබ එතෙක් සෑම wave ම survive.", author: "WAY" }],
  },
  burnout: {
    en: [{ id: "m1", text: "Rest is not a reward for finishing — it is fuel for continuing.", author: "WAY" }],
    si: [{ id: "m1", text: "Rest reward නොවේ — continue කිරීmenට fuel.", author: "WAY" }],
  },
  "social-anxiety": {
    en: [{ id: "m1", text: "You do not have to be fearless to belong.", author: "WAY" }],
    si: [{ id: "m1", text: "Belong වීමට fearless විය යුතු නොවේ.", author: "WAY" }],
  },
  sleep: {
    en: [{ id: "m1", text: "Better nights often start with kinder days.", author: "WAY" }],
    si: [{ id: "m1", text: "හොඳ රැයක් kinder දවස් වලින් ආරම්භ.", author: "WAY" }],
  },
  grief: {
    en: [
      { id: "m1", text: "Grief is love with nowhere to go — it is not weakness.", author: "WAY" },
      { id: "m2", text: "There is no correct timeline for missing someone.", author: "WAY" },
    ],
    si: [
      { id: "m1", text: "ශෝකය යනු nowhere to go love — දුර්වලතාවක් නොවේ.", author: "WAY" },
      { id: "m2", text: "කෙනෙකු miss කිරීmenට correct timeline නැත.", author: "WAY" },
    ],
  },
};

const STORY_DATA: Record<
  TopicSlug,
  Record<PackLocale, { names: Parameters<typeof storiesFromParagraphs>[1]; paragraphs: [string, string, string] }>
> = {} as never;

function storyMeta(slug: TopicSlug, titles: [string, string, string], person: string) {
  return {
    recognition: { title: titles[0], person: `${person} · early stage` },
    help: { title: titles[1], person: `${person} · seeking support` },
    forward: { title: titles[2], person: `${person} · later` },
  };
}

const ALL_STORIES: Record<TopicSlug, Record<PackLocale, { names: Parameters<typeof storiesFromParagraphs>[1]; paragraphs: [string, string, string] }>> = {
  depression: {
    en: {
      names: storyMeta("depression", ["Stopping without knowing why", "The friend who listened", "Colour in small moments"], "Amara · 28 · Colombo"),
      paragraphs: [
        "Amara noticed she stopped answering messages and felt tired before the day began. At first she thought she was just busy. Then weeks became months, and the heaviness did not lift.",
        "A close friend listened without judging. Amara began seeing a counsellor and started short walks after lunch. She learned that rest and professional support could sit alongside each other.",
        "Progress was gradual — some days were still hard. Over months, colour returned to small moments: cooking, music, a morning cup of tea. She still checks in with herself, but she no longer faces it alone.",
      ],
    },
    si: {
      names: storyMeta("depression", ["හේතුවක් නොදැන නවතීම", "සවන් දුන් මිතුරා", "කුඩා මොහොත්වල වර්ණ"], "අමරා · 28 · කොළඹ"),
      paragraphs: [
        "අමරා පණිවිඩවලට පිළිතුරු දීම නවත්තා, දවස ආරම්භ කිරීමට පෙරම මහන්සි බවක් දැනුණා. මුලදී ඇය හිතුවේ ඇය කාර්යබහුල බවයි. සති කිහිපය මාස බවට පත් වුණා, බරපතalaකම අඩු නොවුණා.",
        "මිතුරෙක් විනිශ්චය නොකර සවන් දුන්නා. අමරා උපදේශකයෙකු හමුවීම සහ දහවල් කෙටි ඇවිදීම් ආරම්භ කළා.",
        "ප්‍රගතිය ක්‍රමශයින් සිදු වුණා — සමහර දින තවම අපහසු. මාස කිහිපයකින් කුඩා මොහොත්වලට නැවත වර්ණ ආවා.",
      ],
    },
  },
  anxiety: {
    en: {
      names: storyMeta("anxiety", ["Mind racing before sleep", "Learning to pause", "Anxiety visits differently"], "Ravi · 34 · Kandy"),
      paragraphs: [
        "Ravi's mind raced before meetings and at night. He thought he should simply push through. His body disagreed — tight chest, shallow breath.",
        "He spoke with a mentor and later a psychologist who taught grounding and breathing skills. Naming it as anxiety helped him stop blaming himself.",
        "Anxiety did not vanish overnight, but he learned to notice early signs and take small pauses. Support made the load lighter.",
      ],
    },
    si: {
      names: storyMeta("anxiety", ["නිදාගන්නට පෙර දුවන මනස", "විරාමයක් ඉගෙන ගැනීම", "ක anxiety වෙනස්ව"], "රවි · 34 · මහනුවර"),
      paragraphs: [
        "රවිගේ මනස meetings පෙර සහ රාත්‍රියේ දුවනවා. ඔහු push through කළ යුතුයි හිතුවා.",
        "mentor සහ මනෝවිද්‍යාඥයෙක් grounding ඉ 가르치. anxiety ලෙස නම් කිරීmen blame stop.",
        "ක anxiety overnight vanish නොවුණා — early signs notice කර pauses. support load lighter.",
      ],
    },
  },
  adhd: {
    en: {
      names: storyMeta("adhd", ["Always behind", "Understanding ADHD", "Systems that fit"], "Dinithi · 26 · Galle"),
      paragraphs: [
        "Dinithi always felt 'behind' despite working hard. Teachers called her bright but scattered.",
        "An assessment with a psychologist helped her understand ADHD. She learned planning tools and asked for workplace adjustments.",
        "Life did not become perfect, but self-blame softened. Support helped her build systems that fit her mind.",
      ],
    },
    si: {
      names: storyMeta("adhd", ["සෑම විටම පසුබිම", "ADHD තේරුම", "ගැලපෙන ක්‍රම"], "දිනිති · 26 · ගාල්ල"),
      paragraphs: [
        "දිනිති hard work එකතුවත් 'behind' feel. teachers bright but scattered.",
        "psychologist assessment ADHD understand. planning tools workplace adjustments.",
        "perfect නොවුණත් self-blame soften. systems fit mind.",
      ],
    },
  },
  schizophrenia: {
    en: {
      names: storyMeta("schizophrenia", ["When perception shifted", "Psychiatric care", "Rebuilding connection"], "Nimal · 31 · Jaffna"),
      paragraphs: [
        "Nimal began hearing voices others could not. He withdrew, frightened by what was happening inside his mind.",
        "His family helped him reach a psychiatrist. Medication and community support stabilised acute symptoms.",
        "He still manages his condition daily, but with treatment and dignity he rebuilt connection to work and family.",
      ],
    },
    si: {
      names: storyMeta("schizophrenia", ["Perception shift", "Psychiatric care", "Connection rebuild"], "නිමල් · 31 · යාපනය"),
      paragraphs: [
        "නිමal voices others cannot hear. withdrew frightened.",
        "family psychiatrist. medication community support.",
        "daily manage — treatment dignity work family connection.",
      ],
    },
  },
  bipolar: {
    en: {
      names: storyMeta("bipolar", ["Extreme highs and lows", "Diagnosis", "Learning rhythm"], "Sanduni · 29 · Negombo"),
      paragraphs: [
        "Sanduni swung between sleepless energy and days she could not leave bed. Friends said she was 'dramatic'.",
        "A psychiatrist explained bipolar disorder. Medication and mood tracking gave language to her experience.",
        "Episodes still happen, but earlier. She has a care plan and people who believe her.",
      ],
    },
    si: {
      names: storyMeta("bipolar", ["Highs and lows", "Diagnosis", "Rhythm"], "සඳුනි · 29 · නegombo"),
      paragraphs: [
        "Sanduni sleepless energy vs bed days. friends dramatic.",
        "psychiatrist bipolar explain. medication mood tracking.",
        "episodes earlier now. care plan believers.",
      ],
    },
  },
  ocd: {
    en: {
      names: storyMeta("ocd", ["Checks for hours", "ERP therapy", "Thoughts are not truth"], "Kasun · 27 · Kurunegala"),
      paragraphs: [
        "Kasun repeated checks for hours — locks, stoves, messages. He knew it was excessive but fear won.",
        "Exposure and response prevention with a therapist slowly loosened the grip of rituals.",
        "OCD still knocks, but he recognises intrusive thoughts as noise, not truth.",
      ],
    },
    si: {
      names: storyMeta("ocd", ["Hours of checks", "ERP", "Thoughts not truth"], "කසun · 27"),
      paragraphs: [
        "Kasun checks hours locks stoves. excessive but fear won.",
        "ERP therapist rituals loosen.",
        "OCD knocks — intrusive thoughts noise not truth.",
      ],
    },
  },
  ptsd: {
    en: {
      names: storyMeta("ptsd", ["After the accident", "Trauma therapy", "Triggers pass faster"], "Priya · 33 · Matara"),
      paragraphs: [
        "After a road accident, Priya flinched at horns and replayed the crash at night.",
        "Trauma-focused therapy helped her body learn the present was safer than memory suggested.",
        "Triggers remain, but they pass faster. She drives again on quiet roads.",
      ],
    },
    si: {
      names: storyMeta("ptsd", ["After accident", "Trauma therapy", "Triggers faster"], "ප්‍රියා · 33 · මාතර"),
      paragraphs: [
        "road accident horns flinch crash replay night.",
        "trauma therapy present safer than memory.",
        "triggers remain pass faster drives quiet roads.",
      ],
    },
  },
  "panic-attacks": {
    en: {
      names: storyMeta("panic-attacks", ["First attack in a queue", "Doctor explained panic", "Breathing through waves"], "Anil · 25 · Colombo"),
      paragraphs: [
        "During a supermarket queue, Anil's heart raced and vision narrowed. He thought he was dying.",
        "A doctor explained panic attacks. Breathing exercises and psychoeducation reduced fear of fear.",
        "Attacks still occur sometimes, but he knows the pattern — peak, pass, recover.",
      ],
    },
    si: {
      names: storyMeta("panic-attacks", ["Queue attack", "Doctor explain", "Breathing waves"], "අනිල් · 25"),
      paragraphs: [
        "supermarket queue heart race vision narrow dying thought.",
        "doctor panic explain breathing psychoeducation.",
        "attacks sometimes — peak pass recover pattern.",
      ],
    },
  },
  burnout: {
    en: {
      names: storyMeta("burnout", ["Crying in the carpark", "Medical leave", "Boundaries at work"], "Tharindu · 35 · Colombo"),
      paragraphs: [
        "Tharindu worked six-day weeks until he cried in the office carpark without knowing why.",
        "He took medical leave and saw a counsellor. Rest was not laziness — it was repair.",
        "He returned with clearer boundaries. Energy returned slowly, not all at once.",
      ],
    },
    si: {
      names: storyMeta("burnout", ["Carpark tears", "Medical leave", "Boundaries"], "තarindu · 35"),
      paragraphs: [
        "six-day weeks carpark cry without why.",
        "medical leave counsellor rest repair not laziness.",
        "boundaries clearer energy slow return.",
      ],
    },
  },
  "social-anxiety": {
    en: {
      names: storyMeta("social-anxiety", ["Dreading gatherings", "Gradual exposure", "Small social wins"], "Nethmi · 24 · Kandy"),
      paragraphs: [
        "Nethmi rehearsed conversations for hours and avoided parties. She felt permanently judged.",
        "Gradual exposure with a therapist and one trusted friend made gatherings possible in small doses.",
        "She still prefers quiet tables, but no longer cancels every invitation.",
      ],
    },
    si: {
      names: storyMeta("social-anxiety", ["Gatherings dread", "Exposure", "Social wins"], "නethmi · 24"),
      paragraphs: [
        "rehearse conversations avoid parties judged feel.",
        "exposure therapist friend gatherings small doses.",
        "quiet tables prefer — not cancel every invite.",
      ],
    },
  },
  sleep: {
    en: {
      names: storyMeta("sleep", ["Wide awake at 3am", "Sleep hygiene coaching", "Rhythm returned"], "Mohamed · 30 · Batticaloa"),
      paragraphs: [
        "Mohamed lay awake replaying the day. Morning felt like punishment.",
        "A GP ruled out physical causes and referred sleep hygiene coaching. Screens moved out of the bedroom.",
        "Sleep is not perfect, but most nights he rests. Mood followed.",
      ],
    },
    si: {
      names: storyMeta("sleep", ["3am awake", "Sleep hygiene", "Rhythm"], "මohamed · 30"),
      paragraphs: [
        "awake replay day morning punishment.",
        "GP physical ruled sleep hygiene screens out bedroom.",
        "not perfect most nights rest mood followed.",
      ],
    },
  },
  grief: {
    en: {
      names: storyMeta("grief", ["After Amma died", "Grief counselling", "Carrying stories forward"], "Ishara · 32 · Anuradhapura"),
      paragraphs: [
        "After her mother died, Ishara emptied rooms slowly. Grief came in waves at unexpected moments.",
        "A grief counsellor normalised her anger and numbness. She joined a support group.",
        "Loss remains, but she carries her mother's stories forward — not as failure, as love.",
      ],
    },
    si: {
      names: storyMeta("grief", ["Amma died", "Grief counselling", "Stories forward"], "ඉshara · 32"),
      paragraphs: [
        "mother died rooms empty grief waves unexpected.",
        "counsellor anger numbness normalised support group.",
        "loss remains stories forward love not failure.",
      ],
    },
  },
};

export function getExperiencePack(slug: TopicSlug, locale: Locale): ExperiencePack {
  const loc = packLocale(locale);
  const headings = HEADINGS[loc];
  const storyData = ALL_STORIES[slug][loc];
  const media = MEDIA[slug];
  const motivations = MOTIVATIONS[slug][loc];

  return {
    ...headings,
    categories: storiesFromParagraphs(loc, storyData.names, storyData.paragraphs),
    youtube: media.youtube,
    tiktok: media.tiktok,
    motivations,
  };
}
