"use client";

import React from "react";
import { FiTag } from "react-icons/fi";
import { DivingCoursePriceReadItem } from "@/models/divingCourse";

interface CoursePricesSectionProps {
  prices?: DivingCoursePriceReadItem[];
  currency?: string;
  perPersonLabel?: string;
}

function getCurrencySymbol(currency?: string): string {
  const code = (currency || "USD").toUpperCase();
  if (code === "EUR") return "€";
  if (code === "GBP") return "£";
  return "$";
}

export default function CoursePricesSection({
  prices,
  currency,
  perPersonLabel,
}: CoursePricesSectionProps) {
  const validPrices = (prices || []).filter(
    (item) => item.key?.trim() && Number(item.amount) > 0
  );

  if (validPrices.length === 0) return null;

  const symbol = getCurrencySymbol(currency);
  const total = Number(
    validPrices.reduce((acc, item) => acc + Number(item.amount), 0).toFixed(2)
  );

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-sm border border-[#E5DDD0]">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-[#013E51] text-white flex items-center justify-center shrink-0">
          <FiTag className="w-4 h-4 text-[#E8B34A]" />
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#013E51]">
            Price Breakdown
          </h2>
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#013E51]/65">
            Transparent breakdown of your course fee
          </p>
        </div>
      </div>

      <div className="rounded-[20px] bg-[#013E51] text-white p-5 sm:p-6 divide-y divide-white/10">
        {validPrices.map((item, idx) => (
          <div
            key={item.id ?? `${item.key}-${idx}`}
            className="flex items-center justify-between gap-4 py-3 first:pt-0"
          >
            <span className="font-[family-name:var(--font-lato)] text-xs sm:text-sm font-medium text-white/90">
              {item.key}
            </span>
            <span className="font-[family-name:var(--font-lato)] text-sm sm:text-base font-bold text-white shrink-0">
              {symbol}
              {Number(item.amount).toLocaleString()}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between gap-4 pt-3.5">
          <div>
            <span className="font-[family-name:var(--font-lato)] text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E8B34A]">
              Total
            </span>
            {perPersonLabel && (
              <span className="font-[family-name:var(--font-lato)] text-[11px] text-white/65 ml-1.5">
                {perPersonLabel}
              </span>
            )}
          </div>
          <span className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#E8B34A] shrink-0">
            {symbol}
            {total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
