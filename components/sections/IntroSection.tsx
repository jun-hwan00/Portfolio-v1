export default function IntroSection() {
  return (
    <section
      id="intro"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
        안녕하세요,
        <br />
        흐름을 이해하고 <span className="text-blue">연결하는</span> 개발자
        <br />
        <span className="text-blue">장준환</span>입니다.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-gray sm:text-lg">
        서비스를 직접 만들고 운영하며
        <br className="hidden sm:block" />
        사용자 피드백과 데이터로 시스템을 개선합니다.
      </p>
    </section>
  );
}
