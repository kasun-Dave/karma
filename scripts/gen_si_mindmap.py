# -*- coding: utf-8 -*-
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "src/data/mind-map/locales/si.ts"

HEADER = '''import type { MindMapLocaleContent } from "../types";

const shared = {
  feelLikeHeading: "මෙය දැනෙන්නට පුළුවන් ආකාර",
  symptomsHeading: "සාමාන්‍ය ලක්ෂණ",
  symptomsNote:
    "මිනිසුන්ට මේවා විවිධ ආකාරයෙන් අත්විඳිය හැක. ලක්ෂණ එකක් හෝ කිහිපයක් තිබීමෙන් පමණක් යම් තත්ත්වයක් තහවුරු නොවේ.",
  g: {
    emotional: "හැඟීම් සම්බන්ධ ලක්ෂණ",
    physical: "ශාරීරික ලක්ෂණ",
    thoughts: "සිතුවිලි රටා",
    dailyLife: "දිනපතා ජීවිතයේ වෙනස්කම්",
  },
  mindLensDisclaimer:
    "මෙය ස්වයං-සොයාබැලීමේ මෙවලමක් පමණි. මෙය වෛද්‍ය හෝ සායනික ඇගයීමක් නොවේ.",
  mindLensProgress: "ප්‍රශ්න {current} / {total}",
  mindLensSubmit: "පිළිබිඹිය බලන්න",
  supportHeading: "උපකාර විය හැකි දේ",
  supportPathway: [
    "ඔබ විශ්වාස කරන කෙනෙකු සමඟ කතා කරන්න",
    "උපදේශකයෙකු හෝ මනෝවිද්‍යාඥයෙකු සමඟ කතා කරන්න",
    "නින්ද සහ දෛනික රටාවට සහාය දෙන්න",
    "මෘදු ශාරීරික චලනයන් කරන්න",
    "දිනපොත ලිවීම හෝ හැඟීම් සටහන් කිරීම",
    "ඖෂධ භාවිතය සුදුසුකම් ලත් වෛද්‍යවරයෙකු හෝ මනෝ වෛද්‍යවරයෙකුගේ උපදෙස් මත පමණි",
    "කෙනෙකු අවදානමක සිටින විට හදිසි සහාය ලබාගන්න",
  ],
  urgentHeading: "හදිසි සහාය අවශ්‍ය විය හැකි අවස්ථා",
  urgentSigns: [
    "තමන්ට හානි කරගැනීම පිළිබඳ සිතුවිලි ඇතිවීම",
    "තමන් ආරක්ෂිත නැති බවක් දැනීම",
    "අන් අයට නොපෙනෙන හෝ නොඇසෙන දේවල් පෙනීම හෝ ඇසීම",
    "යථාර්ථයෙන් ඈත් වී සිටින බවක් දැනීම",
    "ආහාර, නින්ද, පිරිසිදුකම හෝ මූලික දිනපතා කටයුතු කළමනාකරණය කිරීමට අපහසු වීම",
    "අතිශය මනෝභාව වෙනස්කම්, අනාරක්ෂිත ක්‍රියා කිරීමට ඇති ආවේග, හෝ අවදානම් හැසිරීම්",
  ],
  urgentCta: "හදිසි සහාය සම්පත් බලන්න",
  relatedHeading: "සම්බන්ධ අත්දැකීම්",
  storyLabel: "සාමාන්‍ය අත්දැකීම් ඇසුරින් නිර්මාණය කළ කල්පිත සංකලිත කතාවක්.",
  activityComplete: "මෙම මෘදු විරාමය ගැනීමට ස්තූතියි.",
};

const mindLensResults = {
  gentle:
    "ඔබ මේ දිනවල අභියෝගාත්මක කාලයක් හරහා ගමන් කරමින් සිටිය හැක. ඔබ හැඟෙන ආකාරය නිරීක්ෂණය කිරීමම අර්ථවත් පියවරක්.",
  moderate:
    "ඔබගේ පිළිතුරු අනුව පීඩනය ඔබගේ දිනපතා ජීවිතයට බලපාන බවක් පෙනෙන්නට පුළුවන්. ඔබ විශ්වාස කරන කෙනෙකු සමඟ කතා කිරීම ප්‍රයෝජනවත් ඊළඟ පියවරක් විය හැක.",
  elevated:
    "ඔබ දැන් බොහෝ දේ දරා සිටින බව පෙනේ. උපදේශකයෙකු, මනෝවිද්‍යාඥයෙකු, හෝ ඔබ විශ්වාස කරන කෙනෙකු සමඟ සම්බන්ධ වීම අර්ථවත් සහායක් විය හැක.",
};

const questions = [
  {
    id: "q1",
    type: "slider" as const,
    prompt: "මේ දිනවල දිනපතා කටයුතු කිරීම කෙතරම් බරක් ලෙස දැනෙනවාද?",
    lowLabel: "සැහැල්ලු",
    highLabel: "ඉතා බර",
  },
  {
    id: "q2",
    type: "emoji" as const,
    prompt: "මේ කාලයේ ඔබගේ මනෝභාවයට හොඳම ගැලපෙන්නේ කුමක්ද?",
    emojis: [
      { value: 1, symbol: "🌤", label: "බොහෝ විට ස්ථාවර" },
      { value: 3, symbol: "🌥", label: "ඉහළ-පහළ" },
      { value: 5, symbol: "🌧", label: "නිතර අඩු" },
      { value: 7, symbol: "⛈", label: "ඉතා අපහසු" },
    ],
  },
  {
    id: "q3",
    type: "slider" as const,
    prompt: "ඔබ අවට සිටින අය සමඟ කෙතරම් සම්බන්ධිත බවක් දැනෙනවාද?",
    lowLabel: "සම්බන්ධිත",
    highLabel: "ඉතා ඈත්",
  },
  {
    id: "q4",
    type: "slider" as const,
    prompt: "උදෑසන බොහෝ විට කෙතරම් විවේකයක් දැනෙනවාද?",
    lowLabel: "විවේක",
    highLabel: "ඉතා මහන්සි",
  },
  {
    id: "q5",
    type: "emoji" as const,
    prompt: "කනස්සල්ලවල් මනසට කෙතරම් නිතර එනවාද?",
    emojis: [
      { value: 1, symbol: "🍃", label: "කලාතුරකින්" },
      { value: 3, symbol: "🌿", label: "සමහර විට" },
      { value: 5, symbol: "🌀", label: "නිතර" },
      { value: 7, symbol: "💫", label: "සෑම විටටම ආසන්න වශයෙන්" },
    ],
  },
  {
    id: "q6",
    type: "slider" as const,
    prompt: "ළඟ කාලය ගැන කෙතරම් බලාපොරොත්තුවක් දැනෙනවාද?",
    lowLabel: "බලාපොරොත්තු",
    highLabel: "අවිනිශ්චිත",
  },
];

function build(
  title: string,
  shortDescription: string,
  heroExplanation: string,
  feelLike: string[],
  symptoms: MindMapLocaleContent["depression"]["symptomGroups"],
  activity: {
    title: string;
    instructions: string;
    type: MindMapLocaleContent["depression"]["activity"]["type"];
  },
  story: string[]
): MindMapLocaleContent["depression"] {
  return {
    title,
    shortDescription,
    heroExplanation,
    feelLike,
    feelLikeHeading: shared.feelLikeHeading,
    symptomsHeading: shared.symptomsHeading,
    symptomsNote: shared.symptomsNote,
    symptomGroups: symptoms,
    mindLens: {
      title: "මනසට එල්ලවන කාචය",
      disclaimer: shared.mindLensDisclaimer,
      progressLabel: shared.mindLensProgress,
      submitLabel: shared.mindLensSubmit,
      questions,
      results: mindLensResults,
    },
    activity: { ...activity, completeLabel: shared.activityComplete },
    story: { label: shared.storyLabel, paragraphs: story },
    supportHeading: shared.supportHeading,
    supportPathway: shared.supportPathway,
    urgentHeading: shared.urgentHeading,
    urgentSigns: shared.urgentSigns,
    urgentCta: shared.urgentCta,
    relatedHeading: shared.relatedHeading,
  };
}

export const siTopics: MindMapLocaleContent = {
'''

FOOTER = '''
};

export default siTopics;
'''


def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')


def fmt_list(items, indent=4):
    pad = " " * indent
    return "[\n" + ",\n".join(f'{pad}"{esc(i)}"' for i in items) + ",\n    ]"


def fmt_symptoms(sym):
    parts = []
    for key in ["emotional", "physical", "thoughts", "dailyLife"]:
        items = ",\n          ".join(f'"{esc(i)}"' for i in sym[key])
        parts.append(
            f'''      {key}: {{
        label: shared.g.{key},
        items: [
          {items},
        ],
      }}'''
        )
    return ",\n".join(parts)


def fmt_topic(t):
    return f'''  {t["key"]}: build(
    "{esc(t["title"])}",
    "{esc(t["short"])}",
    "{esc(t["hero"])}",
    {fmt_list(t["feel"])},
    {{
{fmt_symptoms(t["symptoms"])}
    }},
    {{
      title: "{esc(t["activity_title"])}",
      instructions: "{esc(t["activity_instr"])}",
      type: "{t["activity_type"]}",
    }},
    {fmt_list(t["story"])}
  ),'''


from si_topics_data import TOPICS  # noqa: E402

body = "\n".join(fmt_topic(t) for t in TOPICS)
OUT.write_text(HEADER + body + FOOTER, encoding="utf-8")
print(f"Wrote {OUT} ({OUT.stat().st_size} bytes, {len(TOPICS)} topics)")
