"use client";

import React from "react";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightTransferOptionProps {
  transferService: boolean;
  onTransferServiceChange: (enabled: boolean) => void;
  hotelDropoff: string;
  onHotelDropoffChange: (value: string) => void;
}

export default function FlightTransferOption({
  transferService,
  onTransferServiceChange,
  hotelDropoff,
  onHotelDropoffChange,
}: FlightTransferOptionProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  return (
    <div
      className={`rounded-2xl border p-4 transition-colors ${
        transferService
          ? "border-[#E8B34A]/70 bg-[#E8B34A]/10"
          : "border-[#E5DDD0] bg-[#FAF7F2]/70"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="flex items-center gap-3 min-w-0 cursor-pointer">
          <input
            type="checkbox"
            checked={transferService}
            onChange={(event) => {
              const enabled = event.target.checked;
              onTransferServiceChange(enabled);
              if (!enabled) onHotelDropoffChange("");
            }}
            className="w-4 h-4 shrink-0 rounded accent-[#013E51] cursor-pointer"
          />
          <span className="min-w-0">
            <span className="block text-sm font-bold text-[#013E51]">
              {t.transferServiceLabel}
            </span>
            <span className="block text-xs text-[#013E51]/65 mt-0.5">
              {t.transferServiceDescription}
            </span>
          </span>
        </label>

        {transferService && (
          <div className="sm:ml-auto sm:w-full sm:max-w-[360px]">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#013E51]/70 mb-1">
              {t.hotelDropoffLabel} *
            </label>
            <input
              type="text"
              required
              value={hotelDropoff}
              onChange={(event) => onHotelDropoffChange(event.target.value)}
              placeholder={t.hotelDropoffPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DDD0] text-xs font-semibold text-[#013E51] placeholder:text-[#013E51]/35 focus:outline-hidden focus:ring-2 focus:ring-[#E8B34A]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
