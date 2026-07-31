"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type FieldName = "fullName" | "email" | "whatsapp" | "businessName" | "website" | "message";
type FormValues = Record<FieldName, string>;

const initialValues: FormValues = { fullName: "", email: "", whatsapp: "", businessName: "", website: "", message: "" };

function validate(values: FormValues) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your active email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.whatsapp.trim()) errors.whatsapp = "Please enter your WhatsApp number.";
  else if (!/^\+?[0-9\s()-]{7,20}$/.test(values.whatsapp)) errors.whatsapp = "Please enter a valid WhatsApp number.";
  if (!values.businessName.trim()) errors.businessName = "Please enter your business name.";
  if (values.website.trim()) {
    try { new URL(values.website.startsWith("http") ? values.website : `https://${values.website}`); }
    catch { errors.website = "Please enter a valid website or Facebook URL."; }
  }
  return errors;
}

export function CTAForm() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => router.push("/thank-you"), 650);
  };

  const fields: { name: FieldName; label: string; placeholder: string; type?: string; required?: boolean; inputMode?: "email" | "tel" | "url" }[] = [
    { name: "fullName", label: "Full Name", placeholder: "Enter your full name", required: true },
    { name: "email", label: "Active Email", placeholder: "you@business.com", type: "email", inputMode: "email", required: true },
    { name: "whatsapp", label: "WhatsApp Number", placeholder: "+977 98XXXXXXXX", type: "tel", inputMode: "tel", required: true },
    { name: "businessName", label: "Business Name", placeholder: "Enter your business name", required: true },
    { name: "website", label: "Website or Facebook URL", placeholder: "yourwebsite.com", type: "url", inputMode: "url" },
  ];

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

        <div className="bg-white p-6 sm:p-10 lg:p-12">
          <h3 className="text-[28px] font-extrabold tracking-[-.04em] text-[#111827] sm:text-3xl">Book Your Free Consultation</h3>
          <form className="mt-7" onSubmit={submit} noValidate>
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              {fields.map((field, index) => (
                <div key={field.name} className={index === 4 ? "sm:col-span-2" : ""}>
                  <label htmlFor={field.name} className="mb-2 block text-sm font-extrabold text-[#2b3342]">
                    {field.label}{field.required && <span className="ml-1 text-[#5b5ce2]" aria-hidden="true">*</span>}
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type ?? "text"}
                    inputMode={field.inputMode}
                    required={field.required}
                    value={values[field.name]}
                    onChange={(event) => update(field.name, event.target.value)}
                    placeholder={field.placeholder}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                    className="min-h-14 w-full rounded-[14px] border border-[#dfe1e6] bg-[#fbfaf7] px-4 text-base text-[#111827] outline-none transition placeholder:text-[#9298a4] focus:border-[#5b5ce2] focus:bg-white focus:ring-4 focus:ring-[#5b5ce2]/10 aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-red-500/10"
                  />
                  {errors[field.name] && <p id={`${field.name}-error`} className="mt-1.5 text-sm font-semibold text-red-600">{errors[field.name]}</p>}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-extrabold text-[#2b3342]">Anything You Want to Say</label>
                <textarea id="message" name="message" rows={4} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="Tell me anything helpful about your business" className="w-full resize-y rounded-[14px] border border-[#dfe1e6] bg-[#fbfaf7] px-4 py-4 text-base text-[#111827] outline-none transition placeholder:text-[#9298a4] focus:border-[#5b5ce2] focus:bg-white focus:ring-4 focus:ring-[#5b5ce2]/10" />
              </div>
            </div>
            <button type="submit" disabled={submitting} className="mt-6 flex min-h-14 w-full items-center justify-center rounded-full bg-[#5b5ce2] px-6 py-4 text-[15px] font-extrabold text-white shadow-[0_14px_36px_rgba(91,92,226,.25)] transition hover:-translate-y-0.5 hover:bg-[#4546ce] focus:outline-none focus:ring-4 focus:ring-[#5b5ce2]/20 disabled:cursor-wait disabled:opacity-70">
              {submitting ? "Booking…" : "Book Free Consultation"}
              {!submitting && <span aria-hidden="true" className="ml-2">→</span>}
            </button>
            <p className="mt-4 text-center text-xs font-semibold text-[#727987]"><span aria-hidden="true">●</span> We respect your privacy. No spam.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
