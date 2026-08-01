import { experience } from "@/lib/data/experience";
import Accordion from "@/components/Accordion";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex h-screen w-full snap-start flex-col items-center justify-center overflow-y-auto px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-xl font-medium text-blue">경력사항</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
        Experience
      </h2>

      <div className="mt-12 w-full max-w-2xl text-left">
        <ol className="relative space-y-10 border-l border-neutral-200 pl-8">
          {experience.map((item) => (
            <li key={item.company} className="relative">
              <span
                className={`absolute -left-9.25 top-1.5 h-2.5 w-2.5 rounded-full ${
                  item.current ? "bg-blue" : "bg-neutral-300"
                }`}
              />
              <p className="text-xs text-gray">{item.period}</p>
              <h3 className="mt-1 text-lg font-semibold text-neutral-900">
                {item.company}
              </h3>
              <p className="text-sm text-gray">{item.role}</p>

              <div className="mt-3">
                <Accordion
                  summary={
                    <span className="text-sm text-blue">
                      주요 업무 내용 보기
                    </span>
                  }
                >
                  <ul className="list-inside list-disc space-y-1">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </Accordion>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
