import type { Metadata } from "next";
import type { ReactNode } from "react";
import IntroSection from "@/components/sections/IntroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import {
  ProjectOverview,
  ProjectSlideBody,
  type DetailSlideData,
} from "@/components/sections/ProjectSlide";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "장준환 | 포트폴리오 (PDF)",
  robots: { index: false, follow: false },
};

const SITE_URL = "https://junhwan.vercel.app";

function PrintPage({ children, footer = true }: { children: ReactNode; footer?: boolean }) {
  return (
    <div className="print-page relative flex flex-col justify-center overflow-hidden px-16 py-12">
      {children}
      {footer && (
        <p className="absolute bottom-6 right-10 text-xs text-gray">{SITE_URL}</p>
      )}
    </div>
  );
}

export default function PrintPortfolio() {
  return (
    <div className="print-doc w-full">
      <PrintPage footer={false}>
        <IntroSection />
        <p className="absolute bottom-12 left-0 right-0 text-center text-sm text-gray">
          포트폴리오 사이트 ·{" "}
          <a href={SITE_URL} className="font-semibold text-blue underline underline-offset-4">
            {SITE_URL.replace("https://", "")}
          </a>
        </p>
      </PrintPage>

      <PrintPage>
        <SkillsSection />
      </PrintPage>

      {projects.map((project, projectIndex) => {
        const overview = project.slides.find((slide) => slide.type === "overview");
        const detailSlides = project.slides.filter(
          (slide): slide is DetailSlideData => slide.type !== "overview",
        );
        if (!overview) return null;

        return [
          <PrintPage key={`${project.slug}-overview`}>
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
              <p className="text-center text-2xl font-medium text-blue">프로젝트 상세</p>
              <ProjectOverview
                project={project}
                slide={overview}
                projectNumber={projectIndex + 1}
              />
            </div>
          </PrintPage>,
          ...detailSlides.map((slide, slideIndex) => (
            <PrintPage key={`${project.slug}-${slideIndex}`}>
              <div className="mx-auto w-full max-w-6xl">
                <p className="mb-6 text-sm font-semibold text-neutral-900">
                  {project.title}
                  <span className="font-medium text-gray">
                    {" "}
                    · {slide.category} · {slideIndex + 1} / {detailSlides.length}
                  </span>
                </p>
                <ProjectSlideBody slide={slide} />
              </div>
            </PrintPage>
          )),
        ];
      })}

      <PrintPage footer={false}>
        <ContactSection />
      </PrintPage>
    </div>
  );
}
