"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  PlusCircle,
  Radio,
  ShieldAlert,
  Sparkles,
  Truck,
  Utensils,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { formatCountdown, useLiveListings } from "@/hooks/useLiveListings";
import { PostSurplusModal } from "@/components/PostSurplusModal";

export default function MessDashboardPage() {
  const { user, loading: authLoading, quickDemoLogin } = useAuth();
  const [postOpen, setPostOpen] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const isMess = user?.role === "MESS";
  const { listings, loading, sseConnected, nowMs, refetch } = useLiveListings({
    status: "ALL",
    mine: Boolean(isMess),
  });

  if (authLoading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#EA580C]" />
      </div>
    );
  }

  if (!isMess) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#EADFD4] bg-white p-8 shadow-xs">
          <Utensils className="mx-auto h-10 w-10 text-[#EA580C]" />
          <h1 className="mt-4 text-2xl font-extrabold text-[#2B1810]">
            Mess / Canteen Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#6B4C3B]">
            Please sign in with a Mess or Canteen Manager account to post surplus
            meals and manage handoffs.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={demoLoading}
              onClick={async () => {
                setDemoLoading(true);
                await quickDemoLogin("mess");
                setDemoLoading(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#DC4C07]"
            >
              <Sparkles className="h-4 w-4" />
              {demoLoading ? "Signing in..." : "1-Click Demo Mess Sign-In"}
            </button>
            <Link
              href="/login/mess"
              className="rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-5 py-2.5 text-sm font-bold text-[#2B1810]"
            >
              Go to Mess Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const availableCount = listings.filter((l) => l.status === "AVAILABLE").length;
  const activeHandoffs = listings.filter((l) =>
    ["CLAIMED", "IN_TRANSIT"].includes(l.status)
  ).length;
  const deliveredServings = listings
    .filter((l) => l.status === "DELIVERED")
    .reduce((sum, l) => sum + l.servings, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EADFD4] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#C2410C]">
              MESS MANAGER PORTAL
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                sseConnected
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-800"
              }`}
            >
              <Radio className="h-3 w-3" />
              {sseConnected ? "Live Sync" : "Polling"}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-[#2B1810] sm:text-3xl">
            {user.organizationName}
          </h1>
          <p className="mt-0.5 text-sm text-[#6B4C3B]">
            Managed by {user.name} · {user.location} ({user.zone})
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setPostOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#EA580C] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#DC4C07]"
          >
            <PlusCircle className="h-4.5 w-4.5" />
            Post Surplus Batch
          </button>
          <Link
            href="/post"
            className="rounded-2xl border border-[#EADFD4] bg-[#FAF4EE] px-4 py-3 text-sm font-bold text-[#2B1810] hover:border-[#EA580C]"
          >
            Full Post Form
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#EADFD4] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7A5B49]">
            Live Available Batches
          </p>
          <p className="tabular-nums mt-2 text-3xl font-extrabold text-[#EA580C]">
            {availableCount}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EADFD4] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7A5B49]">
            Pending / In-Transit Handoffs
          </p>
          <p className="tabular-nums mt-2 text-3xl font-extrabold text-[#2B1810]">
            {activeHandoffs}
          </p>
        </div>
        <div className="rounded-2xl border border-[#EADFD4] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7A5B49]">
            Servings Delivered Safely
          </p>
          <p className="tabular-nums mt-2 text-3xl font-extrabold text-emerald-700">
            {deliveredServings}
          </p>
        </div>
      </div>

      {/* Listings Table / Cards */}
      <section className="mt-8">
        <h2 className="text-lg font-extrabold text-[#2B1810]">
          Your Posted Surplus Batches & Handoffs
        </h2>

        {loading ? (
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-28 animate-pulse rounded-2xl border border-[#EADFD4] bg-[#FAF4EE]/60"
              />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#D8C7B8] bg-[#FAF4EE]/60 p-8 text-center">
            <p className="text-sm font-bold text-[#2B1810]">
              No surplus meals posted yet from {user.organizationName}.
            </p>
            <button
              type="button"
              onClick={() => setPostOpen(true)}
              className="mt-3 rounded-xl bg-[#EA580C] px-4 py-2 text-xs font-bold text-white"
            >
              Post Your First Batch
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {listings.map((item) => {
              const countdown = formatCountdown(item.expiresAt, nowMs);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EADFD4] bg-white p-5 shadow-2xs md:flex-row md:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#EADFD4] bg-[#FAF4EE] px-2.5 py-0.5 text-xs font-bold text-[#2B1810]">
                        {item.dietaryTag}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          item.status === "AVAILABLE"
                            ? "bg-orange-100 text-[#C2410C]"
                            : item.status === "DELIVERED"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "EXPIRED"
                            ? "bg-stone-100 text-stone-600"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                      <span className="tabular-nums text-xs font-bold text-[#6B4C3B]">
                        Feeds ~{item.servings} ({item.estimatedKg} kg)
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#2B1810]">
                      {item.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs text-[#6B4C3B]">
                      <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                      {item.pickupLocation}
                    </p>
                    {item.allergenNotes && (
                      <p className="flex items-center gap-1.5 text-xs text-amber-800">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {item.allergenNotes}
                      </p>
                    )}
                  </div>

                  {/* Right handoff status */}
                  <div className="flex flex-col items-start gap-2 rounded-xl border border-[#EADFD4] bg-[#FAF4EE]/70 p-3.5 md:min-w-[290px]">
                    {item.status === "AVAILABLE" ? (
                      <>
                        <div className="flex w-full items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#6B4C3B]">
                            <Clock className="h-3.5 w-3.5 text-[#EA580C]" />
                            Time Remaining
                          </span>
                          <span
                            className={`tabular-nums font-extrabold ${
                              countdown.urgent
                                ? "text-red-700"
                                : "text-[#2B1810]"
                            }`}
                          >
                            {countdown.expired ? "Expired" : countdown.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B4C3B]">
                          Waiting for a nearby NGO to claim this batch.
                        </p>
                      </>
                    ) : item.status === "EXPIRED" ? (
                      <p className="text-xs font-semibold text-stone-600">
                        Freshness window elapsed before claim.
                      </p>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                          <CheckCircle2 className="h-4 w-4" />
                          Claimed by{" "}
                          {item.claimedByNgo?.organizationName || "Partner NGO"}
                        </div>
                        {item.delivery && (
                          <div className="flex items-center gap-1.5 text-xs text-[#2B1810]">
                            <Truck className="h-3.5 w-3.5 text-[#EA580C]" />
                            <span>
                              {item.delivery.rider
                                ? `Rider: ${item.delivery.rider.name} (${item.delivery.rider.phone})`
                                : item.delivery.pickupMode === "NGO_SELF_PICKUP"
                                ? "NGO Self-Pickup"
                                : "Awaiting Rider Acceptance"}
                            </span>
                          </div>
                        )}
                        <p className="text-[11px] font-semibold text-[#6B4C3B]">
                          Handoff status:{" "}
                          <span className="text-[#2B1810]">
                            {item.delivery?.status === "PICKED_UP"
                              ? "Picked Up at Mess"
                              : item.delivery?.status === "DELIVERED"
                              ? "Delivered to NGO"
                              : "Ready at Mess Gate"}
                          </span>
                        </p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <PostSurplusModal
        open={postOpen}
        onClose={() => setPostOpen(false)}
        onSuccess={refetch}
      />
    </div>
  );
}
