"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { 
  Bars3Icon, 
  XMarkIcon, 
  CalendarDaysIcon,
  UserGroupIcon,
  ArrowLeftOnRectangleIcon,
  ArrowRightOnRectangleIcon,
  ChevronDownIcon,
  HomeIcon
} from "@heroicons/react/24/outline";

export default function NavBar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setIsUserMenuOpen(false);
    router.push("/login");
  };

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 flex-shrink-0 group"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center group-hover:shadow-md transition">
              <CalendarDaysIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent hidden sm:inline">
              Shift Board
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-1 items-center">
            {user && (
              <>
                <Link 
                  href="/shifts" 
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium text-sm"
                >
                  <CalendarDaysIcon className="w-4 h-4" />
                  Shifts
                </Link>

                {user.role === "ADMIN" && (
                  <Link 
                    href="/employees" 
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium text-sm"
                  >
                    <UserGroupIcon className="w-4 h-4" />
                    Employees
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Right Side - Auth & User Menu */}
          <div className="flex items-center gap-2">
            {user ? (
              <>
                {/* Desktop User Menu */}
                <div className="hidden md:block relative z-50">
                  <button
                    type="button"
                    onClick={toggleUserMenu}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-100 transition text-sm"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-700 font-semibold text-xs">
                      {(user.email?.[0] || "U").toUpperCase()}
                    </div>
                    <ChevronDownIcon className={`w-4 h-4 text-slate-600 transition ${isUserMenuOpen ? "rotate-180" : ""}`} />
                  </button>

                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-50"
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                        <p className="text-xs text-slate-600">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">{user.email}</p>
                        {user.role === "ADMIN" && (
                          <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                            Admin
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition flex items-center gap-2 font-medium"
                      >
                        <ArrowLeftOnRectangleIcon className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Login Button - Desktop */
              <Link 
                href="/login" 
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition font-medium text-sm"
              >
                <ArrowRightOnRectangleIcon className="w-4 h-4" />
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={toggleMenu}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <XMarkIcon className="w-6 h-6 text-slate-700" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-slate-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {user ? (
                <>
                  {/* Mobile User Info */}
                  <div className="flex items-center gap-3 px-3 py-3 bg-slate-50 rounded-lg mb-3 border border-slate-200">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 text-slate-700 font-semibold">
                      {(user.email?.[0] || "U").toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 truncate">{user.email}</p>
                      {user.role === "ADMIN" && (
                        <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded">
                          Admin
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Mobile Navigation Links */}
                  <Link 
                    href="/shifts"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium text-sm"
                  >
                    <CalendarDaysIcon className="w-4 h-4" />
                    Shifts
                  </Link>

                  {user.role === "ADMIN" && (
                    <Link 
                      href="/employees"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition font-medium text-sm"
                    >
                      <UserGroupIcon className="w-4 h-4" />
                      Employees
                    </Link>
                  )}

                  {/* Mobile Logout Button */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition font-medium text-sm mt-2 border-t border-slate-200 pt-3"
                  >
                    <ArrowLeftOnRectangleIcon className="w-4 h-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                /* Mobile Login Button */
                <Link 
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium text-sm w-full justify-center"
                >
                  <ArrowRightOnRectangleIcon className="w-4 h-4" />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Click outside to close menus */}
      {(isOpen || isUserMenuOpen) && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </nav>
  );
}
