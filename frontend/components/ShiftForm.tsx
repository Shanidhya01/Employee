"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import API from "@/lib/api";
import { z } from "zod";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  CalendarIcon,
  ClockIcon,
  UserIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

const schema = z
  .object({
    employeeId: z.string().min(1, "Employee is required"),
    date: z.string().min(1, "Date is required"),
    startTime: z.string().min(1, "Start time is required"),
    endTime: z.string().min(1, "End time is required"),
  })
  .refine(
    (data) => {
      if (!data.startTime || !data.endTime) return true;
      const [startHour, startMin] = data.startTime.split(":").map(Number);
      const [endHour, endMin] = data.endTime.split(":").map(Number);
      return endHour * 60 + endMin - (startHour * 60 + startMin) >= 240;
    },
    {
      message: "Shift must be at least 4 hours",
      path: ["endTime"],
    }
  )
  .refine(
    (data) => {
      if (!data.startTime || !data.endTime) return true;
      const [startHour, startMin] = data.startTime.split(":").map(Number);
      const [endHour, endMin] = data.endTime.split(":").map(Number);
      return endHour * 60 + endMin > startHour * 60 + startMin;
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    }
  );

type ShiftFormData = z.infer<typeof schema>;

export default function ShiftForm() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ShiftFormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const { data: employees, isLoading: employeesLoading } = useQuery({
    queryKey: ["employees"],
    queryFn: async () => (await API.get("/employees")).data,
  });

  const startTime = watch("startTime");
  const endTime = watch("endTime");

  const calculateDuration = () => {
    if (!startTime || !endTime) return null;
    const [sh, sm] = startTime.split(":").map(Number);
    const [eh, em] = endTime.split(":").map(Number);
    const diff = eh * 60 + em - (sh * 60 + sm);
    if (diff < 0) return null;
    return `${Math.floor(diff / 60)}h ${diff % 60}m`;
  };

  async function onSubmit(values: ShiftFormData) {
    try {
      await API.post("/shifts", values);
      toast.success("Shift created successfully!", {
        icon: <CheckCircleIcon className="w-5 h-5" />,
      });
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create shift", {
        icon: <ExclamationCircleIcon className="w-5 h-5" />,
      });
    }
  }

  const duration = calculateDuration();

  return (
    <div className="max-w-2xl mx-auto">
      {isSuccess && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3 animate-fadeIn">
          <CheckCircleIcon className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-green-900">
              Shift created successfully!
            </p>
            <p className="text-xs text-green-700 mt-1">
              The shift has been assigned to the employee.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Assign Shift</h2>
          <p className="text-slate-600 text-sm mt-1">
            Create a new shift assignment for an employee
          </p>
        </div>

        {/* ✅ FIXED: changed div → form  */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Employee */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-2">
                <UserIcon className="w-4 h-4 text-blue-600" />
                Employee
              </div>
            </label>

            <select
              {...register("employeeId")}
              disabled={employeesLoading || isSubmitting}
              className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                errors.employeeId
                  ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                  : "border-slate-200 focus:ring-2 focus:ring-blue-500"
              } disabled:bg-slate-50`}
            >
              <option value="">
                {employeesLoading
                  ? "Loading employees..."
                  : "Select an employee"}
              </option>

              {employees?.map((e: any) => (
                <option key={e._id} value={e._id}>
                  {e.name} ({e.employeeCode}) - {e.department}
                </option>
              ))}
            </select>

            {errors.employeeId && (
              <p className="text-red-600 text-xs mt-1.5">
                {errors.employeeId.message}
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-blue-600" />
                Date
              </div>
            </label>

            <input
              type="date"
              {...register("date")}
              disabled={isSubmitting}
              className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                errors.date
                  ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                  : "border-slate-200 focus:ring-2 focus:ring-blue-500"
              }`}
            />

            {errors.date && (
              <p className="text-red-600 text-xs mt-1.5">
                {errors.date.message}
              </p>
            )}
          </div>

          {/* Time Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-4 h-4 text-blue-600" />
                  Start Time
                </div>
              </label>

              <input
                type="time"
                {...register("startTime")}
                disabled={isSubmitting}
                className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                  errors.startTime
                    ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                    : "border-slate-200 focus:ring-2 focus:ring-blue-500"
                }`}
              />

              {errors.startTime && (
                <p className="text-red-600 text-xs mt-1.5">
                  {errors.startTime.message}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-700">
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-4 h-4 text-blue-600" />
                  End Time
                </div>
              </label>

              <input
                type="time"
                {...register("endTime")}
                disabled={isSubmitting}
                className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                  errors.endTime
                    ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200"
                    : "border-slate-200 focus:ring-2 focus:ring-blue-500"
                }`}
              />

              {errors.endTime && (
                <p className="text-red-600 text-xs mt-1.5">
                  {errors.endTime.message}
                </p>
              )}
            </div>
          </div>

          {duration && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2">
              <InformationCircleIcon className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">
                  Shift Duration
                </p>
                <p className="text-xs text-blue-700">{duration}</p>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !isValid || employeesLoading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r 
                       from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
                       text-white py-3 rounded-lg font-semibold transition 
                       disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed 
                       shadow-md hover:shadow-lg"
          >
            {isSubmitting && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {isSubmitting ? "Creating shift..." : "Create Shift"}
          </button>
        </form>
      </div>
    </div>
  );
}
