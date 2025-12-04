"use client";
import { useQuery } from "@tanstack/react-query";
import API from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useState } from "react";
import {
  TrashIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export default function ShiftTable({ dateFilter }: { dateFilter?: string }) {
  const { user } = useAuth();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedShift, setSelectedShift] = useState<any>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["shifts", dateFilter],
    queryFn: async () => {
      const res = await API.get("/shifts", {
        params: dateFilter ? { date: dateFilter } : {},
      });
      return res.data;
    },
  });

  const openDeleteModal = (shift: any) => {
    setSelectedShift(shift);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedShift(null);
  };

  async function handleDelete() {
    if (!selectedShift) return;

    setDeletingId(selectedShift._id);
    try {
      await API.delete(`/shifts/${selectedShift._id}`);
      toast.success("Shift deleted successfully", {
        icon: <CheckCircleIcon className="w-5 h-5" />,
      });
      refetch();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to delete shift");
    } finally {
      setDeletingId(null);
      closeDeleteModal();
    }
  }

  const calculateDuration = (startTime: string, endTime: string) => {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const diffMs = end.getTime() - start.getTime();
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${mins}m`;
  };

  const formatTime = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    } catch {
      return "N/A";
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin">
          <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
        </div>
        <span className="ml-3 text-slate-600">Loading shifts...</span>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="py-12 text-center bg-slate-50 rounded-lg border border-slate-200">
        <CalendarIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
        <p className="text-slate-600 font-medium">No shifts found</p>
        <p className="text-slate-500 text-sm mt-1">
          {dateFilter
            ? "No shifts for the selected date"
            : "Start by creating a new shift"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Desktop View */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Employee
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Date
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Start Time
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                End Time
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                Duration
              </th>
              {user?.role === "ADMIN" && (
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.map((shift: any) => (
              <tr
                key={shift._id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-xs font-semibold text-blue-600">
                      {shift.employeeId?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {shift.employeeId?.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {shift.employeeId?.employeeCode}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CalendarIcon className="w-4 h-4 text-slate-400" />
                    {formatDate(shift.date)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-700">
                    <ClockIcon className="w-4 h-4 text-slate-400" />
                    {formatTime(shift.startTime)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-700">
                    <ClockIcon className="w-4 h-4 text-slate-400" />
                    {formatTime(shift.endTime)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {calculateDuration(shift.startTime, shift.endTime)}
                  </span>
                </td>
                {user?.role === "ADMIN" && (
                  <td className="px-6 py-4">
                    <button
                      onClick={() => openDeleteModal(shift)}
                      disabled={deletingId === shift._id}
                      className="flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                    >
                      <TrashIcon className="w-4 h-4" />
                      {deletingId === shift._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-3">
        {data.map((shift: any) => (
          <div
            key={shift._id}
            className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 hover:shadow-md transition"
          >
            {/* Employee */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">
                  {shift.employeeId?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {shift.employeeId?.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {shift.employeeId?.employeeCode}
                  </p>
                </div>
              </div>
              {user?.role === "ADMIN" && (
                <button
                  onClick={() => openDeleteModal(shift)}
                  disabled={deletingId === shift._id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-600 mb-1 flex items-center gap-1">
                  <CalendarIcon className="w-3 h-3" />
                  Date
                </p>
                <p className="text-sm font-medium text-slate-900">
                  {formatDate(shift.date)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1 flex items-center gap-1">
                  <ClockIcon className="w-3 h-3" />
                  Duration
                </p>
                <p className="text-sm font-medium text-blue-600">
                  {calculateDuration(shift.startTime, shift.endTime)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1">Start Time</p>
                <p className="text-sm font-medium text-slate-900">
                  {formatTime(shift.startTime)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-600 mb-1">End Time</p>
                <p className="text-sm font-medium text-slate-900">
                  {formatTime(shift.endTime)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedShift && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mb-4">
              <ExclamationTriangleIcon className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Delete Shift?
            </h3>
            <p className="text-slate-600 text-sm mb-6">
              Are you sure you want to delete this shift for{" "}
              <span className="font-semibold">
                {selectedShift.employeeId?.name}
              </span>{" "}
              on{" "}
              <span className="font-semibold">
                {formatDate(selectedShift.date)}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={closeDeleteModal}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deletingId === selectedShift._id}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deletingId === selectedShift._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
