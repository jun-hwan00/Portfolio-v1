export default function IntroSection() {
  return (
    <section
      id="intro"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <p className="text-sm font-medium text-accent">안녕하세요,</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
        이름입니다
      </h1>
      <p className="mt-6 max-w-md text-base text-neutral-500 sm:text-lg">
        자기소개 내용이 들어갈 자리입니다.
      </p>
    </section>
  );
}
