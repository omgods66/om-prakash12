export function Hero() {
  return (
    <section className="relative isolate px-5 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
      <div aria-hidden="true" className="hero-grid absolute inset-x-0 top-0 -z-20 h-[610px]" />
      <div aria-hidden="true" className="soft-glow absolute left-1/2 top-2 -z-10 h-[420px] w-[min(760px,100%)] -translate-x-1/2" />
      <div className="mx-auto max-w-5xl text-center">
        <p className="reveal mx-auto mb-6 w-fit rounded-full border border-[#5b5ce2]/15 bg-white/80 px-4 py-2 text-[11px] font-extrabold uppercase tracking-[.18em] text-[#5b5ce2] shadow-[0_8px_30px_rgba(17,24,39,.05)] sm:text-xs">
          Free AI Marketing Consultation
        </p>
        <h1 className="reveal reveal-delay mx-auto max-w-[960px] text-[40px] font-extrabold leading-[1.04] tracking-[-.055em] text-[#111827] sm:text-6xl lg:text-[76px]">
          Get a Customized <span className="text-[#5b5ce2]">AI Marketing Plan</span> to Generate More Qualified Leads
        </h1>
        <div className="reveal reveal-delay mx-auto mt-7 max-w-2xl sm:mt-8">
          <p className="text-lg font-bold tracking-[-.02em] text-[#111827] sm:text-xl">Stop guessing what to do next.</p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-[#5f6878] sm:text-lg sm:leading-8">
            Book a free one-to-one AI marketing consultation and receive a customized marketing plan designed for your business.
          </p>
          <a href="#book-consultation" className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#5b5ce2] px-7 py-4 text-[15px] font-extrabold text-white shadow-[0_15px_40px_rgba(91,92,226,.28)] transition hover:-translate-y-0.5 hover:bg-[#4546ce] focus:outline-none focus:ring-4 focus:ring-[#5b5ce2]/20 sm:w-auto sm:min-w-64">
            Book Free Consultation <span aria-hidden="true" className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
