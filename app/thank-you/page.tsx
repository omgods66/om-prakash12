import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Consultation Request Received | Web Om Prakash",
  description: "Your free AI marketing consultation request has been received.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Header />
      <section className="relative px-5 pb-20 pt-14 sm:pb-28 sm:pt-20">
        <div aria-hidden="true" className="soft-glow absolute left-1/2 top-0 -z-10 h-96 w-[min(760px,100%)] -translate-x-1/2" />
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#5b5ce2] text-2xl text-white shadow-[0_14px_40px_rgba(91,92,226,.3)]" aria-hidden="true">✓</div>
          <p className="mt-7 text-xs font-extrabold uppercase tracking-[.18em] text-[#5b5ce2]">You&apos;re In!</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-[39px] font-extrabold leading-[1.06] tracking-[-.055em] text-[#111827] sm:text-6xl">Your Free AI Marketing Consultation Request Has Been Received.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-[#5f6878]">Thank you for booking your consultation.</p>
          <p className="mx-auto mt-2 max-w-2xl text-[17px] leading-8 text-[#5f6878]">Your customized AI marketing strategy is being prepared based on the information you submitted.</p>

          <div className="mt-12 rounded-[28px] border border-[#e8e7e2] bg-white p-6 text-left shadow-[0_22px_70px_rgba(17,24,39,.07)] sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#5b5ce2]">Before We Speak...</p>
                <h2 className="mt-4 text-[28px] font-extrabold tracking-[-.04em] sm:text-4xl">Please watch the short video below.</h2>
                <p className="mt-4 leading-7 text-[#5f6878]">In this video, you&apos;ll learn:</p>
                <ul className="mt-5 space-y-3">
                  {["What we'll cover during your consultation", "How to get the most value from the session", "What information to prepare before the call", "How a customized AI marketing strategy can help your business grow"].map((item) => (
                    <li key={item} className="flex gap-3 text-sm font-semibold leading-6 text-[#293142] sm:text-base"><span aria-hidden="true" className="text-[#5b5ce2]">✓</span>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[315px] overflow-hidden rounded-[22px] bg-[#111827] shadow-[0_20px_55px_rgba(17,24,39,.18)]">
                <div className="aspect-[9/16] w-full">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/zjU1hpVnHU4"
                    title="AI marketing consultation welcome video"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <a
                  href="https://youtube.com/shorts/zjU1hpVnHU4?si=cITOq48wxFNUHzsp"
                  target="_blank"
                  rel="noreferrer"
                  className="block px-4 py-3 text-center text-sm font-bold text-white underline decoration-white/50 underline-offset-4 transition hover:bg-white/10 hover:decoration-white focus:outline-none focus:ring-4 focus:ring-inset focus:ring-white/30"
                >
                  Watch on YouTube <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 rounded-[28px] bg-[#eef0ff] p-7 sm:p-10">
            <h2 className="text-[28px] font-extrabold tracking-[-.04em]">Need to Reach Me?</h2>
            <p className="mx-auto mt-3 max-w-xl leading-7 text-[#5f6878]">If you have any questions before the consultation, feel free to send me a message on WhatsApp. I&apos;ll be happy to help.</p>
            <a href="https://wa.me/message/BZYFN7DF2AT2O1" target="_blank" rel="noreferrer" aria-label="Chat with me on WhatsApp (opens in a new tab)" className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[#197b50] px-7 py-4 text-[15px] font-extrabold text-white shadow-[0_14px_36px_rgba(25,123,80,.2)] transition hover:-translate-y-0.5 hover:bg-[#12653f] focus:outline-none focus:ring-4 focus:ring-[#197b50]/20 sm:w-auto">
              Chat with Me on WhatsApp <span aria-hidden="true" className="ml-2">↗</span>
            </a>
          </div>

          <div className="mx-auto mt-12 max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-.04em]">See You Soon!</h2>
            <p className="mt-4 leading-8 text-[#5f6878]">I&apos;m looking forward to learning more about your business and showing you practical AI marketing strategies that can help you attract more qualified leads and grow your business.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
