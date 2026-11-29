"use client";

import { useEffect, useRef, useState } from "react";
import {
  sections,
  slideElementIds,
  resolveNavSectionId,
  type SectionId,
} from "@/lib/sections";
import { useLanguage } from "@/lib/LanguageContext";
import { fixedSectionLabels } from "@/lib/i18n";

function getSectionLabel(
  section: { id: SectionId; label: string },
  language: keyof typeof fixedSectionLabels
) {
  if (section.id === "intro" || section.id === "skills" || section.id === "contact") {
    return fixedSectionLabels[language][section.id];
  }
  return section.label;
}

export default function SectionNav() {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState<SectionId>(sections[0].id);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const elements = slideElementIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveId(resolveNavSectionId(visible.target.id));
        }
      },
      { threshold: 0.6 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: SectionId) => {
    const target =
      document.getElementById(id) ??
      document.getElementById(`${id}-0`);
    if (!target) return;

    isClickScrolling.current = true;
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth" });

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  const activeIndex = sections.findIndex((section) => section.id === activeId);
  const progressPercent =
    sections.length > 1 ? (activeIndex / (sections.length - 1)) * 100 : 0;

  return (
    <nav
      aria-label="섹션 이동"
      className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:right-12 print:hidden"
    >
      <div className="relative flex flex-col gap-6">
        <div className="absolute left-0 top-1 bottom-1 w-1 overflow-hidden rounded-full bg-gray/20">
          <div
            className="absolute left-0 top-0 w-full rounded-full bg-blue transition-all duration-300 ease-out"
            style={{ height: `${progressPercent}%` }}
          />
        </div>

        <ul className="flex flex-col gap-6 pl-5">
          {sections.map((section) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  onClick={() => handleClick(section.id)}
                  aria-current={isActive}
                  className="group flex items-center gap-3"
                >
                  <span
                    className={
                      isActive
                        ? "h-0.5 w-5 rounded-full bg-blue transition-all duration-300"
                        : "h-0.5 w-3 rounded-full bg-gray transition-all duration-300 group-hover:w-5 group-hover:bg-blue"
                    }
                  />
                  <span
                    className={
                      isActive
                        ? "text-sm font-semibold text-neutral-900"
                        : "text-sm font-normal text-gray transition-colors group-hover:text-blue"
                    }
                  >
                    {getSectionLabel(section, language)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
