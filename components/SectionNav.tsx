"use client";

import { useEffect, useRef, useState } from "react";
import { sections, type SectionId } from "@/lib/sections";

export default function SectionNav() {
  const [activeId, setActiveId] = useState<SectionId>(sections[0].id);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveId(visible.target.id as SectionId);
        }
      },
      { threshold: 0.6 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;

    isClickScrolling.current = true;
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth" });

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  return (
    <nav
      aria-label="섹션 이동"
      className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 md:block lg:right-12"
    >
      <ul className="flex flex-col gap-4">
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
                      ? "h-2.5 w-2.5 rounded-full bg-blue-600 transition-colors"
                      : "h-2 w-2 rounded-full border border-neutral-300 bg-transparent transition-colors group-hover:border-neutral-400"
                  }
                />
                <span
                  className={
                    isActive
                      ? "text-sm font-semibold text-neutral-900"
                      : "text-sm font-normal text-neutral-400 transition-colors group-hover:text-neutral-600"
                  }
                >
                  {section.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
