const benefits = [
  "Discover what's holding back your marketing.",
  "Learn practical ways to attract more qualified leads.",
  "Receive a customized AI marketing plan for your business.",
  "Understand where to focus your marketing efforts.",
  "Leave with clear next steps you can follow.",
];

export function Benefits() {
  return (
    <section className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#5b5ce2]">What you receive</p>
          <h2 className="mt-4 text-[34px] font-extrabold leading-[1.08] tracking-[-.045em] sm:text-5xl">How You Benefit From This Consultation</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article key={benefit} className={`group rounded-[24px] border border-[#e8e7e2] bg-white p-6 transition hover:-translate-y-1 hover:border-[#5b5ce2]/30 hover:shadow-[0_18px_50px_rgba(17,24,39,.07)] sm:p-7 ${index === 2 ? "lg:row-span-2 lg:flex lg:flex-col lg:justify-center lg:bg-[#eef0ff]" : ""}`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eef0ff] text-sm font-black text-[#5b5ce2]" aria-hidden="true">✓</span>
              <p className="mt-5 text-[17px] font-bold leading-7 tracking-[-.02em] text-[#222a39]">{benefit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
