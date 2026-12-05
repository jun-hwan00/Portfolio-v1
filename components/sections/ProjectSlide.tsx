import type { ReactNode } from "react";
import CodeBlock from "./CodeBlock";
import ScreenshotFrame from "./ScreenshotFrame";
import type {
  CaseSlide,
  CodeSnippet,
  DetailsSlide,
  OverviewSlide,
  Project,
  SlideImage,
} from "@/lib/data/projects";

export type DetailSlideData = DetailsSlide | CaseSlide;

/** 연속된 폰 화면은 한 줄로 묶고, 브라우저 화면은 하나씩 배치 */
function groupImages(images: SlideImage[]) {
  const groups: { frame: SlideImage["frame"]; images: SlideImage[] }[] = [];
  for (const image of images) {
    const last = groups[groups.length - 1];
    if (image.frame === "phone" && last?.frame === "phone") {
      last.images.push(image);
    } else {
      groups.push({ frame: image.frame, images: [image] });
    }
  }
  return groups;
}

function SlideMedia({
  images,
  code,
}: {
  images?: SlideImage[];
  code?: CodeSnippet;
}) {
  if (!images?.length && !code) return null;

  return (
    <div className="slide-media flex w-full flex-col gap-6 lg:w-1/2">
      {groupImages(images ?? []).map((group) =>
        group.frame === "phone" ? (
          <div
            key={group.images[0].src}
            className="phone-row grid items-start justify-center gap-3"
            style={{
              gridTemplateColumns:
                group.images.length >= 3
                  ? "repeat(3, minmax(0, 1fr))"
                  : `repeat(${group.images.length}, minmax(0, 220px))`,
            }}
          >
            {group.images.map((image) => (
              <ScreenshotFrame key={image.src} image={image} />
            ))}
          </div>
        ) : (
          group.images.map((image) => (
            <ScreenshotFrame key={image.src} image={image} />
          ))
        ),
      )}

      {code && <CodeBlock snippet={code} />}
    </div>
  );
}

function ProjectBadge({ project, badge }: { project: Project; badge: string }) {
  const className =
    "mt-4 inline-flex items-center gap-1 rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold text-blue";

  if (!project.liveUrl) return <span className={className}>{badge}</span>;

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noreferrer"
      className={`${className} transition-colors hover:bg-blue/20`}
    >
      {badge}
      <span aria-hidden>↗</span>
    </a>
  );
}

function OverviewMetrics({ slide }: { slide: OverviewSlide }) {
  if (!slide.metrics?.length) return null;

  return (
    <div className="grid w-full grid-cols-3 gap-3">
      {slide.metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-2xl border border-neutral-200 px-4 py-3 text-center"
        >
          <p className="text-xl font-bold tracking-tight text-blue sm:text-2xl">
            {metric.value}
          </p>
          <p className="mt-0.5 text-xs text-gray">{metric.label}</p>
        </div>
      ))}
    </div>
  );
}

export function ProjectOverview({
  project,
  slide,
  projectNumber,
  action,
}: {
  project: Project;
  slide: OverviewSlide;
  projectNumber: number;
  action?: ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:gap-14">
      <div className="w-full text-left lg:w-1/2">
        <p className="text-sm font-medium text-blue">
          프로젝트 {projectNumber}
          <span className="text-gray">
            {" "}
            · {project.company} · {project.period}
          </span>
        </p>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          {project.title}
        </h3>

        {slide.badge && <ProjectBadge project={project} badge={slide.badge} />}
        <p className="mt-4 text-sm leading-relaxed text-gray sm:text-base">
          {slide.summary}
        </p>

        <dl className="mt-5 space-y-1.5 text-sm">
          <div className="flex gap-3">
            <dt className="w-10 shrink-0 font-semibold text-neutral-900">
              역할
            </dt>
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

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block text-sm font-semibold text-neutral-900 underline underline-offset-4 transition-colors hover:text-blue"
          >
            GitHub
          </a>
        )}
      </div>

      <div className="flex w-full flex-col items-center gap-6 lg:w-1/2">
        {slide.image && <ScreenshotFrame image={slide.image} centerCaption />}
        <OverviewMetrics slide={slide} />
        {action}
      </div>
    </div>
  );
}

function DetailsContent({ slide }: { slide: DetailsSlide }) {
  return (
    <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-neutral-800">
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

function CaseBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wider text-gray">{label}</p>
      <div className="mt-1 text-[15px] leading-relaxed text-neutral-800">
        {children}
      </div>
    </div>
  );
}

function CaseContent({ slide }: { slide: CaseSlide }) {
  return (
    <div className="mt-5 space-y-4">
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
      <div className="rounded-xl bg-blue/5 px-5 py-4">
        <p className="text-xs font-semibold tracking-wider text-blue">결과</p>
        <p className="mt-1 text-[15px] font-medium text-neutral-900">
          {slide.result}
        </p>
      </div>
    </div>
  );
}

export function ProjectSlideBody({ slide }: { slide: DetailSlideData }) {
  const images = slide.images;
  const code = slide.codeSnippet;
  const hasImages = Boolean(images?.length);
  const hasMedia = hasImages || Boolean(code);
  // 화면 이미지와 코드가 함께 있으면 코드는 아래에 가로 전체 폭으로 배치
  const codeBelow = hasImages && Boolean(code);

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
        <div
          className={`w-full text-left ${hasMedia ? "lg:w-1/2" : "max-w-3xl"}`}
        >
          <h3 className="text-xl font-bold tracking-tight text-neutral-900 sm:text-[26px]">
            {slide.heading}
          </h3>
          {slide.type === "details" && slide.summary && (
            <p className="mt-3 text-[15px] leading-relaxed text-gray sm:text-base">
              {slide.summary}
            </p>
          )}
          {slide.type === "details" ? (
            <DetailsContent slide={slide} />
          ) : (
            <CaseContent slide={slide} />
          )}
        </div>

        <SlideMedia images={images} code={codeBelow ? undefined : code} />
      </div>

      {codeBelow && code && <CodeBlock snippet={code} />}
    </div>
  );
}
