"use client";

import { useEffect } from "react";

const SCROLL_LOCK_MS = 900;
const MIN_WHEEL_DELTA = 8;

/**
 * 마우스 휠 한 번에 한 섹션씩 부드럽게 이동합니다.
 * 터치 기기와 키보드는 브라우저 기본 스냅 동작을 그대로 사용합니다.
 */
export default function SmoothSectionScroll() {
  useEffect(() => {
    const container = document.querySelector("main");
    if (!container) return;

    let isLocked = false;
    let unlockTimer: number | undefined;

    const handleWheel = (event: WheelEvent) => {
      // 팝업이 열려 있거나 팝업 안에서 스크롤할 때는 개입하지 않음
      if (container.style.overflowY === "hidden") return;
      if ((event.target as Element | null)?.closest('[role="dialog"]')) return;
      if (event.ctrlKey) return;

      event.preventDefault();
      if (isLocked || Math.abs(event.deltaY) < MIN_WHEEL_DELTA) return;

      const sections = Array.from(container.children) as HTMLElement[];
      const currentIndex = sections.reduce((closest, section, index) => {
        const distance = Math.abs(section.offsetTop - container.scrollTop);
        const closestDistance = Math.abs(
          sections[closest].offsetTop - container.scrollTop,
        );
        return distance < closestDistance ? index : closest;
      }, 0);

      const nextIndex = Math.min(
        sections.length - 1,
        Math.max(0, currentIndex + (event.deltaY > 0 ? 1 : -1)),
      );
      if (nextIndex === currentIndex) return;

      isLocked = true;
      container.scrollTo({
        top: sections[nextIndex].offsetTop,
        behavior: "smooth",
      });
      unlockTimer = window.setTimeout(() => {
        isLocked = false;
      }, SCROLL_LOCK_MS);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      window.clearTimeout(unlockTimer);
    };
  }, []);

  return null;
}
