"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiCompass } from "react-icons/fi";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { toDialDigits, useSiteSettings } from "@/features/settings/useSettings";
import { DestinationApiItem } from "@/models/destination";

interface DestinationsInquiryFormProps {
  destinations: DestinationApiItem[];
}

interface InquiryFormValues {
  name: string;
  phone: string;
  destination: string;
  travelMonth: string;
  message: string;
}

const INITIAL_VALUES: InquiryFormValues = {
  name: "",
  phone: "",
  destination: "",
  travelMonth: "",
  message: "",
};

const FIELD_CLASS =
  "w-full rounded-xl border border-[#013E51]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#013E51] placeholder:text-[#013E51]/45 outline-none transition focus:border-[#013E51] focus:ring-2 focus:ring-[#E8B34A]/40";
const LABEL_CLASS =
  "mb-1.5 block text-xs font-bold text-white/90 sm:text-sm";

export default function DestinationsInquiryForm({
  destinations,
}: DestinationsInquiryFormProps) {
  const { dictionary: dict } = useLocale();
  const copy = dict.destinations.inquiry;
  const settings = useSiteSettings();
  const whatsappDigits = toDialDigits(settings.whatsapp_number);
  const reduced = useReducedMotion();
  const [values, setValues] = useState(INITIAL_VALUES);

  const updateField = (field: keyof InquiryFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!whatsappDigits) return;

    const destinationName = destinations.find(
      (destination) => String(destination.id) === values.destination
    )?.name;
    const lines = [
      `*${copy.messageTitle}*`,
      "",
      `*${copy.fullName}:* ${values.name.trim()}`,
      `*${copy.phone}:* ${values.phone.trim()}`,
      `*${copy.destination}:* ${destinationName || copy.anyDestination}`,
      values.travelMonth &&
        `*${copy.travelMonth}:* ${values.travelMonth}`,
      values.message.trim() && `*${copy.message}:* ${values.message.trim()}`,
    ].filter((line): line is string => Boolean(line));

    const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    toast.success(copy.readyMessage);
  };

  return (
    <motion.section
      id="plan-your-journey"
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-3xl border border-[#E8B34A]/30 bg-[#013E51] p-5 shadow-xl sm:rounded-[32px] sm:p-7 lg:p-9"
    >
      <FiCompass
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 text-[#E8B34A]/10 sm:h-64 sm:w-64"
      />

      <div className="relative z-10">
        <div className="mb-6 max-w-3xl">
          <p className="mb-2 font-[family-name:var(--font-lato)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8B34A] sm:text-xs">
            {copy.eyebrow}
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-white sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-2 font-[family-name:var(--font-lato)] text-sm leading-relaxed text-white/75 sm:text-base">
            {copy.description}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5"
        >
          <div>
            <label htmlFor="destination-inquiry-name" className={LABEL_CLASS}>
              {copy.fullName}
            </label>
            <input
              id="destination-inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder={copy.namePlaceholder}
              className={FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor="destination-inquiry-phone" className={LABEL_CLASS}>
              {copy.phone}
            </label>
            <input
              id="destination-inquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              placeholder={copy.phonePlaceholder}
              className={FIELD_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="destination-inquiry-destination"
              className={LABEL_CLASS}
            >
              {copy.destination}
            </label>
            <select
              id="destination-inquiry-destination"
              name="destination"
              value={values.destination}
              onChange={(event) =>
                updateField("destination", event.target.value)
              }
              className={FIELD_CLASS}
            >
              <option value="">{copy.anyDestination}</option>
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.id}>
                  {destination.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="destination-inquiry-month" className={LABEL_CLASS}>
              {copy.travelMonth}
            </label>
            <input
              id="destination-inquiry-month"
              name="travelMonth"
              type="month"
              value={values.travelMonth}
              onChange={(event) =>
                updateField("travelMonth", event.target.value)
              }
              className={FIELD_CLASS}
            />
          </div>

          <div className="sm:col-span-2 xl:col-span-4">
            <label htmlFor="destination-inquiry-message" className={LABEL_CLASS}>
              {copy.message}
            </label>
            <textarea
              id="destination-inquiry-message"
              name="message"
              rows={2}
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder={copy.messagePlaceholder}
              className={`${FIELD_CLASS} min-h-20 resize-y`}
            />
            {!whatsappDigits && (
              <p role="status" className="mt-2 text-xs text-red-200">
                {copy.whatsappUnavailable}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!whatsappDigits}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#E8B34A] px-6 py-3 font-[family-name:var(--font-lato)] text-sm font-bold text-[#013E51] transition-colors hover:bg-[#d99f33] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:w-auto sm:justify-self-end xl:col-span-4"
          >
            <FaWhatsapp className="h-5 w-5" />
            {copy.submit}
          </button>
        </form>
      </div>
    </motion.section>
  );
}
