import { projects } from "@/lib/data/projects";

export type SectionId =
  | "intro"
  | "skills"
  | `project-${string}`
  | "contact";

export interface SectionMeta {
  id: SectionId;
  label: string;
}

export const sections: SectionMeta[] = [
  { id: "intro", label: "소개" },
  { id: "skills", label: "핵심역량" },
  ...projects.map((project) => ({
    id: `project-${project.slug}` as SectionId,
    label: project.title,
  })),
  { id: "contact", label: "마무리" },
];

export const slideElementIds = [
  "intro",
  "skills",
  ...projects.flatMap((project) =>
    project.slides.map((_, index) => `project-${project.slug}-${index}`)
  ),
  "contact",
];

export function resolveNavSectionId(elementId: string): SectionId {
  const match = elementId.match(/^project-(.+)-\d+$/);
  if (match) {
    return `project-${match[1]}` as SectionId;
  }
  return elementId as SectionId;
}
