"use client";

import BlogHeroBanner from "./BlogHeroBanner";
import BlogGridSection from "./BlogGridSection";
import PageLogoWatermark from "@/components/UserComp/Common/PageLogoWatermark";

export default function BlogPage() {
  return (
    <div className="w-full bg-[#F7EDE1] min-h-screen">
      {/* 1. Hero Section */}
      <BlogHeroBanner />

      {/* 2. Main Blog Section */}
      <div className="relative isolate overflow-hidden">
        <PageLogoWatermark />
        <div className="relative z-10">
          <BlogGridSection />
        </div>
      </div>
    </div>
  );
}
