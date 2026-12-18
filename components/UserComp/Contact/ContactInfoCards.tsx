"use client";

import { useState } from "react";
import { FiPhone, FiMail, FiClock, FiMessageCircle } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { toDialDigits, useSiteSettings } from "@/features/settings/useSettings";

export default function ContactInfoCards() {
  const { dictionary: dict } = useLocale();
  const c = dict.contact.cards;
  const reduced = useReducedMotion();
  const settings = useSiteSettings();

  const whatsappNumber = settings.whatsapp_number;
  const whatsappDigits = toDialDigits(whatsappNumber);
  const phoneNumber = settings.phone_number;
  const phoneDigits = toDialDigits(phoneNumber);
  const email = settings.email;

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, label: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`${label} ${c.copiedToClipboard}`);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const cardVariant = (i: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: {
      duration: reduced ? 0.1 : 0.45,
      delay: reduced ? 0 : i * 0.08,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {/* Card 1: WhatsApp */}
        {whatsappDigits && (
          <motion.div {...cardVariant(0)} className="bg-[#013E51] text-white rounded-[20px] p-7 sm:p-5 lg:p-8 border border-[#E8B34A]/60 flex flex-col justify-between h-full min-h-[158px] shadow-md">
            <div className="flex items-center gap-2">
              <FiMessageCircle className="w-4 h-4 text-[#E8B34A]" />
              <span className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-white/85">
                {c.whatsapp}
              </span>
            </div>

            <p className="font-[family-name:var(--font-lato)] text-base sm:text-[17px] font-bold text-white leading-snug">
              {whatsappNumber}
            </p>

            <div className="flex items-center gap-2 min-h-[30px]">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F7EDE1] text-[#013E51] rounded-full px-4 py-1.5 text-xs font-bold hover:bg-[#E8B34A] transition-colors inline-flex items-center justify-center"
              >
                {c.chat}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(whatsappNumber, c.whatsapp, "wa")}
                className="border border-white/40 text-white rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center justify-center"
              >
                {copiedKey === "wa" ? c.copied : c.copy}
              </button>
            </div>
          </motion.div>
        )}

        {/* Card 2: Phone */}
        {phoneDigits && (
          <motion.div {...cardVariant(1)} className="bg-[#013E51] text-white rounded-[20px] p-7 sm:p-5 lg:p-8 border border-[#E8B34A]/60 flex flex-col justify-between h-full min-h-[158px] shadow-md">
            <div className="flex items-center gap-2">
              <FiPhone className="w-4 h-4 text-[#E8B34A]" />
              <span className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-white/85">
                {c.phone}
              </span>
            </div>

            <p className="font-[family-name:var(--font-lato)] text-base sm:text-[17px] font-bold text-white leading-snug">
              {phoneNumber}
            </p>

            <div className="flex items-center gap-2 min-h-[30px]">
              <a
                href={`tel:+${phoneDigits}`}
                className="bg-[#F7EDE1] text-[#013E51] rounded-full px-4 py-1.5 text-xs font-bold hover:bg-[#E8B34A] transition-colors inline-flex items-center justify-center"
              >
                {c.call}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(phoneNumber, c.phone, "phone")}
                className="border border-white/40 text-white rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center justify-center"
              >
                {copiedKey === "phone" ? c.copied : c.copy}
              </button>
            </div>
          </motion.div>
        )}

        {/* Card 3: Email */}
        <motion.div {...cardVariant(2)} className="bg-[#013E51] text-white rounded-[20px] p-7 sm:p-5 lg:p-8 border border-[#E8B34A]/60 flex flex-col justify-between h-full min-h-[158px] shadow-md">
          <div className="flex items-center gap-2">
            <FiMail className="w-4 h-4 text-[#E8B34A]" />
            <span className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-white/85">
              {c.email}
            </span>
          </div>

          <p className="font-[family-name:var(--font-lato)] text-base sm:text-[17px] font-bold text-white leading-snug truncate">
            {email || "-"}
          </p>

          <div className="flex items-center gap-2 min-h-[30px]">
            <a
              href={email ? `mailto:${email}` : "#"}
              className="bg-[#F7EDE1] text-[#013E51] rounded-full px-4 py-1.5 text-xs font-bold hover:bg-[#E8B34A] transition-colors inline-flex items-center justify-center"
            >
              {c.email}
            </a>
            {email && (
              <button
                type="button"
                onClick={() => handleCopy(email, c.email, "email")}
                className="border border-white/40 text-white rounded-full px-4 py-1.5 text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer inline-flex items-center justify-center"
              >
                {copiedKey === "email" ? c.copied : c.copy}
              </button>
            )}
          </div>
        </motion.div>

        {/* Card 4: Red Sea Desk Hours */}
        <motion.div {...cardVariant(3)} className="bg-[#013E51] text-white rounded-[20px] p-7 sm:p-5 lg:p-8 border border-[#E8B34A]/60 flex flex-col justify-between h-full min-h-[158px] shadow-md">
          <div className="flex items-center gap-2">
            <FiClock className="w-4 h-4 text-[#E8B34A]" />
            <span className="font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.14em] text-white/85">
              {c.hours}
            </span>
          </div>

          <p className="font-[family-name:var(--font-lato)] text-base sm:text-[17px] font-bold text-white leading-snug">
            {c.hoursValue}
          </p>

          <div className="flex items-center min-h-[30px]">
            <span className="font-[family-name:var(--font-lato)] text-xs text-white/80 font-normal leading-normal">
              {c.airportLine}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
