export type SectionId =
  | "intro"
  | "skills"
  | "projects"
  | "experience"
  | "contact";

export interface SectionMeta {
  id: SectionId;
  label: string;
}

export const sections: SectionMeta[] = [
  { id: "intro", label: "소개" },
  { id: "skills", label: "핵심역량" },
  { id: "projects", label: "프로젝트" },
  { id: "experience", label: "경력" },
  { id: "contact", label: "마무리" },
];
