"use client";

import { useState, type ReactNode } from "react";

interface AccordionProps {
  summary: ReactNode;
  children: ReactNode;
}

export default function Accordion({ summary, children }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between gap-4 text-left"
      >
        {summary}
        <span
          className={`shrink-0 text-gray transition-all group-hover:text-blue ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>
      {isOpen && <div className="mt-3 text-sm text-gray">{children}</div>}
    </div>
  );
}
