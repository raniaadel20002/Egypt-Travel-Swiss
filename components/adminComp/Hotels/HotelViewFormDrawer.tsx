"use client";

import { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import { toast } from "sonner";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  createEmptyHotelTranslation,
  HotelTranslationInput,
} from "@/models/hotel";
import {
  useCreateHotelViewMutation,
  useHotelViewAllLanguagesQuery,
  useUpdateHotelViewMutation,
} from "@/features/hotels/useHotelViews";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import LanguageFlag from "@/components/adminComp/Common/LanguageFlag";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface HotelViewFormDrawerProps {
  isOpen: boolean;
  hotelId: number;
  hotelName: string;
  hotelViewId: number | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function HotelViewFormDrawer({
  isOpen,
  hotelId,
  hotelName,
  hotelViewId,
  onClose,
  onSuccess,
}: HotelViewFormDrawerProps) {
  const isEdit = Boolean(hotelViewId);

  const [name, setName] = useState<HotelTranslationInput>(
    createEmptyHotelTranslation()
  );

  const multiLangQuery = useHotelViewAllLanguagesQuery(
    hotelViewId ?? undefined,
    isOpen && isEdit
  );

  const createMutation = useCreateHotelViewMutation();
  const updateMutation = useUpdateHotelViewMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  useEffect(() => {
    if (!isOpen) return;

    if (!isEdit) {
      setName(createEmptyHotelTranslation());
      return;
    }

    if (multiLangQuery.data) {
      setName({
        en: multiLangQuery.data.name.en || "",
        fr: multiLangQuery.data.name.fr || "",
        ru: multiLangQuery.data.name.ru || "",
        ro: multiLangQuery.data.name.ro || "",
        it: multiLangQuery.data.name.it || "",
      });
    }
  }, [isOpen, isEdit, multiLangQuery.data]);

  const handleNameChange = (key: keyof HotelTranslationInput, val: string) => {
    setName((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.en.trim()) {
      toast.error("English view name is required.");
      return;
    }

    const payloadName: HotelTranslationInput = {
      en: name.en.trim(),
      fr: name.fr.trim() || name.en.trim(),
      ru: name.ru.trim() || name.en.trim(),
      ro: name.ro.trim() || name.en.trim(),
      it: name.it.trim() || name.en.trim(),
    };

    try {
      if (isEdit && hotelViewId) {
        await updateMutation.mutateAsync({
          id: hotelViewId,
          hotelId,
          name: payloadName,
        });
        toast.success("Hotel view updated successfully.");
      } else {
        await createMutation.mutateAsync({
          hotelId,
          name: payloadName,
        });
        toast.success("Hotel view created successfully.");
      }
      onSuccess();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to save hotel view."));
    }
  };

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={hotelName}
      title={isEdit ? "Edit Hotel View" : "Create New Hotel View"}
      subtitle="Define room view options (e.g. Sea View, Pool View, Garden View) across all 5 languages."
      widthClassName="max-w-lg sm:max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-6 pb-6">
        <div className="space-y-4">
          <label className="text-xs font-bold uppercase tracking-wider text-[#013E51] block">
            View Name Across Languages
          </label>

          <div className="space-y-3.5">
            {TRIP_TYPE_LANGUAGES.map((lang) => {
              const key = lang.code.toLowerCase() as keyof HotelTranslationInput;
              const isEn = lang.code === "EN";

              return (
                <div
                  key={lang.code}
                  className={`p-4 rounded-2xl border space-y-2.5 ${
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

                  <input
                    type="text"
                    required={isEn}
                    value={name[key] || ""}
                    onChange={(e) => handleNameChange(key, e.target.value)}
                    placeholder={`e.g. Sea View, Pool View (${lang.code})...`}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013E51]/20 focus:border-[#013E51]"
                  />
                </div>
              );
            })}
          </div>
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
            <span>{isSubmitting ? "Saving..." : "Save View"}</span>
          </button>
        </div>
      </form>
    </AdminDrawer>
  );
}
