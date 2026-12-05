"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { SlideImage } from "@/lib/data/projects";

function Highlight({ area }: { area: NonNullable<SlideImage["highlight"]> }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute rounded-lg ring-4 ring-amber-400 ring-offset-2 ring-offset-transparent"
      style={{
        left: `${area.x}%`,
        top: `${area.y}%`,
        width: `${area.w}%`,
        height: `${area.h}%`,
      }}
    />
  );
}

export default function ScreenshotFrame({
  image,
  centerCaption = false,
}: {
  image: SlideImage;
  centerCaption?: boolean;
}) {
  const [isZoomed, setIsZoomed] = useState(false);
  const frame = image.frame ?? "browser";
  const frameClass = {
    browser: "rounded-xl border border-neutral-200 shadow-md hover:shadow-lg",
    phone: "rounded-2xl border border-neutral-200 shadow-md hover:shadow-lg",
    plain: "rounded-2xl",
  }[frame];

  useEffect(() => {
    if (!isZoomed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setIsZoomed(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [isZoomed]);

  return (
    <figure>
      <button
        type="button"
        onClick={() => setIsZoomed(true)}
        aria-label={`${image.caption} 크게 보기`}
        className={`block w-full cursor-zoom-in overflow-hidden bg-white text-left transition-shadow ${frameClass}`}
      >
        {frame === "browser" && (
          <span className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-100 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          </span>
        )}
        <span className="relative block">
          <Image
            src={image.src}
            alt={image.caption}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
          {image.highlight && <Highlight area={image.highlight} />}
        </span>
      </button>
      {frame !== "plain" && (
        <figcaption
          className={`mt-2 text-gray ${frame === "phone" ? "text-center text-xs" : "text-sm"} ${centerCaption ? "text-center" : ""}`}
        >
          {image.caption}
        </figcaption>
      )}

      {isZoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.caption}
          className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-neutral-900/80 p-4 sm:p-10"
          onClick={(event) => {
            event.stopPropagation();
            setIsZoomed(false);
          }}
        >
          <div className="relative max-h-full max-w-6xl">
            <Image
              src={image.src}
              alt={image.caption}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto max-h-[85vh] w-auto rounded-lg object-contain"
            />
            {image.highlight && <Highlight area={image.highlight} />}
          </div>
        </div>
      )}
    </figure>
  );
}
