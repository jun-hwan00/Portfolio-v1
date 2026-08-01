import Image from "next/image";
import { skills } from "@/lib/data/skills";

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

          return (
            <div
              key={skill.title}
              className="rounded-2xl border border-neutral-200 p-6"
            >
              <div className="flex h-40 flex-col items-center justify-center gap-5 rounded-xl bg-neutral-50">
                {mainIcon && (
                  <Image src={mainIcon} alt="" width={64} height={64} />
                )}
                {badgeIcons.length > 0 && (
                  <div className="flex items-center gap-2">
                    {badgeIcons.map((icon) => (
                      <Image
                        key={icon}
                        src={icon}
                        alt=""
                        width={36}
                        height={36}
                        className="rounded-md"
                      />
                    ))}
                  </div>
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
