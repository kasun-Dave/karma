import type { Locale, Messages } from "./types";
import en from "./locales/en";
import si from "./locales/si";
import hi from "./locales/hi";

export * from "./types";

const messages: Record<Locale, Messages> = { en, si, hi };

export function getMessages(locale: Locale): Messages {
  return messages[locale] ?? messages.en;
}

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "si" || value === "hi";
}
