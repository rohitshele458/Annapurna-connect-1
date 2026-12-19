"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  LogOut,
  Menu,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Utensils,
  HeartHandshake,
  X,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "./AuthProvider";
import { DEMO_ACCOUNTS } from "@/lib/types";

export function Navbar() {
  const { user, quickDemoLogin, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switchingRole, setSwitchingRole] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLoginMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    setLoginMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  const handleQuickSwitch = async (roleKey: "mess" | "ngo" | "delivery") => {
    setSwitchingRole(roleKey);
    try {
      const { redirectTo } = await quickDemoLogin(roleKey);
      setLoginMenuOpen(false);
      router.push(redirectTo);
    } finally {
      setSwitchingRole(null);
    }
  };

  const dashboardPath = user
    ? DEMO_ACCOUNTS[user.role.toLowerCase() as "mess" | "ngo" | "delivery"]
        .dashboardPath
    : "/";

  const roleBadgeColor =
    user?.role === "MESS"
      ? "bg-orange-100 text-[#C2410C] border-orange-200"
      : user?.role === "NGO"
      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
      : "bg-amber-100 text-amber-900 border-amber-200";

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADFD4] bg-[#FFFDF9]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EA580C] text-white shadow-sm transition-transform group-hover:scale-105">
            <Utensils className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-[#2B1810]">
              Annapurna<span className="text-[#EA580C]">Connect</span>
            </span>
            <span className="hidden text-[11px] font-medium text-[#7A5B49] sm:block">
              Campus-to-Community Food Rescue
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "bg-[#FAF4EE] text-[#EA580C]"
                : "text-[#2B1810] hover:bg-[#FAF4EE]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/post"
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/post"
                ? "bg-[#FAF4EE] text-[#EA580C]"
                : "text-[#2B1810] hover:bg-[#FAF4EE]"
            }`}
          >
            <PlusCircle className="h-4 w-4 text-[#EA580C]" />
            Post Surplus Food
          </Link>
          <Link
            href="/#available-pickups"
            className="rounded-lg px-3.5 py-2 text-sm font-semibold text-[#2B1810] transition-colors hover:bg-[#FAF4EE]"
          >
            Available Pickups
          </Link>

          {/* Login / Role Switcher Dropdown */}
          <div className="relative ml-2" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLoginMenuOpen((v) => !v)}
              aria-expanded={loginMenuOpen}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                user
                  ? "border-[#EADFD4] bg-[#FAF4EE] text-[#2B1810] hover:border-[#EA580C]/50"
                  : "border-[#EA580C] bg-[#EA580C] text-white shadow-sm hover:bg-[#DC4C07]"
              }`}
            >
              {user ? (
                <>
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase ${roleBadgeColor}`}
                  >
                    {user.role}
                  </span>
                  <span className="max-w-[130px] truncate">{user.name}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Login</span>
                </>
              )}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  loginMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {loginMenuOpen && (
              <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-[#EADFD4] bg-white shadow-xl">
                {user && (
                  <div className="border-b border-[#EADFD4] bg-[#FAF4EE] p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#7A5B49]">
                      Signed in as
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#2B1810]">
                      {user.organizationName}
                    </p>
                    <p className="text-xs text-[#6B4C3B]">{user.email}</p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <Link
                        href={dashboardPath}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#EA580C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#DC4C07]"
                      >
                        <LayoutDashboard className="h-3.5 w-3.5" />
                        Open Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={async () => {
                          await logout();
                          setLoginMenuOpen(false);
                          router.push("/");
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#EADFD4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#2B1810] hover:bg-red-50 hover:text-red-700"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}

                <div className="p-2">
                  <p className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7A5B49]">
                    Role Login Portals
                  </p>
                  <Link
                    href="/login/mess"
                    className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FAF4EE]"
                  >
                    <div className="mt-0.5 rounded-lg bg-orange-100 p-2 text-[#EA580C]">
                      <Utensils className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2B1810]">
                        Mess / Canteen Login
                      </p>
                      <p className="text-xs text-[#6B4C3B]">
                        Post surplus meals & manage pickups
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/login/ngo"
                    className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FAF4EE]"
                  >
                    <div className="mt-0.5 rounded-lg bg-emerald-100 p-2 text-emerald-700">
                      <HeartHandshake className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2B1810]">
                        NGO Partner Login
                      </p>
                      <p className="text-xs text-[#6B4C3B]">
                        Claim batches & log meal impact
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/login/delivery"
                    className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FAF4EE]"
                  >
                    <div className="mt-0.5 rounded-lg bg-amber-100 p-2 text-amber-800">
                      <Truck className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#2B1810]">
                        Delivery Partner Login
                      </p>
                      <p className="text-xs text-[#6B4C3B]">
                        Accept runs & update transit milestones
                      </p>
                    </div>
                  </Link>
                </div>

                <div className="border-t border-[#EADFD4] bg-[#FAF4EE]/80 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                      <Sparkles className="h-3 w-3" />
                      Quick Role Switcher (Demo)
                    </span>
                    <span className="text-[10px] font-medium text-[#7A5B49]">
                      pw: annapurna123
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["mess", "ngo", "delivery"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        disabled={switchingRole !== null}
                        onClick={() => handleQuickSwitch(key)}
                        className="rounded-lg border border-[#EADFD4] bg-white px-2 py-1.5 text-center text-xs font-bold uppercase text-[#2B1810] transition-colors hover:border-[#EA580C] hover:bg-orange-50 hover:text-[#EA580C] disabled:opacity-50"
                      >
                        {switchingRole === key ? "..." : key}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-[#EADFD4] bg-[#FAF4EE] p-2 text-[#2B1810] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EADFD4] bg-[#FFFDF9] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#2B1810] hover:bg-[#FAF4EE]"
            >
              Home
            </Link>
            <Link
              href="/post"
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#EA580C] hover:bg-[#FAF4EE]"
            >
              Post Surplus Food
            </Link>
            <Link
              href="/#available-pickups"
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#2B1810] hover:bg-[#FAF4EE]"
            >
              Available Pickups
            </Link>

            <div className="my-2 border-t border-[#EADFD4] pt-3">
              <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-[#7A5B49]">
                Role Logins
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                <Link
                  href="/login/mess"
                  className="rounded-xl border border-[#EADFD4] bg-white px-3 py-2 text-sm font-semibold text-[#2B1810]"
                >
                  Mess / Canteen Login
                </Link>
                <Link
                  href="/login/ngo"
                  className="rounded-xl border border-[#EADFD4] bg-white px-3 py-2 text-sm font-semibold text-[#2B1810]"
                >
                  NGO Partner Login
                </Link>
                <Link
                  href="/login/delivery"
                  className="rounded-xl border border-[#EADFD4] bg-white px-3 py-2 text-sm font-semibold text-[#2B1810]"
                >
                  Delivery Partner Login
                </Link>
              </div>
            </div>

            {user ? (
              <div className="flex items-center gap-2 pt-1">
                <Link
                  href={dashboardPath}
                  className="flex-1 rounded-xl bg-[#EA580C] px-3 py-2.5 text-center text-sm font-semibold text-white"
                >
                  My {user.role} Dashboard
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-3 py-2.5 text-sm font-semibold text-[#2B1810]"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-[#FAF4EE] p-3">
                <p className="mb-2 text-xs font-bold text-[#EA580C]">
                  Quick Demo Sign-In
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(["mess", "ngo", "delivery"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleQuickSwitch(key)}
                      className="rounded-lg bg-white py-1.5 text-xs font-bold uppercase text-[#2B1810] shadow-xs"
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
