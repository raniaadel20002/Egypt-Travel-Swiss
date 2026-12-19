"use client";

import { useMemo, useState } from "react";
import { FiLayers, FiPlus, FiSearch } from "react-icons/fi";
import { toast } from "sonner";
import { HotelApiItem } from "@/models/hotel";
import {
  useActivateHotelMutation,
  useDeactivateHotelMutation,
  useDeleteHotelMutation,
  useHotelsQuery,
} from "@/features/hotels/useHotels";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import DomainFaqsDrawer from "@/components/adminComp/Faq/DomainFaqsDrawer";
import HotelsTable from "./HotelsTable";
import HotelFormDrawer from "./HotelFormDrawer";
import HotelFacilitiesReorderDrawer from "./HotelFacilitiesReorderDrawer";
import HotelImagesDrawer from "./HotelImagesDrawer";
import HotelRatePlansDrawer from "./HotelRatePlansDrawer";
import HotelViewsDrawer from "./HotelViewsDrawer";
import HotelRoomPlansDrawer from "./HotelRoomPlansDrawer";
import HotelDeleteModal from "./HotelDeleteModal";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

type HotelDrawerType = "ratePlans" | "views" | "faqs" | "reorder" | "images" | null;
type StatusFilter = "all" | "active" | "inactive";

export default function AdminHotelsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [rateFilter, setRateFilter] = useState<number | "all">("all");
  const [formDrawer, setFormDrawer] = useState<{
    isOpen: boolean;
    mode: "create" | "edit";
    item: HotelApiItem | null;
  }>({ isOpen: false, mode: "create", item: null });

  const [activeDrawer, setActiveDrawer] = useState<{
    type: HotelDrawerType;
    hotel: HotelApiItem | null;
  }>({ type: null, hotel: null });

  const [isRoomPlansOpen, setIsRoomPlansOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    item: HotelApiItem | null;
  }>({ isOpen: false, item: null });

  const activeQuery = useHotelsQuery({ Language: "EN", PageSize: 200, IsActive: true });
  const inactiveQuery = useHotelsQuery({ Language: "EN", PageSize: 200, IsActive: false });
  const deleteMutation = useDeleteHotelMutation();
  const activateMutation = useActivateHotelMutation();
  const deactivateMutation = useDeactivateHotelMutation();

  const { hotels, counts } = useMemo(() => {
    const activeItems = (activeQuery.data || []).map((h) => ({ ...h, isActive: true }));
    const activeIds = new Set(activeItems.map((h) => h.id));
    const inactiveItems = (inactiveQuery.data || [])
      .filter((h) => !activeIds.has(h.id))
      .map((h) => ({ ...h, isActive: false }));
    const merged = [...activeItems, ...inactiveItems];
    return {
      hotels: merged,
      counts: {
        all: merged.length,
        active: activeItems.length,
        inactive: inactiveItems.length,
      },
    };
  }, [activeQuery.data, inactiveQuery.data]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return hotels.filter((item) => {
      if (statusFilter === "active" && !item.isActive) return false;
      if (statusFilter === "inactive" && item.isActive) return false;
      if (rateFilter !== "all" && item.rate !== rateFilter) return false;
      if (!q) return true;
      return (
        item.name?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        String(item.id).includes(q)
      );
    });
  }, [hotels, searchQuery, statusFilter, rateFilter]);

  const activeHotel =
    hotels.find((h) => h.id === activeDrawer.hotel?.id) || activeDrawer.hotel;
  const closeDrawer = () => setActiveDrawer({ type: null, hotel: null });

  const handleToggleStatus = async (item: HotelApiItem) => {
    const willDeactivate = item.isActive !== false;
    try {
      if (willDeactivate) {
        await deactivateMutation.mutateAsync(item.id);
        toast.success(`"${item.name}" deactivated.`);
      } else {
        await activateMutation.mutateAsync(item.id);
        toast.success(`"${item.name}" activated.`);
      }
    } catch (err) {
      toast.error(
        extractErrorMessage(
          err,
          `Failed to ${willDeactivate ? "deactivate" : "activate"} hotel.`
        )
      );
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.item) return;
    try {
      await deleteMutation.mutateAsync(deleteModal.item.id);
      toast.success("Hotel deleted successfully.");
      setDeleteModal({ isOpen: false, item: null });
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to delete hotel."));
    }
  };

  const isLoading = activeQuery.isLoading || inactiveQuery.isLoading;

  return (
    <AdminShell
      eyebrow="Accommodation & Lodging"
      title="Hotels & Resorts"
      subtitle="Publish and manage luxury resorts, beach hotels, and Nile cruisers with multilingual amenities."
      action={
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsRoomPlansOpen(true)}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF7F2] text-[#013E51] border border-[#013E51]/20 px-4 py-2.5 rounded-xl font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-wider transition shadow-xs cursor-pointer"
          >
            <FiLayers className="w-4 h-4 text-[#E8B34A]" />
            <span>Room Plans</span>
          </button>
          <button
            type="button"
            onClick={() => setFormDrawer({ isOpen: true, mode: "create", item: null })}
            className="inline-flex items-center gap-2 bg-[#013E51] hover:bg-[#025670] text-white px-5 py-2.5 rounded-xl font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer"
          >
            <FiPlus className="w-4 h-4 text-[#E8B34A]" />
            <span>New Hotel</span>
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        <div className="bg-white rounded-[20px] p-4 sm:p-5 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.04)] border border-[#013E51]/10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
          <div className="relative flex-1 lg:max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hotel name, location, or ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-[#FAF7F2]/50 text-xs sm:text-sm text-[#013E51] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#013E51]/20 focus:border-[#013E51]"
            />
            <FiSearch className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", "active", "inactive"] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                  statusFilter === st
                    ? "bg-[#013E51] text-white"
                    : "bg-[#FAF7F2] text-[#013E51] border border-[#013E51]/10 hover:bg-[#013E51]/10"
                }`}
              >
                {st} ({counts[st]})
              </button>
            ))}

            <select
              value={rateFilter}
              onChange={(e) =>
                setRateFilter(e.target.value === "all" ? "all" : Number(e.target.value))
              }
              aria-label="Filter by star rating"
              className="px-3 py-1.5 rounded-xl border border-gray-200 bg-[#FAF7F2] text-xs font-bold text-[#013E51] cursor-pointer"
            >
              <option value="all">All Ratings</option>
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>
        </div>

        {(activeQuery.isError || inactiveQuery.isError) && (
          <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700">
            {extractErrorMessage(
              activeQuery.error || inactiveQuery.error,
              "Failed to load hotels from server."
            )}
          </div>
        )}

        <HotelsTable
          items={filteredItems}
          isLoading={isLoading}
          onEdit={(item) => setFormDrawer({ isOpen: true, mode: "edit", item })}
          onManageRatePlans={(hotel) => setActiveDrawer({ type: "ratePlans", hotel })}
          onManageViews={(hotel) => setActiveDrawer({ type: "views", hotel })}
          onManageFaqs={(hotel) => setActiveDrawer({ type: "faqs", hotel })}
          onReorderFacilities={(hotel) => setActiveDrawer({ type: "reorder", hotel })}
          onManageImages={(hotel) => setActiveDrawer({ type: "images", hotel })}
          onToggleStatus={handleToggleStatus}
          onDelete={(item) => setDeleteModal({ isOpen: true, item })}
        />

        <HotelFormDrawer
          isOpen={formDrawer.isOpen}
          mode={formDrawer.mode}
          item={formDrawer.item}
          onClose={() => setFormDrawer((prev) => ({ ...prev, isOpen: false }))}
        />
        <HotelRatePlansDrawer
          isOpen={activeDrawer.type === "ratePlans"}
          hotel={activeHotel}
          onClose={closeDrawer}
        />
        <HotelViewsDrawer
          isOpen={activeDrawer.type === "views"}
          hotel={activeHotel}
          onClose={closeDrawer}
        />
        <DomainFaqsDrawer
          isOpen={activeDrawer.type === "faqs"}
          target={activeHotel ? { domain: "hotels", hotelId: activeHotel.id } : null}
          eyebrow="Hotel FAQs"
          title={activeHotel ? `FAQs: ${activeHotel.name}` : "Hotel FAQs"}
          subtitle="Manage multilingual FAQs displayed on this hotel's detail page."
          onClose={closeDrawer}
        />
        <HotelRoomPlansDrawer
          isOpen={isRoomPlansOpen}
          onClose={() => setIsRoomPlansOpen(false)}
        />
        <HotelFacilitiesReorderDrawer
          isOpen={activeDrawer.type === "reorder"}
          hotel={activeHotel}
          onClose={closeDrawer}
        />
        <HotelImagesDrawer
          isOpen={activeDrawer.type === "images"}
          hotel={activeHotel}
          onClose={closeDrawer}
        />
        <HotelDeleteModal
          isOpen={deleteModal.isOpen}
          item={deleteModal.item}
          isLoading={deleteMutation.isPending}
          onClose={() => setDeleteModal({ isOpen: false, item: null })}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </AdminShell>
  );
}
