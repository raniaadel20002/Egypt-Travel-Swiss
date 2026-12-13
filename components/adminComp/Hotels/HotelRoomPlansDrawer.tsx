"use client";

import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiLayers, FiLoader, FiSave, FiUsers } from "react-icons/fi";
import { toast } from "sonner";
import { RoomPlanApiItem } from "@/models/hotel";
import {
  useCreateRoomPlanMutation,
  useDeleteRoomPlanMutation,
  useRoomPlansQuery,
  useUpdateRoomPlanMutation,
} from "@/features/hotels/useRoomPlans";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";
import { extractErrorMessage } from "@/shared/utils/errorHandler";

interface HotelRoomPlansDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HotelRoomPlansDrawer({
  isOpen,
  onClose,
}: HotelRoomPlansDrawerProps) {
  const [editingPlan, setEditingPlan] = useState<RoomPlanApiItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [maxAdultPerson, setMaxAdultPerson] = useState(2);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const roomPlansQuery = useRoomPlansQuery(isOpen);
  const createMutation = useCreateRoomPlanMutation();
  const updateMutation = useUpdateRoomPlanMutation();
  const deleteMutation = useDeleteRoomPlanMutation();

  const plans = roomPlansQuery.data || [];
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const openCreateForm = () => {
    setEditingPlan(null);
    setName("");
    setDescription("");
    setMaxAdultPerson(2);
    setShowForm(true);
  };

  const openEditForm = (plan: RoomPlanApiItem) => {
    setEditingPlan(plan);
    setName(plan.name || "");
    setDescription(plan.description || "");
    setMaxAdultPerson(plan.maxAdultPerson || 1);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPlan(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Room plan name is required.");
      return;
    }

    const payload = {
      name: name.trim(),
      description: description.trim(),
      maxAdultPerson: Math.max(1, Number(maxAdultPerson) || 1),
    };

    try {
      if (editingPlan) {
        await updateMutation.mutateAsync({ id: editingPlan.id, ...payload });
        toast.success("Room plan updated successfully.");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Room plan created successfully.");
      }
      closeForm();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to save room plan."));
    }
  };

  const handleDelete = async (plan: RoomPlanApiItem) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete room plan "${plan.name}"?`
    );
    if (!confirmed) return;

    setDeletingId(plan.id);
    try {
      await deleteMutation.mutateAsync(plan.id);
      toast.success("Room plan deleted successfully.");
      if (editingPlan?.id === plan.id) closeForm();
    } catch (err) {
      toast.error(extractErrorMessage(err, "Failed to delete room plan."));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Global Room Types"
      title="Room Plans & Capacity"
      subtitle="Manage room categories (Single, Double, Triple, Suite, Family) and maximum adult occupancy across all hotels."
      widthClassName="max-w-lg sm:max-w-xl"
    >
      <div className="space-y-6 pb-6">
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div>
            <span className="text-xs font-bold text-[#013E51]">
              Total Room Plans: {plans.length}
            </span>
            <p className="text-[11px] text-[#888888]">
              Shared globally across all hotel room bookings.
            </p>
          </div>
          {!showForm && (
            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] transition shadow-xs cursor-pointer"
            >
              <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
              <span>Add Room Plan</span>
            </button>
          )}
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#013E51]/15 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#013E51]">
                {editingPlan ? `Edit Room Plan #${editingPlan.id}` : "New Room Plan"}
              </h4>
              <button
                type="button"
                onClick={closeForm}
                className="text-xs font-semibold text-gray-500 hover:text-[#013E51] cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-[#013E51] mb-1">
                  Room Plan Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Double, Triple, Family Suite"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#013E51] mb-1">
                  Max Adults *
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={maxAdultPerson}
                  onChange={(e) => setMaxAdultPerson(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#013E51] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Bed configuration and occupancy notes..."
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#013E51]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={closeForm}
                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-[#013E51] hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#013E51] text-white text-xs font-bold hover:bg-[#025670] disabled:opacity-50 cursor-pointer"
              >
                <FiSave className="w-3.5 h-3.5 text-[#E8B34A]" />
                <span>{isSubmitting ? "Saving..." : "Save Room Plan"}</span>
              </button>
            </div>
          </form>
        )}

        {roomPlansQuery.isLoading && (
          <div className="p-8 text-center space-y-2">
            <FiLoader className="w-6 h-6 text-[#013E51] animate-spin mx-auto" />
            <p className="text-xs text-[#013E51] font-semibold">
              Loading room plans...
            </p>
          </div>
        )}

        {!roomPlansQuery.isLoading && plans.length === 0 && (
          <div className="p-8 text-center rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <FiLayers className="w-8 h-8 text-[#E8B34A] mx-auto" />
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-[#013E51]">
                No Room Plans Configured
              </h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Create room categories like Single, Double, Triple, or Family Room.
              </p>
            </div>
          </div>
        )}

        {!roomPlansQuery.isLoading && plans.length > 0 && (
          <div className="space-y-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl bg-white border border-gray-200 hover:border-[#013E51]/30 transition shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#013E51]/10 text-[#013E51] font-mono text-[10px] font-bold uppercase">
                        #{plan.id}
                      </span>
                      <h4 className="font-bold text-xs sm:text-sm text-[#013E51]">
                        {plan.name}
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAF7F2] border border-[#E8B34A]/40 text-[10px] font-bold text-[#013E51]">
                        <FiUsers className="w-3 h-3 text-[#E8B34A]" />
                        Max {plan.maxAdultPerson}
                      </span>
                    </div>
                    {plan.description && (
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {plan.description}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditForm(plan)}
                      title="Edit Room Plan"
                      className="p-2 rounded-lg text-gray-600 hover:text-[#013E51] hover:bg-gray-100 transition cursor-pointer"
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(plan)}
                      disabled={deletingId === plan.id}
                      title="Delete Room Plan"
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
  );
}
