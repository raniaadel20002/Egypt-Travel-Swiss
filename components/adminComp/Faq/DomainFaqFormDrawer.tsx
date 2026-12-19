"use client";

import { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import { toast } from "sonner";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  createEmptyDomainFaqTranslation,
  DomainFaqTarget,
  DomainFaqTranslationInput,
} from "@/models/domainFaq";
import {
  useCreateDomainFaqMutation,
  useDomainFaqAllLanguagesQuery,
  useUpdateDomainFaqMutation,
} from "@/features/faq/useDomainFaqs";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface DomainFaqFormDrawerProps {
  isOpen: boolean;
  target: DomainFaqTarget | null;
  contextTitle: string;
  faqId: number | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function DomainFaqFormDrawer({
  isOpen,
  target,
  contextTitle,
  faqId,
  onClose,
  onSuccess,
}: DomainFaqFormDrawerProps) {
  const isEdit = Boolean(faqId);

  const [question, setQuestion] = useState<DomainFaqTranslationInput>(
    createEmptyDomainFaqTranslation()
  );
  const [answer, setAnswer] = useState<DomainFaqTranslationInput>(
    createEmptyDomainFaqTranslation()
  );

  const multiLangQuery = useDomainFaqAllLanguagesQuery(
    target?.domain || "flights",
    faqId ?? undefined,
    isOpen && isEdit && Boolean(target)
  );

  const createMutation = useCreateDomainFaqMutation(target);
  const updateMutation = useUpdateDomainFaqMutation(target);
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!isOpen) return;

    if (!isEdit) {
      setQuestion(createEmptyDomainFaqTranslation());
      setAnswer(createEmptyDomainFaqTranslation());
      return;
    }

    if (multiLangQuery.data) {
      setQuestion({
        en: multiLangQuery.data.question.en || "",
        fr: multiLangQuery.data.question.fr || "",
        ru: multiLangQuery.data.question.ru || "",
        ro: multiLangQuery.data.question.ro || "",
        it: multiLangQuery.data.question.it || "",
      });
      setAnswer({
        en: multiLangQuery.data.answer.en || "",
        fr: multiLangQuery.data.answer.fr || "",
        ru: multiLangQuery.data.answer.ru || "",
        ro: multiLangQuery.data.answer.ro || "",
        it: multiLangQuery.data.answer.it || "",
      });
    }
  }, [isOpen, isEdit, multiLangQuery.data]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;

    if (!question.en.trim()) {
      toast.error("English question is required.");
      return;
    }
    if (!answer.en.trim()) {
      toast.error("English answer is required.");
      return;
    }

    const payloadQuestion: DomainFaqTranslationInput = {
      en: question.en.trim(),
      fr: question.fr.trim() || question.en.trim(),
      ru: question.ru.trim() || question.en.trim(),
      ro: question.ro.trim() || question.en.trim(),
      it: question.it.trim() || question.en.trim(),
    };

    const payloadAnswer: DomainFaqTranslationInput = {
      en: answer.en.trim(),
      fr: answer.fr.trim() || answer.en.trim(),
      ru: answer.ru.trim() || answer.en.trim(),
      ro: answer.ro.trim() || answer.en.trim(),
      it: answer.it.trim() || answer.en.trim(),
    };

    try {
      if (isEdit && faqId) {
        await updateMutation.mutateAsync({
          id: faqId,
          question: payloadQuestion,
          answer: payloadAnswer,
        });
        toast.success("FAQ updated successfully.");
      } else {
        await createMutation.mutateAsync({
          question: payloadQuestion,
          answer: payloadAnswer,
        });
        toast.success("FAQ created successfully.");
      }
      onSuccess();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to save FAQ."));
    }
  };

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={contextTitle}
      title={isEdit ? "Edit FAQ" : "Create New FAQ"}
      subtitle="Provide the question and answer across all 5 languages (non-English fields fall back to English)."
      widthClassName="max-w-lg sm:max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 pb-6">
        <div className="space-y-4">
          {TRIP_TYPE_LANGUAGES.map((lang) => {
            const key = lang.code.toLowerCase() as keyof DomainFaqTranslationInput;
            const isEn = lang.code === "EN";

            return (
              <div
                key={lang.code}
                className={`p-4 rounded-2xl border space-y-3 ${
                  isEn
                    ? "border-[#013E51]/20 bg-[#FAF7F2]/50 ring-1 ring-[#013E51]/10"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#013E51] uppercase tracking-wider flex items-center gap-2">
                    <LanguageFlag code={lang.code} size="sm" />
                    <span className="px-2 py-0.5 rounded-md bg-[#013E51]/10 text-[#013E51] font-mono text-[11px]">
                      {lang.code}
                    </span>
                    <span>{lang.label}</span>
                    {isEn && <span>*</span>}
                  </span>
                  {!isEn && (
                    <span className="text-[10px] text-gray-400 font-medium">
                      Auto-falls back to EN
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-600 block">
                    Question ({lang.code}) {isEn ? "*" : ""}
                  </label>
                  <input
                    type="text"
                    required={isEn}
                    value={question[key] || ""}
                    onChange={(e) =>
                      setQuestion((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    placeholder={`Enter question in ${lang.label.split(" ")[0]}...`}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013E51]/20 focus:border-[#013E51]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#013E51] block">
                    Answer ({lang.code}) {isEn && <span className="text-red-500">*</span>}
                  </label>
                  <textarea
                    rows={3}
                    required={isEn}
                    value={answer[key] || ""}
                    onChange={(e) =>
                      setAnswer((prev) => ({ ...prev, [key]: e.target.value }))
                    }
                    placeholder={`Enter answer in ${lang.label.split(" ")[0]}...`}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013E51]/20 focus:border-[#013E51]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-[#013E51] hover:bg-gray-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-sm disabled:opacity-50 cursor-pointer"
          >
            <FiSave className="w-4 h-4 text-[#E8B34A]" />
            <span>{isSubmitting ? "Saving..." : "Save FAQ"}</span>
          </button>
        </div>
      </form>
    </AdminDrawer>
  );
}
