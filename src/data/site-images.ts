/** Wellbeing photography used across bento layouts */
export const SITE_IMAGES = {
  elderJoy: {
    src: "/images/wellbeing/elder-joy.png",
    alt: "Elderly woman laughing warmly in golden sunlight",
    /** Face anchor for object-cover crops */
    focus: "50% 35%",
  },
  forestSmile: {
    src: "/images/wellbeing/forest-smile.png",
    alt: "Young woman smiling peacefully in a forest",
    focus: "50% 92%",
  },
  cafeSriLanka: {
    src: "/images/wellbeing/cafe-sri-lanka.png",
    alt: "Woman relaxing at a Sri Lankan organic coffee shop",
    focus: "50% 25%",
  },
  floralPortrait: {
    src: "/images/wellbeing/floral-portrait.png",
    alt: "Smiling woman in a floral off-shoulder top",
    focus: "50% 30%",
  },
  childLaugh: {
    src: "/images/wellbeing/child-laugh.png",
    alt: "Child laughing joyfully outdoors in soft light",
    focus: "50% 72%",
  },
  glassesSmile: {
    src: "/images/wellbeing/glasses-smile.png",
    alt: "Young woman with glasses smiling brightly",
    focus: "50% 35%",
  },
  coupleLaugh: {
    src: "/images/wellbeing/couple-laugh.png",
    alt: "Couple sharing a warm laugh together",
    focus: "50% 40%",
  },
  beachJoy: {
    src: "/images/wellbeing/beach-joy.png",
    alt: "Woman enjoying a tropical beach moment",
    focus: "50% 30%",
  },
  gardenPeace: {
    src: "/images/wellbeing/garden-peace.png",
    alt: "Woman at peace in a lush garden setting",
    focus: "50% 35%",
  },
} as const;

export type SiteImageKey = keyof typeof SITE_IMAGES;

export const PAGE_IMAGES: Record<string, SiteImageKey> = {
  home: "elderJoy",
  "mind-map": "gardenPeace",
  "check-in": "childLaugh",
  journal: "glassesSmile",
  meditate: "forestSmile",
  insights: "coupleLaugh",
  consult: "cafeSriLanka",
  "mind-compass": "beachJoy",
  profile: "floralPortrait",
  crisis: "elderJoy",
};

export function getSiteImage(key: SiteImageKey) {
  return SITE_IMAGES[key];
}

const IMAGE_KEYS = Object.keys(SITE_IMAGES) as SiteImageKey[];

export function getTopicImage(slug: string): SiteImageKey {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = (hash + slug.charCodeAt(i)) % IMAGE_KEYS.length;
  return IMAGE_KEYS[hash] ?? "gardenPeace";
}
