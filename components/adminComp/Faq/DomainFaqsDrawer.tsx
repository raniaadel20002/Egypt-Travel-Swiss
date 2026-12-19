"use client";

import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiHelpCircle, FiLoader } from "react-icons/fi";
import { toast } from "sonner";
import { DomainFaqApiItem, DomainFaqTarget } from "@/models/domainFaq";
import {
  useDeleteDomainFaqMutation,
  useDomainFaqsQuery,
} from "@/features/faq/useDomainFaqs";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import DomainFaqFormDrawer from "./DomainFaqFormDrawer";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface DomainFaqsDrawerProps {
  isOpen: boolean;
  target: DomainFaqTarget | null;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function DomainFaqsDrawer({
  isOpen,
  target,
  eyebrow = "Frequently Asked Questions",
  title,
  subtitle = "Manage multilingual FAQs displayed directly on this page.",
  onClose,
}: DomainFaqsDrawerProps) {
  const [formState, setFormState] = useState<{
    isOpen: boolean;
    faqId: number | null;
  }>({ isOpen: false, faqId: null });
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const faqsQuery = useDomainFaqsQuery(target, "en", isOpen && Boolean(target));
  const deleteMutation = useDeleteDomainFaqMutation(target);

  const faqs = faqsQuery.data || [];

  const handleCreate = () => {
    setFormState({ isOpen: true, faqId: null });
  };

  const handleEdit = (faq: DomainFaqApiItem) => {
    setFormState({ isOpen: true, faqId: faq.id });
  };

  const handleDelete = async (faq: DomainFaqApiItem) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete FAQ "${faq.question}"?`
    );
    if (!confirmed) return;

    setDeletingId(faq.id);
    try {
      await deleteMutation.mutateAsync(faq.id);
      toast.success("FAQ deleted successfully.");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to delete FAQ."));
    } finally {
      setDeletingId(null);
    }
  };

  if (!target) return null;

  return (
    <>
      <AdminDrawer
        isOpen={isOpen}
        onClose={onClose}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        widthClassName="max-w-lg sm:max-w-xl"
      >
        <div className="space-y-6 pb-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold text-[#013E51]">
                Total FAQs: {faqs.length}
              </span>
              <p className="text-[11px] text-[#888888]">
                Shown to visitors in their selected language.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-xs cursor-pointer"
            >
              <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
              <span>Add FAQ</span>
            </button>
          </div>

          {faqsQuery.isLoading && (
            <div className="p-8 text-center space-y-2">
              <FiLoader className="w-6 h-6 text-[#013E51] animate-spin mx-auto" />
              <p className="text-xs text-[#013E51] font-semibold">
                Loading FAQs...
              </p>
            </div>
          )}

          {!faqsQuery.isLoading && faqs.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <FiHelpCircle className="w-8 h-8 text-[#E8B34A] mx-auto" />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#013E51]">
                  No FAQs Configured
                </h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Add common traveler questions and answers to help visitors book
                  with confidence.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCreate}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-xs cursor-pointer"
              >
                <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
                <span>Create First FAQ</span>
              </button>
            </div>
          )}

          {!faqsQuery.isLoading && faqs.length > 0 && (
            <div className="space-y-3">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-2xl bg-white border border-gray-200 hover:border-[#013E51]/30 transition shadow-xs space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-[#013E51]/10 text-[#013E51] font-mono text-[10px] font-bold uppercase shrink-0">
                          #{faq.id}
                        </span>
                        <h4 className="font-bold text-xs sm:text-sm text-[#013E51]">
                          {faq.question}
                        </h4>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                        {faq.answer}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(faq)}
                        title="Edit FAQ"
                        className="p-2 rounded-lg text-gray-600 hover:text-[#013E51] hover:bg-gray-100 transition cursor-pointer"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(faq)}
                        disabled={deletingId === faq.id}
                        title="Delete FAQ"
                        className="p-2 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition cursor-pointer disabled:opacity-50"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AdminDrawer>

      <DomainFaqFormDrawer
        isOpen={formState.isOpen}
        target={target}
        contextTitle={title}
        faqId={formState.faqId}
        onClose={() => setFormState({ isOpen: false, faqId: null })}
        onSuccess={() => setFormState({ isOpen: false, faqId: null })}
      />
    </>
  );
}
