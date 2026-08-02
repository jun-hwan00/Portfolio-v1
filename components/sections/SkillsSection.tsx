import Image from "next/image";
import { skills } from "@/lib/data/skills";

const iconBadgeStyles: Record<string, string> = {
  "/icons/github.svg": "bg-neutral-900",
  "/icons/jira.svg": "bg-white shadow-sm",
  "/icons/slack.svg": "bg-white shadow-sm",
};

const iconImageStyles: Record<string, string> = {
  "/icons/github.svg": "invert",
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-xl font-medium text-blue">핵심역량</p>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        확장 가능하게 설계하며, 측정해 개선합니다.
      </h2>

      <div className="mt-12 grid w-full max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => {
          const [mainIcon, ...badgeIcons] = skill.icons;
          const isEqualIconSet = skill.iconLayout === "row";

          return (
            <div
              key={skill.title}
              className="rounded-2xl border border-neutral-200 p-6"
            >
              <div className="flex h-60 flex-col items-center justify-center gap-5 rounded-xl bg-neutral-50">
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
                      <Image src={mainIcon} alt="" width={64} height={64} />
                    )}
                    {badgeIcons.length > 0 && (
                      <div className="flex items-center gap-3">
                        {badgeIcons.map((icon) => (
                          <Image
                            key={icon}
                            src={icon}
                            alt=""
                            width={48}
                            height={48}
                            className="rounded-md"
                          />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-neutral-900">
                {skill.title}
              </h3>
              <p className="mt-2 text-sm text-gray">{skill.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
