"use client";

import AccommodationHeroBanner from "./AccommodationHeroBanner";
import AccommodationGridSection from "./AccommodationGridSection";
import PageLogoWatermark from "@/components/UserComp/Common/PageLogoWatermark";

export default function AccommodationPage() {
  return (
    <div className="w-full bg-[#F7EDE1] min-h-screen">
      {/* 1. Hero Section */}
      <AccommodationHeroBanner />

      {/* 2. Main Accommodation Section */}
      <div className="relative isolate overflow-hidden">
        <PageLogoWatermark />
        <div className="relative z-10">
          <AccommodationGridSection />
        </div>
      </div>
    </div>
  );
}
