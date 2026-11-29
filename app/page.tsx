import IntroSection from "@/components/sections/IntroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectSection from "@/components/sections/ProjectSection";
import ContactSection from "@/components/sections/ContactSection";
import SmoothSectionScroll from "@/components/SmoothSectionScroll";
import { projects } from "@/lib/data/projects";

export default function Home() {
  return (
    <>
      <SmoothSectionScroll />
      <main className="h-screen w-full snap-y snap-mandatory overflow-y-scroll">
        <IntroSection />
        <SkillsSection />
        {projects.map((project, projectIndex) => (
          <ProjectSection
            key={project.slug}
            project={project}
            projectNumber={projectIndex + 1}
          />
        ))}
        <ContactSection />
      </main>
    </>
  );
}
