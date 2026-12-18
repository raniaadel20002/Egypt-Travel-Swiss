"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

interface AccommodationCardSkeletonProps {
  index?: number;
}

export default function AccommodationCardSkeleton({
  index = 0,
}: AccommodationCardSkeletonProps) {
  const reduced = useReducedMotion();

  const skeletonVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.1 : 0.4,
      delay: reduced ? 0 : index * 0.06,
      ease: EASE,
    },
  };

  return (
    <motion.div
      {...skeletonVariant}
      className="bg-[#013E51] rounded-[24px] sm:rounded-[28px] p-4 sm:p-5 shadow-lg border border-white/15 animate-pulse flex flex-col justify-between"
    >
      <div>
        {/* Inset Cover Skeleton */}
        <div className="w-full aspect-[16/10] rounded-[16px] sm:rounded-[20px] bg-white/10" />

        {/* Content Skeleton */}
        <div className="pt-4 sm:pt-5 space-y-2">
          <div className="h-3.5 bg-white/15 rounded w-1/3" />
          <div className="h-6 bg-white/15 rounded w-4/5" />
          <div className="h-3.5 bg-white/15 rounded w-2/3" />
        </div>
      </div>

      {/* Button Skeleton */}
      <div className="pt-4 sm:pt-5">
        <div className="h-11 bg-[#F7EDE1]/70 rounded-xl w-full" />
      </div>
    </motion.div>
  );
}
