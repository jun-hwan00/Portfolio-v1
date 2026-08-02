import { projects } from "@/lib/data/projects";
import Accordion from "@/components/Accordion";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="flex h-screen w-full snap-start flex-col items-center justify-center overflow-y-auto px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-xl font-medium text-blue">프로젝트 상세</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        주요 프로젝트의 세부 사항을 확인해보세요
      </h2>

      <div className="mt-12 w-full max-w-2xl space-y-4 text-left">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-xl border border-neutral-200 p-5"
          >
            <Accordion
              summary={
                <span>
                  <span className="font-semibold text-neutral-900">
                    {project.title}
                  </span>{" "}
                  <span className="text-xs text-gray">
                    {project.company} · {project.period}
                  </span>
                  <p className="mt-1 text-sm text-gray">{project.summary}</p>
                </span>
              }
            >
              <ul className="list-inside list-disc space-y-1.5">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-neutral-900 underline underline-offset-4 transition-colors hover:text-blue"
                    >
                      배포 URL
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-neutral-900 underline underline-offset-4 transition-colors hover:text-blue"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  );
}
