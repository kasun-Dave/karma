"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Heart,
  Brain,
  BookOpen,
  Compass,
  Users,
  Shield,
  ChevronDown,
} from "lucide-react";
import { HeroGraphic } from "@/components/graphics/hero-graphic";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { SiteFooter } from "@/components/layout/site-nav";
import { useLocale } from "@/components/providers/locale-provider";

const faqs = [
  {
    q: "Is WAY a therapist or medical service?",
    a: "No. WAY is a self-reflection and wellbeing platform. It does not diagnose, prescribe, or replace professional care.",
  },
  {
    q: "Is my data private?",
    a: "Yes. Your data is private by default. You control what is stored and can export or delete it anytime.",
  },
  {
    q: "Does WAY support Sinhala and Hindi?",
    a: "Yes. WAY supports English, Sinhala, and Hindi, with architecture ready for global expansion.",
  },
  {
    q: "What happens if I share something urgent?",
    a: "WAY has safety architecture that recognizes crisis signals and gently directs you to immediate support resources.",
  },
];

export default function LandingPage() {
  const { t } = useLocale();

  const features = [
    { icon: Heart, title: t.landing.featureCheckins, description: t.landing.featureCheckinsDesc },
    { icon: Brain, title: t.landing.featureMeditation, description: t.landing.featureMeditationDesc },
    { icon: BookOpen, title: t.landing.featureJournal, description: t.landing.featureJournalDesc },
    { icon: Compass, title: t.landing.featureCompass, description: t.landing.featureCompassDesc },
    { icon: Users, title: t.landing.featureConsult, description: t.landing.featureConsultDesc },
  ];

  const steps = [
    { step: "01", title: t.landing.step1Title, description: t.landing.step1Desc },
    { step: "02", title: t.landing.step2Title, description: t.landing.step2Desc },
    { step: "03", title: t.landing.step3Title, description: t.landing.step3Desc },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <BrandLogo href="/" variant="hero" />
          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="hero" />
            <Link
              href="/login"
              className="text-sm text-hero-fg/70 hover:text-hero-fg transition-colors hidden sm:block"
            >
              {t.nav.signIn}
            </Link>
            <ThemeToggle />
            <ButtonLink href="/signup" variant="hero" size="sm">{t.nav.getStarted}</ButtonLink>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex flex-col items-center justify-start pt-24 pb-16 px-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full max-w-xl flex flex-col items-center text-center"
        >
          <HeroGraphic className="max-h-[min(42vh,340px)] w-full" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-4"
          >
            <h1 className="font-display text-4xl md:text-5xl font-light tracking-[0.3em] text-hero-fg uppercase">
              {t.brand.name}
            </h1>
            <p className="mt-2 text-sm text-hero-fg/80 tracking-wide max-w-sm mx-auto leading-relaxed">
              {t.brand.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 max-w-lg"
          >
            <h2 className="font-display text-xl md:text-2xl font-light text-hero-fg/90 mb-3">
              {t.landing.heroTitle}
            </h2>
            <p className="text-hero-fg/65 text-sm leading-relaxed mb-6">{t.landing.heroSubtitle}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink href="/signup" size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                  {t.nav.getStarted}
              </ButtonLink>
              <ButtonLink href="/home" variant="hero" size="lg" className="w-full sm:w-auto">
                  {t.mindMap.homeTopicsTitle}
              </ButtonLink>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-8 animate-chevron-bounce"
          >
            <ChevronDown className="h-5 w-5 text-hero-fg/40" />
          </motion.div>
        </motion.div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl text-center mb-4">{t.landing.featuresTitle}</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto">
            {t.landing.featuresSubtitle}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:border-primary/30 transition-colors">
                  <CardContent className="p-6">
                    <f.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="font-medium mb-2">{f.title}</h3>
                    <p className="text-sm text-muted-foreground">{f.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl text-center mb-12">{t.landing.howItWorks}</h2>
          <div className="space-y-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-6 items-start"
              >
                <span className="font-display text-4xl text-primary/30 shrink-0">{s.step}</span>
                <div>
                  <h3 className="text-lg font-medium mb-1">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Shield className="h-10 w-10 text-primary mx-auto mb-6" />
          <h2 className="font-display text-3xl mb-4">{t.landing.trustTitle}</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{t.landing.trustBody}</p>
          <p className="text-sm text-muted-foreground italic">{t.microcopy.privateSpace}</p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs text-muted-foreground text-center mb-2 uppercase tracking-wider">
            {t.landing.testimonialsLabel}
          </p>
          <h2 className="font-display text-3xl text-center mb-12">{t.landing.testimonialsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { quote: "WAY helped me notice patterns I had been ignoring for months.", name: "Sample user, Colombo" },
              { quote: "The check-ins feel gentle, not like another task on my list.", name: "Sample user, Kandy" },
            ].map((item) => (
              <Card key={item.name} className="border-border/50">
                <CardContent className="p-6">
                  <p className="text-sm italic text-muted-foreground mb-4">&ldquo;{item.quote}&rdquo;</p>
                  <p className="text-xs text-muted-foreground">— {item.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl text-center mb-12">{t.landing.faqTitle}</h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-border pb-6">
                <h3 className="font-medium mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 text-center">
        <h2 className="font-display text-3xl text-hero-fg mb-4">{t.landing.ctaTitle}</h2>
        <p className="text-hero-fg/60 mb-8 max-w-md mx-auto">{t.microcopy.welcomeCard}</p>
        <ButtonLink href="/signup" size="lg" className="bg-primary hover:bg-primary/90">{t.nav.beginCheckIn}</ButtonLink>
      </section>

      <SiteFooter />
    </div>
  );
}
