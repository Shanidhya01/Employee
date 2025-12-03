"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import ShiftTable from "@/components/ShiftTable";
import ShiftForm from "@/components/ShiftForm";
import Card from "@/components/Card";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { 
  CalendarIcon, 
  XMarkIcon,
  FunnelIcon,
  SparklesIcon,
  CheckCircleIcon,
  LockClosedIcon
} from "@heroicons/react/24/outline";

export default function ShiftsPage() {
  const { user } = useAuth();
  const [dateFilter, setDateFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const handleClearFilter = () => {
    setDateFilter("");
  };

  const getToday = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  };

  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  const formatFilterDate = (dateString: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        {/* Stats Cards (Optional) */}
        {user?.role === "ADMIN" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Shifts Today</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">--</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Active Employees</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">--</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <SparklesIcon className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Pending Assignments</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">--</p>
                </div>
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <FunnelIcon className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Shifts Table */}
          <div className="md:col-span-2">
            <div className="space-y-4">
              <Card>
                {/* Header with Filter */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-900">Shifts</h2>
                    {dateFilter && (
                      <p className="text-sm text-slate-600 mt-1">
                        Filtered for {formatFilterDate(dateFilter)}
                      </p>
                    )}
                  </div>

                  {/* Filter Controls */}
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2 px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition text-sm font-medium text-slate-700"
                        aria-expanded={showFilters}
                      >
                        <FunnelIcon className="w-4 h-4" />
                        <span className="hidden sm:inline">Filter</span>
                        {dateFilter && (
                          <span className="inline-block w-2 h-2 bg-blue-600 rounded-full ml-1"></span>
                        )}
                      </button>

                      {/* Filter Dropdown */}
                      {showFilters && (
                        <div className="absolute right-0 mt-2 w-56 bg-white border border-slate-200 rounded-lg shadow-lg z-20 p-4 space-y-3">
                          <div>
                            <label htmlFor="dateFilter" className="block text-sm font-semibold text-slate-700 mb-2">
                              Filter by Date
                            </label>
                            <input
                              id="dateFilter"
                              type="date"
                              value={dateFilter}
                              onChange={(e) => {
                                setDateFilter(e.target.value);
                                setShowFilters(false);
                              }}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                          </div>

                          {/* Quick Filter Buttons */}
                          <div className="space-y-2">
                            <button
                              onClick={() => {
                                setDateFilter(getToday());
                                setShowFilters(false);
                              }}
                              className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-blue-50 text-blue-600 font-medium transition"
                            >
                              Today
                            </button>
                            <button
                              onClick={() => {
                                setDateFilter(getTomorrow());
                                setShowFilters(false);
                              }}
                              className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-blue-50 text-blue-600 font-medium transition"
                            >
                              Tomorrow
                            </button>
                            {dateFilter && (
                              <button
                                onClick={handleClearFilter}
                                className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-red-600 font-medium transition flex items-center gap-2"
                              >
                                <XMarkIcon className="w-4 h-4" />
                                Clear Filter
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Separator */}
                <div className="border-t border-slate-200"></div>

                {/* Shift Table */}
                <ShiftTable dateFilter={dateFilter || undefined} />
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {user?.role === "ADMIN" ? (
              <div className="space-y-4">
                <Card>
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-blue-600" />
                    <h2 className="text-lg font-bold text-slate-900">Create Shift</h2>
                  </div>
                  <div className="border-t border-slate-200"></div>
                  <ShiftForm />
                </Card>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
                <Card>
                  <div className="flex flex-col items-center text-center py-8">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mb-3">
                      <LockClosedIcon className="w-6 h-6 text-slate-600" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900 mb-1">Admin Only</h3>
                    <p className="text-xs text-slate-600">
                      Only administrators can create and assign shifts
                    </p>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close filter */}
      {showFilters && (
        <div 
          className="fixed inset-0 z-10"
          onClick={() => setShowFilters(false)}
        />
      )}
    </ProtectedRoute>
  );
}