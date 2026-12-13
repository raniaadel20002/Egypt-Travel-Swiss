"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { QuestionItem } from "@/models/question";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FaqAccordionItemProps {
  item: QuestionItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const reduced = useReducedMotion();

  const itemVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-48px" },
    transition: {
      duration: reduced ? 0.1 : 0.4,
      delay: reduced ? 0 : index * 0.06,
      ease: EASE,
    },
  };

  return (
    <motion.div
      {...itemVariant}
      className="bg-[#EAD7B8] rounded-[22px] sm:rounded-[26px] overflow-hidden shadow-[0px_4px_16px_0px_rgba(1,62,81,0.07)] border border-[#8B5E34]/10 transition-all duration-300 hover:shadow-[0px_6px_20px_0px_rgba(1,62,81,0.1)]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={isOpen ? `faq-answer-${item.id}` : undefined}
        className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer group"
      >
        <span className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-[#013E51] leading-snug group-hover:text-[#8B5E34] transition-colors">
          {item.text}
        </span>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reduced ? 0.1 : 0.3, ease: EASE }}
          className="shrink-0 w-8 h-8 rounded-full bg-[#F0E3D3] flex items-center justify-center transition-colors group-hover:bg-[#D8C09D]"
        >
          {isOpen ? (
            <FiMinus className="text-[#8B5E34] text-lg" />
          ) : (
            <FiPlus className="text-[#9A6B37] text-lg" />
          )}
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            id={`faq-answer-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: {
                duration: reduced ? 0.1 : 0.4,
                ease: [0.4, 0, 0.2, 1],
              },
              opacity: {
                duration: reduced ? 0.1 : 0.25,
                ease: "easeOut",
              },
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0 border-t border-[#8B5E34]/15">
              <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#013E51]/80 leading-relaxed pt-4">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
