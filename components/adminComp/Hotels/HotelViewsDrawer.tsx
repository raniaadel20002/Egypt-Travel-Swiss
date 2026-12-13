"use client";

import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiLoader } from "react-icons/fi";
import { toast } from "sonner";
import { HotelApiItem, HotelViewApiItem } from "@/models/hotel";
import {
  useDeleteHotelViewMutation,
  useHotelViewsQuery,
} from "@/features/hotels/useHotelViews";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import HotelViewFormDrawer from "./HotelViewFormDrawer";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface HotelViewsDrawerProps {
  isOpen: boolean;
  hotel: HotelApiItem | null;
  onClose: () => void;
}

export default function HotelViewsDrawer({
  isOpen,
  hotel,
  onClose,
}: HotelViewsDrawerProps) {
  const [formState, setFormState] = useState<{
    isOpen: boolean;
    hotelViewId: number | null;
  }>({
    isOpen: false,
    hotelViewId: null,
  });

  const [deletingId, setDeletingId] = useState<number | null>(null);

  const hotelViewsQuery = useHotelViewsQuery(
    hotel ? { HotelId: hotel.id, Language: "EN" } : undefined,
    isOpen && Boolean(hotel)
  );

  const deleteMutation = useDeleteHotelViewMutation();
  const views = hotelViewsQuery.data || [];

  const handleCreate = () => {
    setFormState({ isOpen: true, hotelViewId: null });
  };

  const handleEdit = (view: HotelViewApiItem) => {
    setFormState({ isOpen: true, hotelViewId: view.id });
  };

  const handleDelete = async (view: HotelViewApiItem) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete hotel view "${view.name}"?`
    );
    if (!confirmed) return;

    setDeletingId(view.id);
    try {
      await deleteMutation.mutateAsync(view.id);
      toast.success("Hotel view deleted successfully.");
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to delete hotel view."));
    } finally {
      setDeletingId(null);
    }
  };

  if (!hotel) return null;

  return (
    <>
      <AdminDrawer
        isOpen={isOpen}
        onClose={onClose}
        eyebrow="Room View Options"
        title={`Hotel Views: ${hotel.name}`}
        subtitle="Manage available room views (e.g. Sea View, Pool View, Garden View) required during guest booking."
        widthClassName="max-w-lg sm:max-w-xl"
      >
        <div className="space-y-6 pb-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <span className="text-xs font-bold text-[#013E51]">
                Total Views: {views.length}
              </span>
              <p className="text-[11px] text-[#888888]">
                At least one view is required so guests can book rooms at this hotel.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-xs cursor-pointer"
            >
              <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
              <span>Add View</span>
            </button>
          </div>

          {hotelViewsQuery.isLoading && (
            <div className="p-8 text-center space-y-2">
              <FiLoader className="w-6 h-6 text-[#013E51] animate-spin mx-auto" />
              <p className="text-xs text-[#013E51] font-semibold">
                Loading hotel views...
              </p>
            </div>
          )}

          {!hotelViewsQuery.isLoading && views.length === 0 && (
            <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <FiEye className="w-8 h-8 text-[#E8B34A] mx-auto" />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#013E51]">
                  No Views Configured
                </h4>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Add room views such as Sea View, Pool View, or Garden View so
                  guests can complete room bookings for this property.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCreate}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-xs cursor-pointer"
              >
                <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
                <span>Create First View</span>
              </button>
            </div>
          )}

          {!hotelViewsQuery.isLoading && views.length > 0 && (
            <div className="space-y-3">
              {views.map((view) => (
                <div
                  key={view.id}
                  className="p-4 rounded-2xl bg-white border border-gray-200 hover:border-[#013E51]/30 transition shadow-xs"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-0.5 rounded-md bg-[#013E51]/10 text-[#013E51] font-mono text-[10px] font-bold uppercase shrink-0">
                        #{view.id}
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-[#013E51] truncate">
                        {view.name}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEdit(view)}
                        title="Edit View"
                        className="p-2 rounded-lg text-gray-600 hover:text-[#013E51] hover:bg-gray-100 transition cursor-pointer"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(view)}
                        disabled={deletingId === view.id}
                        title="Delete View"
                        className="p-2 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition cursor-pointer disabled:opacity-50"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AdminDrawer>

      <HotelViewFormDrawer
        isOpen={formState.isOpen}
        hotelId={hotel.id}
        hotelName={hotel.name}
        hotelViewId={formState.hotelViewId}
        onClose={() => setFormState({ isOpen: false, hotelViewId: null })}
        onSuccess={() => setFormState({ isOpen: false, hotelViewId: null })}
      />
    </>
  );
}
