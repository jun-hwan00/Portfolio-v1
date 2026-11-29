import type { ReactNode } from "react";
import Image from "next/image";
import type {
  CaseSlide,
  DetailsSlide,
  OverviewSlide,
  Project,
  ProjectSlideData,
} from "@/lib/data/projects";

function SlideMedia({ image, code }: { image?: string; code?: string }) {
  if (!image && !code) return null;

  return (
    <div className="flex w-full flex-col gap-4 lg:w-1/2">
      {image && (
        <div className="overflow-hidden rounded-2xl bg-neutral-50">
          <Image
            src={image}
            alt=""
            width={640}
            height={400}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {code && (
        <pre className="overflow-x-auto rounded-2xl bg-neutral-900 p-5 text-[11px] leading-relaxed text-neutral-100 sm:text-xs">
          <code>{code}</code>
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

function OverviewContent({
  slide,
  project,
}: {
  slide: OverviewSlide;
  project: Project;
}) {
  return (
    <>
      {slide.badge && (
        <span className="mt-4 inline-block rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold text-blue">
          {slide.badge}
        </span>
      )}
      <p className="mt-4 text-sm leading-relaxed text-gray sm:text-base">
        {slide.summary}
      </p>

      <dl className="mt-5 space-y-1.5 text-sm">
        <div className="flex gap-3">
          <dt className="w-10 shrink-0 font-semibold text-neutral-900">역할</dt>
          <dd className="text-neutral-700">{slide.role}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-10 shrink-0 font-semibold text-neutral-900">팀</dt>
          <dd className="text-neutral-700">{slide.team}</dd>
        </div>
      </dl>

      <ul className="mt-4 flex flex-wrap gap-2">
        {slide.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700"
          >
            {tech}
          </li>
        ))}
      </ul>

      <ProjectLinks project={project} />
    </>
  );
}

function OverviewMetrics({ slide }: { slide: OverviewSlide }) {
  if (!slide.metrics?.length) return null;

  return (
    <div className="grid w-full grid-cols-3 gap-3 lg:w-1/2">
      {slide.metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-2xl border border-neutral-200 px-4 py-6 text-center"
        >
          <p className="text-2xl font-bold tracking-tight text-blue sm:text-3xl">
            {metric.value}
          </p>
          <p className="mt-1 text-xs text-gray sm:text-sm">{metric.label}</p>
        </div>
      ))}
    </div>
  );
}

function DetailsContent({ slide }: { slide: DetailsSlide }) {
  return (
    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-neutral-800">
      {slide.details.map((detail) => (
        <li key={detail} className="flex gap-2">
          <span aria-hidden className="text-blue">
            •
          </span>
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  );
}

function CaseBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wider text-gray">{label}</p>
      <div className="mt-1 text-sm leading-relaxed text-neutral-800">{children}</div>
    </div>
  );
}

function CaseContent({ slide }: { slide: CaseSlide }) {
  return (
    <div className="mt-5 space-y-3.5">
      <CaseBlock label="문제">{slide.problem}</CaseBlock>
      <CaseBlock label="고민한 선택지">
        <ul className="space-y-1">
          {slide.approach.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="text-blue">
                →
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CaseBlock>
      <CaseBlock label="해결">{slide.solution}</CaseBlock>
      <div className="rounded-xl bg-blue/5 px-4 py-3">
        <p className="text-xs font-semibold tracking-wider text-blue">결과</p>
        <p className="mt-1 text-sm font-medium text-neutral-900">{slide.result}</p>
      </div>
    </div>
  );
}

interface ProjectSlideProps {
  project: Project;
  slide: ProjectSlideData;
  slideIndex: number;
  projectNumber: number;
}

export default function ProjectSlide({
  project,
  slide,
  slideIndex,
  projectNumber,
}: ProjectSlideProps) {
  const sectionId = `project-${project.slug}-${slideIndex}`;
  const isFirstSlideOverall = projectNumber === 1 && slideIndex === 0;
  const isOverview = slide.type === "overview";

  return (
    <section
      id={sectionId}
      className="flex h-screen w-full snap-start flex-col justify-center gap-8 px-6 py-20 sm:px-10 lg:px-24"
    >
      {isFirstSlideOverall && (
        <p className="text-center text-2xl font-medium text-blue">
          프로젝트 상세
        </p>
      )}

      <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
        <div className="w-full text-left lg:w-1/2">
          <p className="text-sm font-medium text-blue">
            프로젝트 {projectNumber}
            <span className="text-gray">
              {" "}
              · {project.company} · {project.period}
            </span>
          </p>

          {isOverview ? (
            <h3 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              {project.title}
            </h3>
          ) : (
            <>
              <p className="mt-2 text-xs font-semibold tracking-wider text-gray">
                {project.title} · {slide.category}
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
                {slide.heading}
              </h3>
            </>
          )}

          {slide.type === "overview" && (
            <OverviewContent slide={slide} project={project} />
          )}
          {slide.type === "details" && <DetailsContent slide={slide} />}
          {slide.type === "case" && <CaseContent slide={slide} />}
        </div>

        {slide.type === "overview" ? (
          <OverviewMetrics slide={slide} />
        ) : (
          <SlideMedia
            image={slide.type === "details" ? slide.image : undefined}
            code={slide.codeSnippet?.code}
          />
        )}
      </div>
    </section>
  );
}
