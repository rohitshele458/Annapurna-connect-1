"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Loader2,
  Radio,
  Sparkles,
  Truck,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLiveListings } from "@/hooks/useLiveListings";
import { FoodCard } from "@/components/FoodCard";
import { ClaimPickupModal } from "@/components/ClaimPickupModal";
import type { FoodListingDTO } from "@/lib/types";

export default function NgoDashboardPage() {
  const { user, loading: authLoading, quickDemoLogin } = useAuth();
  const [demoLoading, setDemoLoading] = useState(false);
  const [selectedForClaim, setSelectedForClaim] =
    useState<FoodListingDTO | null>(null);

  const [impactTargetId, setImpactTargetId] = useState<string | null>(null);
  const [mealsServedInput, setMealsServedInput] = useState("");
  const [impactNotesInput, setImpactNotesInput] = useState("");
  const [savingImpact, setSavingImpact] = useState(false);
  const [impactFeedback, setImpactFeedback] = useState<string | null>(null);

  const isNgo = user?.role === "NGO";

  const availableFeed = useLiveListings({ status: "AVAILABLE" });
  const myClaimsFeed = useLiveListings({
    status: "ALL",
    mine: Boolean(isNgo),
  });

  if (authLoading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#EA580C]" />
      </div>
    );
  }

  if (!isNgo) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#EADFD4] bg-white p-8 shadow-xs">
          <HeartHandshake className="mx-auto h-10 w-10 text-emerald-700" />
          <h1 className="mt-4 text-2xl font-extrabold text-[#2B1810]">
            NGO Partner Dashboard
          </h1>
          <p className="mt-2 text-sm text-[#6B4C3B]">
            Sign in with a verified NGO account to claim live surplus food,
            track incoming riders, and log community meals served.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={demoLoading}
              onClick={async () => {
                setDemoLoading(true);
                await quickDemoLogin("ngo");
                setDemoLoading(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#DC4C07]"
            >
              <Sparkles className="h-4 w-4" />
              {demoLoading ? "Signing in..." : "1-Click Demo NGO Sign-In"}
            </button>
            <Link
              href="/login/ngo"
              className="rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-5 py-2.5 text-sm font-bold text-[#2B1810]"
            >
              Go to NGO Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalClaimedMeals = myClaimsFeed.listings.reduce(
    (sum, item) => sum + (item.impactMealsLogged ?? item.servings),
    0
  );
  const incomingCount = myClaimsFeed.listings.filter((item) =>
    ["CLAIMED", "IN_TRANSIT"].includes(item.status)
  ).length;

  const handleSaveImpact = async (e: React.FormEvent, listingId: string) => {
    e.preventDefault();
    setSavingImpact(true);
    setImpactFeedback(null);
    try {
      const res = await fetch(`/api/food-listings/${listingId}/impact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          impactMealsLogged: Number(mealsServedInput),
          impactNotes: impactNotesInput,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save impact.");
      setImpactFeedback("Distribution impact logged successfully!");
      setImpactTargetId(null);
      setMealsServedInput("");
      setImpactNotesInput("");
      myClaimsFeed.refetch();
    } catch (err) {
      setImpactFeedback(
        err instanceof Error ? err.message : "Could not log impact."
      );
    } finally {
      setSavingImpact(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EADFD4] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              VERIFIED NGO PORTAL
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF4EE] px-2.5 py-1 text-[11px] font-bold text-[#6B4C3B]">
              <Radio className="h-3 w-3 text-emerald-600" />
              {availableFeed.sseConnected ? "Live Dispatch Feed" : "Syncing"}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-[#2B1810] sm:text-3xl">
            {user.organizationName}
          </h1>
          <p className="mt-0.5 text-sm text-[#6B4C3B]">
            Coordinator: {user.name} · Drop-off Kitchen: {user.location}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#EADFD4] bg-white px-4 py-3">
            <p className="text-[11px] font-bold uppercase text-[#7A5B49]">
              Incoming Deliveries
            </p>
            <p className="tabular-nums text-2xl font-extrabold text-[#EA580C]">
              {incomingCount}
            </p>
          </div>
          <div className="rounded-2xl border border-[#EADFD4] bg-white px-4 py-3">
            <p className="text-[11px] font-bold uppercase text-[#7A5B49]">
              Meals Rescued
            </p>
            <p className="tabular-nums text-2xl font-extrabold text-emerald-700">
              {totalClaimedMeals}
            </p>
          </div>
        </div>
      </div>

      {/* Section 1: Claimed & Incoming Deliveries + Impact Logging */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#2B1810]">
            Your Claimed Batches & Incoming Deliveries
          </h2>
          {impactFeedback && (
            <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              {impactFeedback}
            </span>
          )}
        </div>

        {myClaimsFeed.loading ? (
          <div className="mt-4 h-28 animate-pulse rounded-2xl bg-[#FAF4EE]" />
        ) : myClaimsFeed.listings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#D8C7B8] bg-[#FAF4EE]/60 p-6 text-center text-sm text-[#6B4C3B]">
            You have not claimed any batches yet. Select an available surplus
            batch below to dispatch a pickup.
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {myClaimsFeed.listings.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EADFD4] bg-white p-5 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                      {item.status.replace("_", " ")}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-[#6B4C3B]">
                      ~{item.servings} servings · {item.estimatedKg} kg
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-extrabold text-[#2B1810]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6B4C3B]">
                    From <strong>{item.messName}</strong> ({item.pickupLocation})
                  </p>

                  {item.delivery && (
                    <div className="mt-3 rounded-xl border border-[#EADFD4] bg-[#FAF4EE]/70 p-3 text-xs">
                      <div className="flex items-center justify-between font-bold text-[#2B1810]">
                        <span className="inline-flex items-center gap-1.5">
                          <Truck className="h-3.5 w-3.5 text-[#EA580C]" />
                          {item.delivery.status === "DELIVERED"
                            ? "Delivered to NGO Kitchen"
                            : item.delivery.status === "PICKED_UP"
                            ? "Picked Up at Mess — En Route"
                            : "Assigned — Awaiting Mess Pickup"}
                        </span>
                        <span className="tabular-nums text-[#EA580C]">
                          {item.delivery.routeDistanceKm} km
                        </span>
                      </div>
                      <p className="mt-1 text-[#6B4C3B]">
                        {item.delivery.rider
                          ? `Rider: ${item.delivery.rider.name} · ${item.delivery.rider.vehicleInfo || item.delivery.rider.phone}`
                          : item.delivery.pickupMode === "NGO_SELF_PICKUP"
                          ? "Mode: NGO Self-Pickup"
                          : "Rider assignment pending"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Log Meal Distribution Impact */}
                <div className="mt-4 border-t border-[#EADFD4] pt-3">
                  {item.impactMealsLogged ? (
                    <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <div>
                        <p className="tabular-nums font-bold">
                          Impact Logged: {item.impactMealsLogged} meals served
                        </p>
                        {item.impactNotes && (
                          <p className="mt-0.5 text-emerald-800">
                            {item.impactNotes}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : impactTargetId === item.id ? (
                    <form
                      onSubmit={(e) => handleSaveImpact(e, item.id)}
                      className="space-y-2.5 rounded-xl bg-[#FAF4EE] p-3"
                    >
                      <div className="flex gap-2">
                        <input
                          type="number"
                          min={1}
                          required
                          value={mealsServedInput}
                          onChange={(e) => setMealsServedInput(e.target.value)}
                          placeholder={`Meals served (est. ${item.servings})`}
                          className="tabular-nums w-44 rounded-lg border border-[#EADFD4] bg-white px-2.5 py-1.5 text-xs text-[#2B1810]"
                        />
                        <input
                          type="text"
                          value={impactNotesInput}
                          onChange={(e) => setImpactNotesInput(e.target.value)}
                          placeholder="Community site / notes"
                          className="flex-1 rounded-lg border border-[#EADFD4] bg-white px-2.5 py-1.5 text-xs text-[#2B1810]"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setImpactTargetId(null)}
                          className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#6B4C3B]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingImpact}
                          className="rounded-lg bg-emerald-700 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-800"
                        >
                          {savingImpact ? "Saving..." : "Save Impact"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setImpactTargetId(item.id);
                        setMealsServedInput(String(item.servings));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-3.5 py-2 text-xs font-bold text-[#2B1810] hover:border-emerald-600 hover:text-emerald-800"
                    >
                      <ClipboardCheck className="h-3.5 w-3.5 text-emerald-700" />
                      Log Meal Distribution Impact
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Available Surplus to Claim */}
      <section className="mt-12 border-t border-[#EADFD4] pt-8">
        <h2 className="text-lg font-extrabold text-[#2B1810]">
          Available Surplus Ready to Claim ({availableFeed.listings.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {availableFeed.listings.map((item) => (
            <FoodCard
              key={item.id}
              listing={item}
              nowMs={availableFeed.nowMs}
              onClaimClick={(selected) => setSelectedForClaim(selected)}
            />
          ))}
        </div>
      </section>

      <ClaimPickupModal
        listing={selectedForClaim}
        nowMs={availableFeed.nowMs}
        onClose={() => setSelectedForClaim(null)}
        onSuccess={() => {
          availableFeed.refetch();
          myClaimsFeed.refetch();
        }}
      />
    </div>
  );
}
