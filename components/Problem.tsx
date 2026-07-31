export function Problem() {
  return (
    <section className="px-5 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] border border-[#e8e7e2] bg-white shadow-[0_24px_80px_rgba(17,24,39,.06)] lg:grid-cols-[.82fr_1.18fr] lg:rounded-[36px]">
        <div className="bg-[#111827] p-7 text-white sm:p-12 lg:p-14">
          <p className="mb-5 text-xs font-extrabold uppercase tracking-[.18em] text-[#aeb0ff]">Free AI Marketing Consultation</p>
          <h2 className="text-[31px] font-extrabold leading-[1.12] tracking-[-.045em] sm:text-4xl">If consistent leads and sales feel difficult, this consultation is for you.</h2>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
          <p className="text-lg font-semibold leading-8 tracking-[-.02em] text-[#293142] sm:text-xl sm:leading-9">
            If you&apos;re a small or medium business owner struggling to get consistent leads and sales, this consultation is for you.
          </p>
          <p className="mt-5 leading-7 text-[#5f6878] sm:text-lg sm:leading-8">
            We&apos;ll review your current marketing and provide a customized AI marketing plan focused on helping you attract more qualified customers.
          </p>
          <a href="#book-consultation" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#5b5ce2] underline decoration-[#5b5ce2]/25 decoration-2 underline-offset-4 hover:text-[#4546ce]">
            Book Free Consultation <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
