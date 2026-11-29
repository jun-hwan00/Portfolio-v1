import type { Language } from "@/lib/LanguageContext";

export const headerText: Record<Language, { role: string; name: string }> = {
  ko: { role: "웹 서비스 개발자", name: "장준환" },
  en: { role: "Web Service Developer", name: "Jangjunhwan" },
};

export const fixedSectionLabels: Record<
  Language,
  Record<"intro" | "skills" | "contact", string>
> = {
  ko: {
    intro: "소개",
    skills: "핵심역량",
    contact: "마무리",
  },
  en: {
    intro: "Intro",
    skills: "Skills",
    contact: "Contact",
  },
};
