export type Locale = "en" | "si" | "hi";

export interface Messages {
  brand: {
    name: string;
    expanded: string;
    tagline: string;
    featureName: string;
  };
  nav: {
    home: string;
    mindCompass: string;
    mindMap: string;
    meditate: string;
    journal: string;
    insights: string;
    consult: string;
    profile: string;
    support: string;
    more: string;
    emergencySupport: string;
    checkIn: string;
    beginCheckIn: string;
    signIn: string;
    getStarted: string;
  };
  footer: {
    privacy: string;
    terms: string;
    safety: string;
    contact: string;
    disclaimer: string;
  };
  landing: {
    heroTitle: string;
    heroSubtitle: string;
    exploreMeditation: string;
    featuresTitle: string;
    featuresSubtitle: string;
    howItWorks: string;
    trustTitle: string;
    trustBody: string;
    testimonialsLabel: string;
    testimonialsTitle: string;
    faqTitle: string;
    ctaTitle: string;
    featureCheckins: string;
    featureCheckinsDesc: string;
    featureMeditation: string;
    featureMeditationDesc: string;
    featureJournal: string;
    featureJournalDesc: string;
    featureCompass: string;
    featureCompassDesc: string;
    featureConsult: string;
    featureConsultDesc: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  microcopy: {
    noPressure: string;
    pauseProgress: string;
    patternsTime: string;
    notToday: string;
    lighterMinutes: string;
    privateSpace: string;
    welcomeCard: string;
    insightsDisclaimer: string;
    notMedicalAdvice: string;
  };
  emotions: {
    calm: string;
    heavy: string;
    anxious: string;
    tired: string;
    hopeful: string;
    restless: string;
    numb: string;
    grateful: string;
  };
  needs: {
    calm: string;
    clarity: string;
    motivation: string;
    comfort: string;
    connection: string;
    rest: string;
  };
  pages: {
    dailyCheckIn: string;
    howArriving: string;
    checkInComplete: string;
    returnHome: string;
    profileSettings: string;
    language: string;
  };
  language: {
    label: string;
    en: string;
    si: string;
    hi: string;
  };
  home: {
    heroTag: string;
    heroTitleLead: string;
    heroTitleOutline: string;
    heroTitleEnd: string;
    exploreCatalog: string;
    statValue: string;
    statLabel: string;
    weeklyLabel: string;
    weeklyTitle: string;
    featuredTitle: string;
    featuredSubtitle: string;
    seeAllTopics: string;
    topicsSectionLabel: string;
  };
  mindMap: {
    pageTitle: string;
    pageSubtitle: string;
    backToMap: string;
    exploreTopic: string;
    optionalActivity: string;
    humanStory: string;
    whatCanHelp: string;
    keyboardHint: string;
    homeCardTitle: string;
    homeCardDesc: string;
    homeCardButton: string;
    homeTopicsTitle: string;
    homeTopicsSubtitle: string;
    viewAsMap: string;
    notFound: string;
    progressOf: string;
  };
  apple: {
    signIn: string;
    healthTitle: string;
    healthDesc: string;
    connectPrompt: string;
    connectButton: string;
    connected: string;
    accountLabel: string;
    lastSync: string;
    chooseMetrics: string;
    syncNow: string;
    disconnect: string;
    privacyNote: string;
    webLimitNote: string;
    metrics: {
      sleep: string;
      steps: string;
      heartRate: string;
      mindfulMinutes: string;
      activityRings: string;
    };
  };
}

export const LOCALES: { code: Locale; native: string; short: string }[] = [
  { code: "en", native: "English", short: "EN" },
  { code: "si", native: "සිංහල", short: "සි" },
  { code: "hi", native: "हिन्दी", short: "हि" },
];

export const LOCALE_STORAGE_KEY = "way-locale";
