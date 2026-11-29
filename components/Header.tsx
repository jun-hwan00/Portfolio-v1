"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { headerText } from "@/lib/i18n";

export default function Header() {
  const { language } = useLanguage();
  const { role, name } = headerText[language];

  return (
    <header className="fixed left-0 top-0 z-40 px-6 py-5 sm:px-10 print:hidden">
      <p className="text-lg font-medium tracking-tight text-neutral-900">
        <span className="text-gray">{role}</span>{" "}
        <span className="text-gray">|</span> {name}
      </p>
    </header>
  );
}
