"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiStar, FiCheckCircle } from "react-icons/fi";
import {
  DivingCourseApiItem,
  getDivingCourseDisplayPrice,
} from "@/models/divingCourse";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildDivingCourseDetailsPath } from "@/shared/utils/slugify";
import SafeImage from "@/shared/components/SafeImage";

interface CourseCardProps {
  course: DivingCourseApiItem;
  index?: number;
}

function formatCurrencyPrice(price: number, currency: string) {
  const code = (currency || "EUR").toUpperCase();
  if (code === "EUR") return `€${price}`;
  if (code === "USD") return `$${price}`;
  if (code === "GBP") return `£${price}`;
  return `${price} ${code}`;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const cardT = dictionary.divingCourses.card;

  const detailsPath = buildDivingCourseDetailsPath(
    locale,
    course.id,
    course.name
  );

  const firstImage = course.images?.[0]?.imageUrl || course.images?.[0]?.url;
  const imageSrc = firstImage ? resolveApiImageUrl(firstImage) : "";

  const ratingValue =
    typeof course.averageRating === "number" && course.averageRating > 0
      ? course.averageRating
      : typeof course.rating === "number" && course.rating > 0
      ? course.rating
      : 0;

  const reviewsCount =
    typeof course.totalReviews === "number"
      ? course.totalReviews
      : typeof course.reviewsCount === "number"
      ? course.reviewsCount
      : 0;

  const hasReviews = reviewsCount > 0 && ratingValue > 0;
  const noReviewsText = dictionary.tripsPage?.card?.noReviewsYet || "No reviews yet";

  const sortedFacilities = [...(course.facilities || [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  const displayFacilities = sortedFacilities.slice(0, 3);

  const handleCardClick = () => {
    router.push(detailsPath);
  };

  return (
    <motion.article
      onClick={handleCardClick}
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.08, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduce ? undefined : { y: -4 }}
      className="rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0px_8px_24px_0px_rgba(1,62,81,0.18)] hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
    >
      {/* Course Image & Top Badges */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden shrink-0">
        <SafeImage
          src={imageSrc}
          alt={course.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          placeholderVariant="dark"
        />

        {/* Top-right rating pill */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1 bg-[#013E51]/90 backdrop-blur-xs text-white border border-white/15 px-2.5 py-1 rounded-full shadow-xs text-xs font-bold">
          {hasReviews ? (
            <>
              <FiStar className="w-3.5 h-3.5 text-[#E8B34A] fill-[#E8B34A]" />
              <span>{ratingValue.toFixed(1)}</span>
              <span className="text-[10px] text-white/75 font-normal">
                ({reviewsCount})
              </span>
            </>
          ) : (
            <span className="text-[11px] font-medium text-white/80">
              {noReviewsText}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between bg-[#013E51] text-white">
        <div>
          {/* Course Name */}
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-[26px] font-bold text-white group-hover:text-[#E8B34A] transition-colors leading-tight mb-2">
            {course.name}
          </h3>

          {/* Description */}
          <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-2 mb-4">
            {course.description}
          </p>

          {/* Facility Highlights */}
          {displayFacilities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-5">
              {displayFacilities.map((fac) => (
                <span
                  key={fac.id || fac.name}
                  className="inline-flex items-center gap-1 bg-white/10 border border-white/15 text-white text-[11px] px-2.5 py-1 rounded-full font-medium"
                >
                  <FiCheckCircle className="w-3 h-3 text-[#E8B34A] shrink-0" />
                  <span className="truncate max-w-[140px]">
                    {fac.name || fac.values}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div>
          {/* Pricing Row */}
          <div className="flex items-baseline justify-between pt-4 border-t border-white/15">
            <span className="font-[family-name:var(--font-lato)] text-[10px] tracking-wider uppercase text-white/70 font-bold">
              {cardT.startingFrom}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-white">
                {formatCurrencyPrice(
                  getDivingCourseDisplayPrice(course),
                  course.currency
                )}
              </span>
              <span className="font-[family-name:var(--font-lato)] text-xs text-white/70">
                {cardT.perPerson}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-5">
            <Link
              href={detailsPath}
              onClick={(e) => e.stopPropagation()}
              className="w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-[#F7EDE1] text-[#013E51] text-xs font-bold uppercase tracking-wider hover:bg-[#E8B34A] transition-colors duration-200 shadow-xs"
            >
              {cardT.details}
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
