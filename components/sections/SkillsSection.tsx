import { skills } from "@/lib/data/skills";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-sm font-medium text-blue">핵심역량</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Skills
      </h2>

      <div className="mt-12 grid w-full max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill.title}
            className="rounded-2xl border border-neutral-200 p-6"
          >
            <div className="flex h-24 items-center justify-center rounded-xl bg-neutral-50">
              <span className="text-sm text-gray">아이콘</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold text-neutral-900">
              {skill.title}
            </h3>
            <p className="mt-2 text-sm text-gray">{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
