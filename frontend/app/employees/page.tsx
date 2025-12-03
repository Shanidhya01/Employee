"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import Card from "@/components/Card";
import { useQuery } from "@tanstack/react-query";
import API from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import {
  UserGroupIcon,
  LockClosedIcon,
  UserIcon,
  IdentificationIcon,
  BriefcaseIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

export default function EmployeesPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => (await API.get("/employees")).data,
    enabled: user?.role === "ADMIN"
  });

  // Filter employees based on search
  const filteredEmployees = data?.filter((emp: any) =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.employeeCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (user?.role !== "ADMIN") {
    return (
      <ProtectedRoute>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <LockClosedIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Access Denied</h1>
              <p className="text-slate-600 text-sm mt-1">Admin privileges required</p>
            </div>
          </div>

          {/* Forbidden Card */}
          <div className="border-red-200 bg-gradient-to-br from-red-50 to-red-100">
            <Card>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-red-900 mb-2">Forbidden</h2>
                <p className="text-red-700 max-w-sm">
                  This page is restricted to administrators only. If you believe this is an error, please contact your system administrator.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        <div className="space-y-4">
          <Card>
          
          {/* Search Bar */}
          <div>
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, code, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                  aria-label="Clear search"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between text-sm">
            <p className="text-slate-600 font-medium">
              {isLoading ? "Loading..." : `${filteredEmployees?.length || 0} employee${filteredEmployees?.length !== 1 ? "s" : ""}`}
            </p>
            {searchQuery && (
              <p className="text-slate-500 text-xs">
                Showing results for "{searchQuery}"
              </p>
            )}
          </div>

          {/* Separator */}
          <div className="border-t border-slate-200"></div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin">
                <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
              </div>
              <span className="ml-3 text-slate-600">Loading employees...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <ExclamationTriangleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-900">Failed to load employees</p>
                <p className="text-xs text-red-700 mt-1">Please try refreshing the page or contact support.</p>
              </div>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && filteredEmployees?.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <UserGroupIcon className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">
                {searchQuery ? "No employees found" : "No employees yet"}
              </p>
              {searchQuery && (
                <p className="text-slate-500 text-sm mt-1">
                  Try adjusting your search criteria
                </p>
              )}
            </div>
          )}

          {/* Employees Grid */}
          {!isLoading && !error && filteredEmployees?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEmployees.map((emp: any) => (
                <div
                  key={emp._id}
                  className="p-4 border border-slate-200 rounded-lg hover:shadow-md hover:border-blue-300 transition group"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-slate-900 truncate group-hover:text-blue-600 transition">
                        {emp.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{emp.employeeCode}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 text-sm">
                      <BriefcaseIcon className="w-4 h-4 text-slate-400" />
                      <span className="text-slate-700 font-medium text-xs px-2 py-1 bg-blue-50 rounded">
                        {emp.department}
                      </span>
                    </div>

                    {emp.email && (
                      <div className="flex items-center gap-2 text-sm text-slate-600 truncate">
                        <IdentificationIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <a 
                          href={`mailto:${emp.email}`}
                          className="text-blue-600 hover:underline text-xs truncate"
                        >
                          {emp.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Desktop Table View */}
          {!isLoading && !error && filteredEmployees?.length > 0 && (
            <div className="hidden lg:block overflow-x-auto mt-6 border-t border-slate-200 pt-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Employee Code</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Department</th>
                    <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredEmployees.map((emp: any) => (
                    <tr key={emp._id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                            {emp.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-slate-900">{emp.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600 font-mono text-xs">{emp.employeeCode}</td>
                      <td className="px-4 py-3">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {emp.department}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircleIcon className="w-4 h-4" />
                          <span className="text-xs font-medium">Active</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  );
}