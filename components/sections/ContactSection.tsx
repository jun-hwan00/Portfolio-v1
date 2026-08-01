export default function ContactSection() {
  return (
    <section
      id="contact"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Thank you
      </h2>
      <p className="mt-6 max-w-md text-base text-gray sm:text-lg">
        마무리 멘트가 들어갈 자리입니다.
      </p>
      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        className="mt-8 text-sm font-semibold text-neutral-900 underline underline-offset-4 transition-colors hover:text-blue"
      >
        GitHub 바로가기
      </a>
    </section>
  );
}
