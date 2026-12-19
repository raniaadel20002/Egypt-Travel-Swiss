"use client";

import { useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPlus, FiSearch } from "react-icons/fi";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import { DivingCourseApiItem } from "@/models/divingCourse";
import {
  useActivateDivingCourseMutation,
  useDeactivateDivingCourseMutation,
  useDeleteDivingCourseMutation,
  useDivingCoursesQuery,
} from "@/features/divingCourses/useDivingCourses";
import DivingCoursesTable from "./DivingCoursesTable";
import DivingCourseFormDrawer from "./DivingCourseFormDrawer";
import DivingCourseImagesDrawer from "./DivingCourseImagesDrawer";
import DivingCourseFacilitiesReorderDrawer from "./DivingCourseFacilitiesReorderDrawer";
import DivingCourseReviewsDrawer from "./DivingCourseReviewsDrawer";
import DivingCourseDeleteModal from "./DivingCourseDeleteModal";
import DomainFaqsDrawer from "@/components/adminComp/Faq/DomainFaqsDrawer";

type StatusFilter = "all" | "active" | "inactive";

export default function AdminDivingCoursesPage() {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const [formDrawerOpen, setFormDrawerOpen] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [selectedCourseForImages, setSelectedCourseForImages] =
    useState<DivingCourseApiItem | null>(null);
  const [selectedCourseForFacilities, setSelectedCourseForFacilities] =
    useState<DivingCourseApiItem | null>(null);
  const [selectedCourseForReviews, setSelectedCourseForReviews] =
    useState<DivingCourseApiItem | null>(null);
  const [selectedCourseForFaqs, setSelectedCourseForFaqs] =
    useState<DivingCourseApiItem | null>(null);
  const [deletingCourse, setDeletingCourse] =
    useState<DivingCourseApiItem | null>(null);

  const activeQuery = useDivingCoursesQuery({
    pageNumber: 1,
    pageSize: 200,
    isActive: true,
    language: "en",
  });
  const inactiveQuery = useDivingCoursesQuery({
    pageNumber: 1,
    pageSize: 200,
    isActive: false,
    language: "en",
  });

  const deleteMutation = useDeleteDivingCourseMutation();
  const activateMutation = useActivateDivingCourseMutation();
  const deactivateMutation = useDeactivateDivingCourseMutation();

  const { allCourses, counts } = useMemo(() => {
    const activeItems = (activeQuery.data?.data || []).map((c) => ({
      ...c,
      isActive: true,
    }));
    const activeIds = new Set(activeItems.map((c) => c.id));
    const inactiveItems = (inactiveQuery.data?.data || [])
      .filter((c) => !activeIds.has(c.id))
      .map((c) => ({ ...c, isActive: false }));
    const merged = [...activeItems, ...inactiveItems];
    return {
      allCourses: merged,
      counts: {
        all: merged.length,
        active: activeItems.length,
        inactive: inactiveItems.length,
      },
    };
  }, [activeQuery.data, inactiveQuery.data]);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCourses.filter((c) => {
      if (statusFilter === "active" && !c.isActive) return false;
      if (statusFilter === "inactive" && c.isActive) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q))
      );
    });
  }, [allCourses, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / pageSize));
  const paginatedCourses = useMemo(() => {
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    return filteredCourses.slice(start, start + pageSize);
  }, [filteredCourses, page, totalPages]);

  const handleToggleStatus = async (course: DivingCourseApiItem) => {
    if (course.isActive !== false) {
      await deactivateMutation.mutateAsync(course.id);
    } else {
      await activateMutation.mutateAsync(course.id);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingCourse) return;
    await deleteMutation.mutateAsync(deletingCourse.id);
    setDeletingCourse(null);
  };

  const isLoading = activeQuery.isLoading || inactiveQuery.isLoading;

  return (
    <AdminShell
      eyebrow="Courses & Training"
      title="Diving Courses"
      subtitle="Manage scuba diving certifications, features, gallery photos, FAQs, and reviews"
      action={
        <button
          type="button"
          onClick={() => {
            setEditingCourseId(null);
            setFormDrawerOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#013E51] text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-[#013E51]/90 transition cursor-pointer"
        >
          <FiPlus className="w-4 h-4 text-[#E8B34A]" />
          <span>New Course</span>
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-80">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search courses..."
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-gray-200 bg-white focus:outline-hidden focus:border-[#013E51]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "active", "inactive"] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                  statusFilter === st
                    ? "bg-[#013E51] text-white"
                    : "bg-white text-[#013E51] border border-[#013E51]/15 hover:bg-[#FAF7F2]"
                }`}
              >
                {st} ({counts[st]})
              </button>
            ))}
          </div>
        </div>

        <DivingCoursesTable
          courses={paginatedCourses}
          isLoading={isLoading}
          onEdit={(course) => {
            setEditingCourseId(course.id);
            setFormDrawerOpen(true);
          }}
          onDelete={setDeletingCourse}
          onOpenImages={setSelectedCourseForImages}
          onOpenFacilities={setSelectedCourseForFacilities}
          onOpenReviews={setSelectedCourseForReviews}
          onOpenFaqs={setSelectedCourseForFaqs}
          onToggleStatus={handleToggleStatus}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:text-[#013E51] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-[#013E51] px-2">
              Page {Math.min(page, totalPages)} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="p-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:text-[#013E51] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {formDrawerOpen && (
        <DivingCourseFormDrawer
          courseId={editingCourseId}
          isOpen={formDrawerOpen}
          onClose={() => {
            setFormDrawerOpen(false);
            setEditingCourseId(null);
          }}
        />
      )}
      {selectedCourseForImages && (
        <DivingCourseImagesDrawer
          course={selectedCourseForImages}
          isOpen={true}
          onClose={() => setSelectedCourseForImages(null)}
        />
      )}
      {selectedCourseForFacilities && (
        <DivingCourseFacilitiesReorderDrawer
          course={selectedCourseForFacilities}
          isOpen={true}
          onClose={() => setSelectedCourseForFacilities(null)}
        />
      )}
      {selectedCourseForReviews && (
        <DivingCourseReviewsDrawer
          course={selectedCourseForReviews}
          isOpen={true}
          onClose={() => setSelectedCourseForReviews(null)}
        />
      )}
      <DomainFaqsDrawer
        isOpen={Boolean(selectedCourseForFaqs)}
        target={
          selectedCourseForFaqs
            ? { domain: "diving-courses", courseId: selectedCourseForFaqs.id }
            : null
        }
        eyebrow="Diving Course FAQs"
        title={
          selectedCourseForFaqs
            ? `FAQs: ${selectedCourseForFaqs.name}`
            : "Diving Course FAQs"
        }
        subtitle="Manage multilingual FAQs displayed on this diving course's detail page."
        onClose={() => setSelectedCourseForFaqs(null)}
      />
      {deletingCourse && (
        <DivingCourseDeleteModal
          course={deletingCourse}
          isOpen={true}
          isPending={deleteMutation.isPending}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingCourse(null)}
        />
      )}
    </AdminShell>
  );
}
