"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data/projects";
import { ProjectSlideBody, type DetailSlideData } from "./ProjectSlide";

interface ProjectDetailModalProps {
  project: Project;
  slides: DetailSlideData[];
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  slides,
  onClose,
}: ProjectDetailModalProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const slide = slides[index];
  const isFirst = index === 0;
  const isLast = index === slides.length - 1;
  const titleId = `project-modal-${project.slug}`;

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= slides.length || next === index) return;
      setDirection(next > index ? "next" : "prev");
      setIndex(next);
      bodyRef.current?.scrollTo({ top: 0 });
    },
    [index, slides.length]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(index + 1);
      if (event.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goTo, index, onClose]);

  useEffect(() => {
    const scrollContainer = document.querySelector("main");
    const previousOverflow = scrollContainer?.style.overflowY ?? "";
    if (scrollContainer) scrollContainer.style.overflowY = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      if (scrollContainer) scrollContainer.style.overflowY = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex h-full w-full max-w-6xl flex-col overflow-hidden bg-white shadow-2xl sm:h-[85vh] sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-4 border-b border-neutral-200 px-6 py-4 sm:px-8">
          <p id={titleId} className="text-sm font-semibold text-neutral-900">
            {project.title}
            <span className="font-medium text-gray"> · {slide.category}</span>
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm tabular-nums text-gray">
              {index + 1} / {slides.length}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100"
            >
              <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </header>

        <div ref={bodyRef} className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-8 sm:px-10">
          <div
            key={index}
            className={
              direction === "next" ? "animate-slide-from-right" : "animate-slide-from-left"
            }
          >
            <ProjectSlideBody slide={slide} />
          </div>
        </div>

        <footer className="flex items-center justify-between gap-4 border-t border-neutral-200 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={isFirst}
            className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            ← 이전
          </button>

          <ol className="flex items-center gap-2">
            {slides.map((item, itemIndex) => (
              <li key={item.heading}>
                <button
                  type="button"
                  onClick={() => goTo(itemIndex)}
                  aria-label={`${itemIndex + 1}. ${item.heading}`}
                  aria-current={itemIndex === index}
                  title={item.heading}
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    itemIndex === index
                      ? "w-6 bg-blue"
                      : "w-2 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                />
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={isLast}
            className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            다음 →
          </button>
        </footer>
      </div>
    </div>
  );
}
