const steps = [
  "Book your free consultation by filling out the form.",
  "We'll review your current marketing and business goals.",
  "Receive your customized AI marketing plan during your one-to-one consultation.",
];

export function Process() {
  return (
    <section className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-[28px] bg-[#f0f1ff] px-5 py-12 sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-16">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#5b5ce2]">Simple and focused</p>
          <h2 className="mt-4 text-[34px] font-extrabold tracking-[-.045em] sm:text-5xl">Consultation Process</h2>
        </div>
        <ol className="relative mt-10 grid gap-4 lg:mt-14 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step} className="relative rounded-[22px] bg-white p-6 shadow-[0_14px_45px_rgba(70,71,180,.07)] sm:p-7">
              <span className="text-xs font-extrabold uppercase tracking-[.16em] text-[#5b5ce2]">Step {index + 1}</span>
              <p className="mt-4 text-[17px] font-bold leading-7 tracking-[-.02em] text-[#222a39]">{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
