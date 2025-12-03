"use client";
import ProtectedRoute from "@/components/ProtectedRoute";
import Card from "@/components/Card";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import API from "@/lib/api";
import {
  CalendarIcon,
  UserGroupIcon,
  ClockIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  BriefcaseIcon,
  UserIcon
} from "@heroicons/react/24/outline";

export default function Home() {
  const { user } = useAuth();

  // Fetch shifts for dashboard stats
  const { data: shiftsData } = useQuery({
    queryKey: ["dashboard-shifts"],
    queryFn: async () => (await API.get("/shifts")).data,
    staleTime: 5 * 60 * 1000 // 5 minutes
  });

  // Fetch employees for admin dashboard
  const { data: employeesData } = useQuery({
    queryKey: ["dashboard-employees"],
    queryFn: async () => (await API.get("/employees")).data,
    enabled: user?.role === "ADMIN",
    staleTime: 5 * 60 * 1000 // 5 minutes
  });

  const getTodayShifts = () => {
    if (!shiftsData) return 0;
    const today = new Date().toISOString().split("T")[0];
    return shiftsData.filter(
      (shift: any) => shift.date.split("T")[0] === today
    ).length;
  };

  const getUserShifts = () => {
    if (!shiftsData || !user) return 0;
    return shiftsData.filter(
      (shift: any) => shift.employeeId?._id === user.id
    ).length;
  };

  const getUpcomingShifts = () => {
    if (!shiftsData) return 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return shiftsData.filter((shift: any) => {
      const shiftDate = new Date(shift.date);
      shiftDate.setHours(0, 0, 0, 0);
      return shiftDate >= today;
    }).length;
  };

  const isAdmin = user?.role === "ADMIN";

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Today's Shifts - All Users */}
          <div className="bg-gradient-to-br from-blue-50 to-white border-blue-200">
            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Today's Shifts</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{getTodayShifts()}</p>
                  <p className="text-xs text-slate-500 mt-2">Active assignments</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CalendarIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </Card>
          </div>
          {/* User's Shifts */}
          <div className="bg-gradient-to-br from-green-50 to-white border-green-200">
            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">
                    {isAdmin ? "Total Shifts" : "Your Shifts"}
                  </p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">
                    {isAdmin ? shiftsData?.length || 0 : getUserShifts()}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">In system</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircleIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>
          </div>
          {/* Upcoming Shifts */}
          <div className="bg-gradient-to-br from-amber-50 to-white border-amber-200">
            <Card>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Upcoming</p>
                  <p className="text-3xl font-bold text-slate-900 mt-2">{getUpcomingShifts()}</p>
                  <p className="text-xs text-slate-500 mt-2">Scheduled shifts</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ClockIcon className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </Card>
          </div>
          {/* Employees - Admin Only */}
          {isAdmin && (
            <div className="bg-gradient-to-br from-purple-50 to-white border-purple-200">
              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Employees</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{employeesData?.length || 0}</p>
                    <p className="text-xs text-slate-500 mt-2">In organization</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <UserGroupIcon className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="space-y-6">
            
            {/* Quick Links Card */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <SparklesIcon className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
              </div>
              <div className="border-t border-slate-200 pt-4"></div>
              
              <div className="grid grid-cols-1 gap-3">
                
                {/* View Shifts Button */}
                <Link 
                  href="/shifts"
                  className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg hover:shadow-md hover:border-blue-300 transition group"
                >
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
                    <CalendarIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 text-sm">View Shifts</p>
                    <p className="text-xs text-slate-600">Manage all shifts</p>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition" />
                </Link>

                {/* Employees Button - Admin Only */}
                {isAdmin && (
                  <Link 
                    href="/employees"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-lg hover:shadow-md hover:border-purple-300 transition group"
                  >
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
                      <UserGroupIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">Employees</p>
                      <p className="text-xs text-slate-600">Manage team</p>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition" />
                  </Link>
                )}

                {/* Admin Panel Button - Admin Only */}
                {isAdmin && (
                  <Link 
                    href="/shifts?admin=true"
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg hover:shadow-md hover:border-green-300 transition group"
                  >
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center group-hover:shadow-lg transition">
                      <BriefcaseIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">Create Shift</p>
                      <p className="text-xs text-slate-600">Assign new shift</p>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-green-600 transition" />
                  </Link>
                )}
              </div>
            </Card>
          </div>
        </div>
    </ProtectedRoute>
  );
}