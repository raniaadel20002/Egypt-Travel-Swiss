"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiDownload, FiLoader } from "react-icons/fi";
import { toast } from "sonner";
import { BookingReceiptData } from "@/models/bookingReceipt";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { toDialDigits, useSiteSettings } from "@/features/settings/useSettings";
import { downloadBookingReceiptPdf } from "@/shared/utils/pdf/generateBookingReceiptPdf";

interface BookingSuccessActionsProps {
  bookingTitle?: string;
  receiptData?: BookingReceiptData | null;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function BookingSuccessActions({
  bookingTitle,
  receiptData,
}: BookingSuccessActionsProps) {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  const t = dict.bookingSuccess.actions as Record<string, string>;
  const settings = useSiteSettings();
  const conciergeDigits = toDialDigits(settings.whatsapp_concierge_number);

  const hasWhatsApp = Boolean(conciergeDigits);
  const hasReceipt = Boolean(receiptData);

  if (!hasWhatsApp && !hasReceipt) {
    return null;
  }

  const rawMessage = (t.defaultInquiry || "").replace(
    "{title}",
    bookingTitle || "Egypt Experience"
  );
  const whatsAppUrl = hasWhatsApp
    ? `https://wa.me/${conciergeDigits}?text=${encodeURIComponent(rawMessage)}`
    : "";

  const handleDownloadPdf = async () => {
    if (!receiptData || isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    try {
      const resolvedEmail =
        settings.email &&
        settings.email.toLowerCase() !== "hello@egyptdreams.com"
          ? settings.email
          : "info@egyptTravelswiss.com";
      const resolvedWebsite =
        typeof window !== "undefined" &&
        window.location.hostname !== "localhost" &&
        window.location.hostname !== "127.0.0.1"
          ? window.location.host
          : "egypttravelswiss.com";

      await downloadBookingReceiptPdf(receiptData, {
        company: {
          email: resolvedEmail,
          phone: settings.phone_number || undefined,
          whatsapp: settings.whatsapp_number || undefined,
          website: resolvedWebsite,
        },
      });
      toast.success(t.receiptDownloaded || "Booking receipt PDF downloaded.");
    } catch {
      toast.error(
        t.receiptDownloadError || "Unable to generate PDF receipt. Please try again."
      );
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.32, ease: BRAND_EASE }}
      className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4 print:hidden"
    >
      {hasReceipt && (
        <motion.button
          type="button"
          onClick={handleDownloadPdf}
          disabled={isDownloadingPdf}
          whileHover={shouldReduce || isDownloadingPdf ? undefined : { scale: 1.02 }}
          whileTap={shouldReduce || isDownloadingPdf ? undefined : { scale: 0.98 }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#013E51] hover:bg-[#024f67] text-white text-sm font-bold uppercase tracking-wider transition-colors shadow-md hover:shadow-lg cursor-pointer disabled:opacity-70 disabled:cursor-wait"
        >
          {isDownloadingPdf ? (
            <FiLoader className="w-4.5 h-4.5 animate-spin text-[#E8B34A]" />
          ) : (
            <FiDownload className="w-4.5 h-4.5 text-[#E8B34A]" />
          )}
          <span>
            {isDownloadingPdf
              ? t.generatingReceipt || "Generating PDF..."
              : t.downloadReceipt || "Download Receipt (PDF)"}
          </span>
        </motion.button>
      )}

      {hasWhatsApp && (
        <motion.a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={shouldReduce ? undefined : { scale: 1.02 }}
          whileTap={shouldReduce ? undefined : { scale: 0.98 }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold uppercase tracking-wider transition-colors shadow-md hover:shadow-lg cursor-pointer"
        >
          <FaWhatsapp className="w-5 h-5" />
          <span>{t.chatWhatsApp}</span>
        </motion.a>
      )}
    </motion.div>
  );
}
