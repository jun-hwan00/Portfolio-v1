export default function IntroSection() {
  return (
    <section
      id="intro"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
        안녕하세요,
        <br />
        흐름을 아는 개발자
        <br />
        <span className="text-blue">장준환</span>입니다.
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-gray sm:text-lg">
        기획부터 개발, 운영까지 서비스의 흐름 전체를 함께하며
        <br className="hidden sm:block" />
        사용자 피드백과 데이터로 시스템을 개선합니다.
      </p>
    </section>
  );
}
