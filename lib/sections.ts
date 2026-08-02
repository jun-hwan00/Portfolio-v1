export type SectionId = "intro" | "skills" | "projects" | "contact";

export interface SectionMeta {
  id: SectionId;
  label: string;
}

export const sections: SectionMeta[] = [
  { id: "intro", label: "소개" },
  { id: "skills", label: "핵심역량" },
  { id: "projects", label: "프로젝트" },
  { id: "contact", label: "마무리" },
];
