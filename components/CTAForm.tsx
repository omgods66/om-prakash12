import { FlodeskEmbed } from "@/components/FlodeskEmbed";

export function CTAForm() {
  return (
    <section id="book-consultation" className="scroll-mt-4 px-5 pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[28px] bg-[#111827] shadow-[0_28px_90px_rgba(17,24,39,.18)] lg:grid-cols-[.8fr_1.2fr] lg:rounded-[38px]">
        <div className="relative overflow-hidden p-7 text-white sm:p-11 lg:p-14">
          <div aria-hidden="true" className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#5b5ce2]/30 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#aeb0ff]">Book the Call</p>
            <h2 className="mt-5 text-[36px] font-extrabold leading-[1.06] tracking-[-.05em] sm:text-5xl">One-to-One Consultation</h2>
            <p className="mt-6 max-w-md text-[17px] leading-8 text-[#c9cfda]">
              Receive a <strong className="text-white">Customized Strategy for Your Business</strong> based on your current marketing and business goals.
            </p>
            <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-7 text-sm font-bold text-[#dce0e8]">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#aeb0ff]">✓</span>
              Free AI Marketing Consultation
            </div>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-9 lg:p-10">
          <h3 className="text-[28px] font-extrabold tracking-[-.04em] text-[#111827] sm:text-3xl">Book Your Free Consultation</h3>
          <p className="mt-2 text-sm leading-6 text-[#727987]">Complete the secure form below to request your consultation.</p>
          <FlodeskEmbed />
          <p className="mt-4 text-center text-xs font-semibold text-[#727987]">● We respect your privacy. No spam.</p>
        </div>
      </div>
    </section>
  );
}
