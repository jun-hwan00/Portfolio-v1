"use client";

import { useState } from "react";
import type { Project } from "@/lib/data/projects";
import { ProjectOverview, type DetailSlideData } from "./ProjectSlide";
import ProjectDetailModal from "./ProjectDetailModal";

interface ProjectSectionProps {
  project: Project;
  projectNumber: number;
}

export default function ProjectSection({
  project,
  projectNumber,
}: ProjectSectionProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const overview = project.slides.find((slide) => slide.type === "overview");
  const detailSlides = project.slides.filter(
    (slide): slide is DetailSlideData => slide.type !== "overview"
  );

  if (!overview) return null;

  return (
    <section
      id={`project-${project.slug}`}
      className="flex h-screen w-full snap-start flex-col justify-center gap-8 px-6 py-20 sm:px-10 lg:px-24"
    >
      {projectNumber === 1 && (
        <p className="text-center text-2xl font-medium text-blue">
          프로젝트 상세
        </p>
      )}

      <ProjectOverview
        project={project}
        slide={overview}
        projectNumber={projectNumber}
        action={
          detailSlides.length > 0 && (
            <button
              type="button"
              onClick={() => setIsDetailOpen(true)}
              className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              프로젝트 살펴보기 →
            </button>
          )
        }
      />

      {isDetailOpen && (
        <ProjectDetailModal
          project={project}
          slides={detailSlides}
          onClose={() => setIsDetailOpen(false)}
        />
      )}
    </section>
  );
}
