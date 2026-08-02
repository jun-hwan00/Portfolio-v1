import Image from "next/image";
import type { Project, ProjectSlideData } from "@/lib/data/projects";

function SlideMedia({ image, code }: { image?: string; code?: string }) {
  if (!image && !code) return null;

  return (
    <div className="flex w-full flex-col gap-4 lg:w-1/2">
      {image ? (
        <div className="overflow-hidden rounded-2xl bg-neutral-50">
          <Image
            src={image}
            alt=""
            width={640}
            height={400}
            className="h-auto w-full object-cover"
          />
        </div>
      ) : (
        <div className="flex h-56 w-full items-center justify-center rounded-2xl bg-neutral-50 text-sm text-gray">
          이미지 준비 중
        </div>
      )}

      {code !== undefined && (
        <pre className="overflow-x-auto rounded-2xl bg-neutral-900 p-4 text-xs text-neutral-100">
          <code>{code || "// 코드 준비 중"}</code>
        </pre>
      )}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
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
  );
}

interface ProjectSlideProps {
  project: Project;
  slide: ProjectSlideData;
  slideIndex: number;
}

export default function ProjectSlide({
  project,
  slide,
  slideIndex,
}: ProjectSlideProps) {
  const sectionId = `project-${project.slug}-${slideIndex}`;

  return (
    <section
      id={sectionId}
      className="flex h-screen w-full snap-start flex-col justify-center gap-10 overflow-y-auto px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:gap-16 lg:px-24"
    >
      <div className="w-full text-left lg:w-1/2">
        <p className="text-xs text-gray">
          {project.company} · {project.period}
        </p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {project.title}
        </h3>

        {slide.type === "overview" && (
          <>
            <p className="mt-3 text-sm text-gray sm:text-base">
              {slide.summary}
            </p>
            <ProjectLinks project={project} />
          </>
        )}

        {slide.type === "details" && (
          <>
            <p className="mt-3 text-sm font-semibold text-blue">
              {slide.heading}
            </p>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-neutral-900">
              {slide.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </>
        )}

        {slide.type === "code" && (
          <>
            <p className="mt-3 text-sm font-semibold text-blue">
              {slide.heading}
            </p>
            {slide.description && (
              <p className="mt-2 text-sm text-gray">{slide.description}</p>
            )}
          </>
        )}
      </div>

      <SlideMedia
        image={slide.type !== "code" ? slide.image : undefined}
        code={
          slide.type === "code"
            ? slide.codeSnippet.code
            : slide.type === "details"
              ? slide.codeSnippet?.code
              : undefined
        }
      />
    </section>
  );
}
