import type { Language } from "@/lib/LanguageContext";
import type { SectionId } from "@/lib/sections";

export const headerText: Record<Language, { role: string; name: string }> = {
  ko: { role: "프론트엔드 개발자", name: "장준환" },
  en: { role: "Frontend Developer", name: "Jangjunhwan" },
};

export const sectionLabels: Record<Language, Record<SectionId, string>> = {
  ko: {
    intro: "소개",
    skills: "핵심역량",
    projects: "프로젝트",
    experience: "경력",
    contact: "마무리",
  },
  en: {
    intro: "Intro",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
  },
};
