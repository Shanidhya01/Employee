"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useState } from "react";
import { EyeIcon, EyeSlashIcon, ExclamationCircleIcon, CheckCircleIcon } from "@heroicons/react/24/outline";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, watch } =
    useForm<{ email: string; password: string }>({
      mode: "onBlur",
      defaultValues: { email: "", password: "" }
    });
  
  const router = useRouter();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);
  
  const email = watch("email");
  const password = watch("password");
  const isFormValid = email && password && !errors.email && !errors.password;

  async function onSubmit(values: { email: string; password: string }) {
    setLoginError(null);
    try {
      await login(values.email, values.password);
      
      if (rememberMe) {
        localStorage.setItem("rememberEmail", values.email);
      } else {
        localStorage.removeItem("rememberEmail");
      }
      
      toast.success("Logged in successfully!", { 
        duration: 2,
        icon: <CheckCircleIcon className="w-5 h-5" />
      });
      router.push("/");
    } catch (err: any) {
      const errorMsg = err?.response?.data?.message || "Invalid email or password";
      setLoginError(errorMsg);
      toast.error(errorMsg, {
        duration: 3,
        icon: <ExclamationCircleIcon className="w-5 h-5" />
      });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header Card */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
          <p className="text-slate-600 text-sm">Sign in to manage employee shifts</p>
        </div>

        {/* Login Card */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-slate-100">
          
          {/* Error Alert */}
          {loginError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <ExclamationCircleIcon className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-900">{loginError}</p>
                <p className="text-xs text-red-700 mt-1">Please check your credentials and try again.</p>
              </div>
            </div>
          )}

          <div onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
                type="email"
                placeholder="you@example.com"
                disabled={isSubmitting}
                className={`w-full px-4 py-3 border rounded-lg outline-none transition duration-200 ${
                  errors.email 
                    ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200" 
                    : "border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                } disabled:bg-slate-50 disabled:cursor-not-allowed`}
              />
              {errors.email && (
                <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1">
                  <span className="w-4 h-4">⚠</span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters"
                    }
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 border rounded-lg pr-12 outline-none transition duration-200 ${
                    errors.password 
                      ? "border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200" 
                      : "border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  } disabled:bg-slate-50 disabled:cursor-not-allowed`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isSubmitting}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="w-5 h-5" />
                  ) : (
                    <EyeIcon className="w-5 h-5" />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-600 text-xs mt-1.5 flex items-center gap-1">
                  <span className="w-4 h-4">⚠</span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded cursor-pointer disabled:opacity-50"
              />
              <label htmlFor="rememberMe" className="ml-2 text-sm text-slate-600 cursor-pointer">
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={isSubmitting || !isFormValid}
              className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-lg font-semibold transition duration-200 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
            >
              {isSubmitting && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-600 text-xs mt-6">
          Employee Shift Board • Full Stack Assignment
        </p>
      </div>
    </div>
  );
}