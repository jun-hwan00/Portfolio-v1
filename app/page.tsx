import IntroSection from "@/components/sections/IntroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectSlide from "@/components/sections/ProjectSlide";
import ContactSection from "@/components/sections/ContactSection";
import { projects } from "@/lib/data/projects";

export default function Home() {
  return (
    <main className="h-screen w-full snap-y snap-mandatory overflow-y-scroll">
      <IntroSection />
      <SkillsSection />
      {projects.map((project, projectIndex) =>
        project.slides.map((slide, slideIndex) => (
          <ProjectSlide
            key={`${project.slug}-${slideIndex}`}
            project={project}
            slide={slide}
            slideIndex={slideIndex}
            projectNumber={projectIndex + 1}
          />
        ))
      )}
      <ContactSection />
    </main>
  );
}
