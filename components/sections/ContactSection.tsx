export default function ContactSection() {
  return (
    <section
      id="contact"
      className="flex h-screen w-full snap-start flex-col items-center justify-center px-6 text-center sm:px-10 lg:px-24"
    >
      <h2 className="mt-4 text-4xl font-bold leading-relaxed tracking-tight text-neutral-900 sm:text-3xl">
        <span className="text-blue">감사합니다,</span>
        <br />
        궁금하신 부분은
        <br />
        언제든 연락주세요
      </h2>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-neutral-100 px-8 py-6 text-left">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-neutral-900"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          <span className="w-16 text-sm text-neutral-900">이메일</span>
          <span className="text-base text-neutral-900">0528jang@gmail.com</span>
        </div>

        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            className="text-neutral-900"
            aria-hidden="true"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12Z" />
          </svg>
          <span className="w-16 text-sm text-neutral-900">Github</span>
          <a
            href="https://github.com/jun-hwan00"
            target="_blank"
            rel="noreferrer"
            className="text-base text-neutral-900 underline underline-offset-4 transition-colors hover:text-blue"
          >
            @jun-hwan00
          </a>
        </div>
      </div>
    </section>
  );
}
