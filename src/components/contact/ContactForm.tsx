import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent, FormEvent } from "react";
import { Send, Paperclip, Check } from "lucide-react";
import { serviceOptions, timelineOptions } from "../../data/contact";

interface Fields {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  timeline: string;
  description: string;
}

const EMPTY: Fields = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  service: "",
  timeline: "",
  description: "",
};

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [attachment, setAttachment] = useState<{ name: string; size: number } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const setField =
    (key: keyof Fields) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setFields((prev) => ({ ...prev, [key]: event.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const validate = (): Partial<Record<keyof Fields, string>> => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.fullName.trim()) next.fullName = "Required";
    if (!fields.email.trim()) next.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = "Invalid email";
    if (!fields.service) next.service = "Required";
    if (!fields.description.trim()) next.description = "Required";
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      setAttachment({ name: file.name, size: file.size });
    }
  };

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAttachment({ name: file.name, size: file.size });
    }
  };

  const inputClasses = (invalid: boolean) =>
    `mt-1.5 w-full min-h-[44px] rounded-md border bg-white px-3.5 py-2.5 text-xs text-charcoal outline-none placeholder:text-steel/50 transition-colors focus:border-navy ${
      invalid ? "border-red-500" : "border-[#E2E6EA]"
    }`;

  const labelClasses = "block text-[10px] font-semibold uppercase tracking-[0.14em] text-steel";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-[#E2E6EA] bg-white p-8 md:p-10 shadow-xs"
    >
      {submitted ? (
        <div className="py-12 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#172C45] text-white">
            <Check size={20} strokeWidth={2.5} />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-navy">
            Thank you for reaching out
          </h3>
          <p className="mt-2 text-xs text-steel max-w-sm mx-auto">
            Your enquiry has been logged for VK Global. Mohana Krishnan will
            personally review your project requirements and follow up directly.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFields(EMPTY);
              setAttachment(null);
            }}
            className="mt-6 inline-flex rounded-full border border-[#E2E6EA] bg-white px-5 py-2 text-xs font-semibold text-navy hover:border-navy cursor-pointer"
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="border-b border-[#E2E6EA] pb-4 mb-2">
            <h3 className="font-display text-lg font-bold text-navy">
              Discuss Your Project with VK Global
            </h3>
            <p className="mt-1 text-xs text-steel">
              All project enquiries go directly to Mohana Krishnan for personal
              review.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className={labelClasses}>
                FULL NAME *
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Your full name"
                className={inputClasses(Boolean(errors.fullName))}
                value={fields.fullName}
                onChange={setField("fullName")}
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClasses}>
                ORGANIZATION / AGENCY
              </label>
              <input
                id="company"
                type="text"
                placeholder="Organization name (optional)"
                className={inputClasses(false)}
                value={fields.company}
                onChange={setField("company")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email" className={labelClasses}>
                EMAIL ADDRESS *
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@organization.com"
                className={inputClasses(Boolean(errors.email))}
                value={fields.email}
                onChange={setField("email")}
              />
            </div>
            <div>
              <label htmlFor="phone" className={labelClasses}>
                PHONE / WHATSAPP NUMBER
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="With country code"
                className={inputClasses(false)}
                value={fields.phone}
                onChange={setField("phone")}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="country" className={labelClasses}>
                COUNTRY
              </label>
              <input
                id="country"
                type="text"
                placeholder="Your country"
                className={inputClasses(false)}
                value={fields.country}
                onChange={setField("country")}
              />
            </div>
            <div>
              <label htmlFor="service" className={labelClasses}>
                SERVICE REQUIRED *
              </label>
              <select
                id="service"
                className={inputClasses(Boolean(errors.service))}
                value={fields.service}
                onChange={setField("service")}
              >
                <option value="">Select a service...</option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="description" className={labelClasses}>
              PROJECT DESCRIPTION *
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="Tell me about your data, markets, deliverables and timelines..."
              className={inputClasses(Boolean(errors.description))}
              value={fields.description}
              onChange={setField("description")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <div>
              <label htmlFor="timeline" className={labelClasses}>
                EXPECTED TIMELINE
              </label>
              <select
                id="timeline"
                className={inputClasses(false)}
                value={fields.timeline}
                onChange={setField("timeline")}
              >
                <option value="">Select a timeline...</option>
                {timelineOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClasses}>ATTACHMENT (OPTIONAL)</label>
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={onDrop}
                className="mt-1.5 flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#E2E6EA] bg-[#F7F8FA] px-3 py-2.5 text-center text-xs text-steel transition-colors hover:border-navy"
              >
                <Paperclip size={13} className="text-steel shrink-0" />
                <span className="truncate">
                  {attachment
                    ? attachment.name
                    : "Attach a brief, spec or sample file (max 5MB)"}
                </span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={onFileChange}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E2E6EA]">
            <p className="text-[10px] text-steel/70 max-w-[280px] leading-tight text-center sm:text-left">
              Your details are used only to respond to your enquiry and are
              never shared.
            </p>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#172C45] px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-navy-soft cursor-pointer"
            >
              <span>Send Message</span>
              <Send size={12} className="rotate-45" />
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
