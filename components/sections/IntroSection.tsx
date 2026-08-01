export default function IntroSection() {
  return (
    <section
      id="intro"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
        안녕하세요,
        <br />
        프론트엔드 개발자
        <br />
        <span className="text-blue">장준환</span>입니다.
      </h1>
      <p className="mt-6 max-w-md text-base text-gray sm:text-lg">
        사용자가 마주하는 화면을 만들고, 오래 가도록 구조를 다집니다. 제품을
        함께 만들고 키우는 일을 좋아합니다.
      </p>
    </section>
  );
}
