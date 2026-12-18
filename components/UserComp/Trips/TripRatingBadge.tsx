"use client";

import { FaStar } from "react-icons/fa";
import { useTripReviewSummary } from "@/features/trips/useTripReviewSummary";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TripRatingBadgeProps {
  tripId: number;
  variant?: "light" | "dark";
}

export default function TripRatingBadge({
  tripId,
  variant = "dark",
}: TripRatingBadgeProps) {
  const { dictionary } = useLocale();
  const { rating, count, isLoading } = useTripReviewSummary(tripId);

  const t = dictionary.tripsPage?.card;
  const noReviewsText = t?.noReviewsYet || "No reviews yet";
  const reviewLabel =
    count === 1
      ? t?.reviewsSingular || "Review"
      : t?.reviewsPlural || "Reviews";

  const isDark = variant === "dark";

  if (isLoading) {
    return (
      <span className="flex items-center gap-1.5 animate-pulse whitespace-nowrap shrink-0">
        <span
          className={`w-4 h-4 rounded-full shrink-0 ${
            isDark ? "bg-white/20" : "bg-gray-200"
          }`}
        />
        <span
          className={`w-14 h-4 rounded-sm ${
            isDark ? "bg-white/20" : "bg-gray-200"
          }`}
        />
      </span>
    );
  }

  if (count === 0) {
    return (
      <span
        className={`inline-flex items-center text-xs font-medium whitespace-nowrap shrink-0 ${
          isDark ? "text-white/70" : "text-[#888888]"
        }`}
      >
        {noReviewsText}
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1 sm:gap-1.5 font-[family-name:var(--font-lato)] whitespace-nowrap shrink-0">
      <FaStar className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#E8B34A] shrink-0" />
      <span
        className={`font-bold text-sm sm:text-base leading-none ${
          isDark ? "text-white" : "text-[#013E51]"
        }`}
      >
        {rating}
      </span>
      <span
        className={`text-xs sm:text-sm font-medium leading-none whitespace-nowrap ${
          isDark ? "text-white/70" : "text-[#666666]"
        }`}
      >
        ({count} {reviewLabel})
      </span>
    </span>
  );
}
