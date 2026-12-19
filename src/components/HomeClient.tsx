"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  HeartHandshake,
  PlusCircle,
  Radio,
  Search,
  Sparkles,
  Truck,
  Utensils,
} from "lucide-react";
import { OrbitalNetwork3D } from "./OrbitalNetwork3D";
import { FoodCard } from "./FoodCard";
import { ClaimPickupModal } from "./ClaimPickupModal";
import { PostSurplusModal } from "./PostSurplusModal";
import { useLiveListings } from "@/hooks/useLiveListings";
import type { FoodListingDTO } from "@/lib/types";

const STATUS_TABS = [
  { key: "ACTIVE", label: "Active Feed" },
  { key: "AVAILABLE", label: "Available" },
  { key: "CLAIMED", label: "Claimed" },
  { key: "IN_TRANSIT", label: "In Transit" },
  { key: "DELIVERED", label: "Delivered" },
  { key: "ALL", label: "All" },
];

const DIETARY_FILTERS = ["ALL", "Veg", "Vegan", "Jain"];

export function HomeClient() {
  const [statusFilter, setStatusFilter] = useState("ACTIVE");
  const [dietaryFilter, setDietaryFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedForClaim, setSelectedForClaim] =
    useState<FoodListingDTO | null>(null);
  const [postModalOpen, setPostModalOpen] = useState(false);

  const { listings, stats, loading, error, sseConnected, nowMs, refetch } =
    useLiveListings({
      status: statusFilter,
      dietary: dietaryFilter,
      search: searchQuery,
    });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#EADFD4] bg-gradient-to-b from-[#FFFDF9] to-[#FAF4EE]/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Hero Copy + CTAs */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-bold text-[#C2410C]">
                <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                Real-Time Campus Surplus Food Rescue
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2B1810] sm:text-5xl sm:leading-[1.12]">
                Turn Campus Surplus into{" "}
                <span className="text-[#EA580C]">Safe Community Meals</span> in
                Minutes.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#6B4C3B] sm:text-lg">
                AnnapurnaConnect links college hostel messes and canteens with
                verified nearby NGOs and campus riders—tracking freshness windows
                live so wholesome cooked food reaches communities before it spoils.
              </p>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setPostModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#DC4C07] hover:shadow-md"
                >
                  <PlusCircle className="h-4.5 w-4.5" />
                  Post Surplus Food
                </button>

                <a
                  href="#available-pickups"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#D8C7B8] bg-white px-6 py-3.5 text-sm font-bold text-[#2B1810] shadow-2xs transition-all hover:border-[#EA580C] hover:bg-[#FAF4EE]"
                >
                  Browse Available Pickups
                  <ArrowRight className="h-4 w-4 text-[#EA580C]" />
                </a>
              </div>

              {/* Impact Summary Stats */}
              <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#EADFD4] bg-white p-3.5 shadow-2xs">
                  <p className="tabular-nums text-2xl font-extrabold text-[#2B1810]">
                    {stats.totalMealsRescued.toLocaleString()}+
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#6B4C3B]">
                    Meals Rescued
                  </p>
                </div>
                <div className="rounded-2xl border border-[#EADFD4] bg-white p-3.5 shadow-2xs">
                  <p className="tabular-nums text-2xl font-extrabold text-[#EA580C]">
                    {stats.activeListingsCount}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#6B4C3B]">
                    Active Batches
                  </p>
                </div>
                <div className="rounded-2xl border border-[#EADFD4] bg-white p-3.5 shadow-2xs">
                  <p className="tabular-nums text-2xl font-extrabold text-[#2B1810]">
                    {stats.totalKgSaved} kg
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#6B4C3B]">
                    Food Diverted
                  </p>
                </div>
                <div className="rounded-2xl border border-[#EADFD4] bg-white p-3.5 shadow-2xs">
                  <p className="tabular-nums text-2xl font-extrabold text-emerald-700">
                    ~{stats.avgRescueMinutes}m
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#6B4C3B]">
                    Avg Rescue Time
                  </p>
                </div>
              </div>
            </div>

            {/* 3D Orbital Network Visual */}
            <div className="lg:col-span-6">
              <OrbitalNetwork3D />
            </div>
          </div>
        </div>
      </section>

      {/* Live Surplus Food Feed Section */}
      <section
        id="available-pickups"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#EADFD4] pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                  sseConnected
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-amber-200 bg-amber-50 text-amber-800"
                }`}
              >
                <Radio className="h-3 w-3" />
                {sseConnected ? "Live Sync Active" : "Auto-Refreshing"}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#7A5B49]">
                <Clock className="h-3.5 w-3.5" />
                Freshness timers tick live
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#2B1810] sm:text-3xl">
              Available Surplus Food Live Feed
            </h2>
            <p className="mt-1 text-sm text-[#6B4C3B]">
              Real-time cooked meal batches ready for immediate NGO claim &
              insulated dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPostModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#DC4C07]"
            >
              <PlusCircle className="h-4 w-4" />
              Quick Post Surplus
            </button>
            <Link
              href="/post"
              className="rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-4 py-2.5 text-xs font-bold text-[#2B1810] transition-colors hover:border-[#EA580C]"
            >
              Full Post Page
            </Link>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Status Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#EADFD4] bg-[#FAF4EE] p-1.5">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                  statusFilter === tab.key
                    ? "bg-white text-[#EA580C] shadow-xs"
                    : "text-[#6B4C3B] hover:text-[#2B1810]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + Dietary */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-1 rounded-xl border border-[#EADFD4] bg-white p-1">
              {DIETARY_FILTERS.map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setDietaryFilter(diet)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                    dietaryFilter === diet
                      ? "bg-[#2B1810] text-white"
                      : "text-[#6B4C3B] hover:bg-[#FAF4EE]"
                  }`}
                >
                  {diet === "ALL" ? "All Diets" : diet}
                </button>
              ))}
            </div>

            <div className="relative min-w-[230px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A6B58]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dish, mess, or zone..."
                aria-label="Search surplus food listings"
                className="w-full rounded-xl border border-[#EADFD4] bg-white py-2 pl-9 pr-3 text-xs font-medium text-[#2B1810] placeholder:text-[#A38777] focus:border-[#EA580C] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Feed States: Loading / Error / Empty / Grid */}
        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-2xl border border-[#EADFD4] bg-[#FAF4EE]/70 p-5"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-bold text-red-800">{error}</p>
            <button
              type="button"
              onClick={refetch}
              className="mt-3 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white"
            >
              Retry
            </button>
          </div>
        ) : listings.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-[#D8C7B8] bg-[#FAF4EE]/60 p-10 text-center">
            <Utensils className="mx-auto h-9 w-9 text-[#EA580C]/70" />
            <h3 className="mt-3 text-base font-extrabold text-[#2B1810]">
              No matching surplus food batches
            </h3>
            <p className="mt-1 text-xs text-[#6B4C3B]">
              Try switching status or dietary filters, or post a new surplus
              batch from a campus mess.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter("ACTIVE");
                setDietaryFilter("ALL");
                setSearchQuery("");
              }}
              className="mt-4 rounded-xl border border-[#EADFD4] bg-white px-4 py-2 text-xs font-bold text-[#2B1810] hover:border-[#EA580C]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {listings.map((item) => (
              <FoodCard
                key={item.id}
                listing={item}
                nowMs={nowMs}
                onClaimClick={(selected) => setSelectedForClaim(selected)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Role Portals Strip */}
      <section className="border-t border-[#EADFD4] bg-[#FAF4EE]/75 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-[#2B1810]">
              Three Dedicated Role Portals
            </h2>
            <p className="mt-1 text-sm text-[#6B4C3B]">
              Every partner gets a focused workflow with role-based access
              control and live dispatch updates.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[#EADFD4] bg-white p-6 shadow-2xs">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-[#EA580C]">
                  <Utensils className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#2B1810]">
                  Mess / Canteen Portal
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B4C3B]">
                  Log surplus cooked batches in under 30 seconds, set verified
                  shelf-life windows, and coordinate smooth gate handoffs.
                </p>
              </div>
              <Link
                href="/login/mess"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] hover:underline"
              >
                Sign in at /login/mess
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#EADFD4] bg-white p-6 shadow-2xs">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#2B1810]">
                  Verified NGO Portal
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B4C3B]">
                  Atomically claim active batches, monitor incoming rider ETAs,
                  and log exact community meals served.
                </p>
              </div>
              <Link
                href="/login/ngo"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline"
              >
                Sign in at /login/ngo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#EADFD4] bg-white p-6 shadow-2xs">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <Truck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-[#2B1810]">
                  Delivery Partner Portal
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B4C3B]">
                  Accept pickup-to-drop-off runs, view route coordinates, and
                  update live milestones from Assigned to Delivered.
                </p>
              </div>
              <Link
                href="/login/delivery"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-amber-800 hover:underline"
              >
                Sign in at /login/delivery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ClaimPickupModal
        listing={selectedForClaim}
        nowMs={nowMs}
        onClose={() => setSelectedForClaim(null)}
        onSuccess={refetch}
      />

      <PostSurplusModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onSuccess={refetch}
      />
    </div>
  );
}
