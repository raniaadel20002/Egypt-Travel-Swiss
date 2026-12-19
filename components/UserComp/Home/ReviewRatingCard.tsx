"use client";

import { FiStar, FiArrowRight } from "react-icons/fi";

const DEFAULT_BREAKDOWN = [
  { star: 5, percent: 0 },
  { star: 4, percent: 0 },
  { star: 3, percent: 0 },
  { star: 2, percent: 0 },
  { star: 1, percent: 0 },
];

interface ReviewRatingCardProps {
  onWriteReview: () => void;
  averageRating?: number;
  totalReviews?: number;
  breakdown?: { star: number; percent: number }[];
}

export default function ReviewRatingCard({
  onWriteReview,
  averageRating = 0,
  totalReviews = 0,
  breakdown = DEFAULT_BREAKDOWN,
}: ReviewRatingCardProps) {
  const hasReviews = totalReviews > 0 && averageRating > 0;
  const formattedRating = hasReviews ? averageRating.toFixed(1) : "0.0";
  const filledStars = hasReviews ? Math.round(averageRating) : 0;

  return (
    <div className="bg-[#013E51] text-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-lg border border-white/15 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-[family-name:var(--font-lato)] text-5xl sm:text-6xl font-bold text-white leading-none">
            {formattedRating}
          </span>
          <span className="font-[family-name:var(--font-lato)] text-2xl font-normal text-white/60">
            / 5
          </span>
        </div>

        {/* Gold Stars */}
        <div className="flex items-center gap-1.5 mb-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <FiStar
              key={s}
              className={`text-lg ${
                s <= filledStars
                  ? "fill-[#E8B34A] text-[#E8B34A]"
                  : "text-white/25"
              }`}
            />
          ))}
        </div>

        <p className="font-[family-name:var(--font-lato)] text-xs text-white/75 font-medium mb-6">
          {totalReviews > 0
            ? `Based on ${totalReviews} verified traveler review${totalReviews === 1 ? "" : "s"}`
            : "No reviews yet"}
        </p>

        <div className="w-full h-px bg-white/15 mb-6" />

        {/* Rating Bars */}
        <div className="space-y-3">
          {breakdown.map((item) => (
            <div
              key={item.star}
              className="flex items-center gap-2.5 font-[family-name:var(--font-lato)] text-xs"
            >
              <span className="font-semibold text-white flex items-center gap-1 w-7 shrink-0 text-xs">
                <span>{item.star}</span>
                <FiStar className="w-2.5 h-2.5 fill-[#E8B34A] text-[#E8B34A]" />
              </span>
              <div className="flex-1 h-2 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E8B34A] rounded-full transition-all duration-500"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <span className="text-white/70 font-medium w-8 text-right shrink-0">
                {item.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Button */}
      <button
        type="button"
        onClick={onWriteReview}
        className="w-full h-[52px] bg-[#F7EDE1] hover:bg-[#E8B34A] text-[#013E51] rounded-full font-[family-name:var(--font-lato)] font-bold text-sm sm:text-base transition-colors shadow-sm flex items-center justify-center gap-2 mt-6 sm:mt-8 cursor-pointer"
      >
        <span>Write a Review</span>
        <FiArrowRight className="text-base" />
      </button>
    </div>
  );
}
