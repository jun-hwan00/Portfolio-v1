import Image from "next/image";
import { skills, type SkillEvidence } from "@/lib/data/skills";

const iconBadgeStyles: Record<string, string> = {
  "/icons/github.svg": "bg-neutral-900",
  "/icons/jira.svg": "bg-white shadow-sm",
  "/icons/slack.svg": "bg-white shadow-sm",
  "/icons/google-analytics.svg": "bg-white shadow-sm",
  "/icons/google.svg": "bg-white shadow-sm",
};

const iconImageStyles: Record<string, string> = {
  "/icons/github.svg": "invert",
};

function EvidenceText({ text, highlight }: SkillEvidence) {
  if (!highlight || !text.includes(highlight)) return <>{text}</>;

  const [before, after] = text.split(highlight);
  return (
    <>
      {before}
      <strong className="font-semibold text-neutral-900">{highlight}</strong>
      {after}
    </>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-2xl font-medium text-blue">핵심역량</p>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        기능을 만들고, 운영하며 개선합니다.
      </h2>

      <div className="mt-10 grid w-full max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => {
          const [mainIcon, ...badgeIcons] = skill.icons;
          const isEqualIconSet = skill.iconLayout === "row";

          return (
            <div
              key={skill.title}
              className="rounded-2xl border border-neutral-200 p-6"
            >
              <div className="flex h-36 flex-col items-center justify-center gap-3 rounded-xl bg-neutral-50">
                {isEqualIconSet ? (
                  <div className="flex items-center gap-4">
                    {skill.icons.map((icon) => (
                      <span
                        key={icon}
                        className={`flex h-14 w-14 items-center justify-center rounded-xl p-2.5 ${
                          iconBadgeStyles[icon] ?? ""
                        }`}
                      >
                        <Image
                          src={icon}
                          alt=""
                          width={44}
                          height={44}
                          className={iconImageStyles[icon] ?? ""}
                        />
                      </span>
                    ))}
                  </div>
                ) : (
                  <>
                    {mainIcon && (
                      <Image src={mainIcon} alt="" width={56} height={56} />
                    )}
                    {badgeIcons.length > 0 && (
                      <div className="flex items-center gap-3">
                        {badgeIcons.map((icon) => (
                          <Image
                            key={icon}
                            src={icon}
                            alt=""
                            width={40}
                            height={40}
                            className="rounded-md"
                          />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
              <p className="mt-5 text-xs font-semibold tracking-wider text-blue">
                {skill.label}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-neutral-900">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm text-gray">{skill.description}</p>

              <ul className="mt-4 space-y-2.5 border-t border-neutral-200 pt-4">
                {skill.evidence.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start justify-between gap-3 text-sm text-neutral-700"
                  >
                    <span className="flex gap-2">
                      <span aria-hidden className="text-blue">
                        ✓
                      </span>
                      <span>
                        <EvidenceText {...item} />
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-gray">
                      {item.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
