"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import { HotelApiItem } from "@/models/hotel";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import SafeImage from "@/shared/components/SafeImage";
import HotelQuickBookingForm from "./HotelQuickBookingForm";

interface HotelInquiryModalProps {
  hotel: HotelApiItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function HotelInquiryModal({
  hotel,
  isOpen,
  onClose,
}: HotelInquiryModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !hotel) return null;

  const primaryImg =
    hotel.images?.find((img) => img.isPrimary)?.imageUrl ||
    hotel.images?.[0]?.imageUrl;
  const imageSrc = primaryImg ? resolveApiImageUrl(primaryImg) : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-36 bg-slate-100 overflow-hidden">
          <SafeImage
            src={imageSrc}
            alt={hotel.name}
            fill
            sizes="512px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#013E51] via-[#013E51]/60 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <FiX className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold leading-tight">
              {hotel.name}
            </h3>
            <p className="font-[family-name:var(--font-lato)] text-xs text-white/80">
              {hotel.location}
            </p>
          </div>
        </div>

        <div className="p-6">
          <HotelQuickBookingForm
            hotel={hotel}
            submitLabel="Send Reservation Inquiry"
            onSuccessClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}
