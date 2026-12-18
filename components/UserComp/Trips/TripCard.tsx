"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "sonner";
import { TripApiItem } from "@/models/trip";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import { buildTripDetailsPath } from "@/shared/utils/slugify";
import { useCartStore } from "@/features/cart/useCartStore";
import TripRatingBadge from "./TripRatingBadge";
import SafeImage from "@/shared/components/SafeImage";

interface TripCardProps {
  trip: TripApiItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripCard({ trip, index = 0 }: TripCardProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.tripsPage?.card || {
    perPerson: "EUR / person",
    bookNow: "Book Now",
    addToCart: "Add to Cart",
    addedToCart: '"{title}" added to cart.',
    viewCart: "View Cart",
    categoryPrivate: "Private",
    categoryGroup: "Group",
  };

  const router = useRouter();
  const shouldReduce = useReducedMotion();
  const addTrip = useCartStore((state) => state.addTrip);

  const primaryImageRaw =
    trip.images?.find((img) => img.isPrimary)?.imageUrl ||
    trip.images?.[0]?.imageUrl ||
    "";

  const imageUrl = resolveApiImageUrl(primaryImageRaw);

  const destinationName =
    trip.destination || trip.destinationInfo?.name || "Hurghada";

  const tripTypeName = trip.tripTypeName || "Trip";

  const rawCat = trip.categoryName?.trim().toLowerCase() || "";
  const categoryLabel = rawCat.includes("private")
    ? t.categoryPrivate
    : t.categoryGroup;

  const isPriceOnContact = Number(trip.adultPrice) <= 0;

  const detailsPath = buildTripDetailsPath(locale, trip.id, trip.name);

  const handleCardClick = (e: React.MouseEvent) => {
    // Navigate unless clicking an action button directly
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;
    router.push(detailsPath);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const res = addTrip(trip);
    const toastMessage = t.addedToCart.replace("{title}", trip.name);
    toast.success(toastMessage, {
      action: {
        label: t.viewCart,
        onClick: () => router.push(`/${locale}/cart`),
      },
    });
  };

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 24 }}
      whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.45,
        delay: shouldReduce ? 0 : (index % 6) * 0.08,
        ease: BRAND_EASE,
      }}
      whileHover={shouldReduce ? undefined : { y: -6 }}
      onClick={handleCardClick}
      className="group rounded-[28px] overflow-hidden shadow-[0px_12px_32px_0px_#013E5126] flex flex-col transition-shadow duration-300 hover:shadow-2xl cursor-pointer"
    >
      {/* Clickable Image & Trip Type Ribbon */}
      <Link href={detailsPath} className="block relative w-full aspect-[16/10] overflow-hidden shrink-0">
        <span className="absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full bg-[#013E51]/90 text-white text-xs font-semibold backdrop-blur-xs shadow-xs">
          {tripTypeName}
        </span>

        <SafeImage
          src={imageUrl}
          alt={trip.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
          placeholderVariant="dark"
        />
      </Link>

      <div className="flex-1 flex flex-col justify-between bg-[#013E51] text-white">
        {/* Card Information */}
        <div className="p-5 space-y-2.5 sm:space-y-3">
          {/* Location & Category Row */}
          <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-lato)]">
            <span className="flex items-center gap-1.5 text-white/85 font-semibold text-[14px] leading-none shrink-0">
              <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#E8B34A] shrink-0" />
              <span className="truncate max-w-[150px]">{destinationName}</span>
            </span>

            <span className="text-white/85 font-semibold text-xs sm:text-sm shrink-0">
              {categoryLabel}
            </span>
          </div>

          {/* Trip Title */}
          <Link
            href={detailsPath}
            className="block group-hover:text-[#E8B34A] transition-colors"
          >
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl lg:text-[24px] font-bold text-white group-hover:text-[#E8B34A] transition-colors leading-snug line-clamp-2 min-h-[54px]">
              {trip.name}
            </h3>
          </Link>

          {/* Price & Reviews Row */}
          <div className="flex items-center justify-between gap-2 pt-0.5 font-[family-name:var(--font-lato)]">
            {isPriceOnContact ? (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/10 text-[#E8B34A] font-bold text-xs sm:text-[13px] border border-white/15">
                {t.priceOnContact || "Price available on contact"}
              </span>
            ) : (
              <div className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap shrink-0">
                <span className="font-bold text-xl sm:text-2xl text-white whitespace-nowrap">
                  {Number(trip.adultPrice).toFixed(2)}&nbsp;&euro;
                </span>
                <span className="text-xs text-white/70 whitespace-nowrap">{t.perPerson}</span>
              </div>
            )}

            <TripRatingBadge tripId={trip.id} variant="dark" />
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="px-5 pb-5 pt-1 grid grid-cols-2 gap-2 sm:gap-3 font-[family-name:var(--font-lato)]">
          <Link
            href={detailsPath}
            className="w-full py-2.5 sm:py-3 px-2.5 sm:px-4 rounded-xl bg-[#F7EDE1] hover:bg-[#E8B34A] text-[#013E51] text-xs sm:text-sm font-bold transition-colors flex items-center justify-center text-center shadow-xs cursor-pointer whitespace-nowrap"
          >
            {t.bookNow}
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full py-2.5 sm:py-3 px-2 sm:px-3 rounded-xl border border-white/40 hover:bg-white/10 hover:border-white/70 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 sm:gap-2 text-center cursor-pointer whitespace-nowrap"
          >
            <FiShoppingCart className="w-3.5 sm:w-4 h-3.5 sm:h-4 shrink-0" />
            <span>{t.addToCart}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
