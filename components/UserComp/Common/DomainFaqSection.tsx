"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";
import { DomainFaqTarget } from "@/models/domainFaq";
import { useDomainFaqsQuery } from "@/features/faq/useDomainFaqs";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

interface DomainFaqSectionProps {
  target: DomainFaqTarget;
  eyebrow?: string;
  heading?: string;
  className?: string;
}

export default function DomainFaqSection({
  target,
  eyebrow,
  heading,
  className = "",
}: DomainFaqSectionProps) {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const [openId, setOpenId] = useState<number | null>(null);

  const backendLang = localeToBackendLanguage(locale).toLowerCase();
  const { data: faqs = [], isLoading } = useDomainFaqsQuery(target, backendLang);

  const validFaqs = faqs.filter(
    (item) => Boolean(item.question?.trim() && item.answer?.trim())
  );

  if (isLoading || validFaqs.length === 0) {
    return null;
  }

  const resolvedEyebrow = eyebrow || dictionary.faq?.hero?.eyebrow || "FAQ";
  const resolvedHeading =
    heading || dictionary.faq?.hero?.heading || "Frequently Asked Questions";

  return (
    <section
      className={`bg-[#013E51] text-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 shadow-lg space-y-6 font-[family-name:var(--font-lato)] ${className}`.trim()}
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-[#E8B34A]">
          <FiHelpCircle className="w-4 h-4 shrink-0" />
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
            {resolvedEyebrow}
          </span>
        </div>
        <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-white leading-tight">
          {resolvedHeading}
        </h2>
      </div>

      <div className="space-y-3">
        {validFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-colors overflow-hidden ${
                isOpen
                  ? "border-[#E8B34A]/60 bg-white/15"
                  : "border-white/15 bg-white/10 hover:border-white/30"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-semibold text-sm sm:text-base text-white leading-snug">
                  {faq.question}
                </span>
                <FiChevronDown
                  className={`w-4 h-4 text-[#E8B34A] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={shouldReduce ? undefined : { opacity: 0, height: 0 }}
                    animate={shouldReduce ? undefined : { opacity: 1, height: "auto" }}
                    exit={shouldReduce ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4 pt-1 border-t border-white/10 text-xs sm:text-sm text-white/80 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
