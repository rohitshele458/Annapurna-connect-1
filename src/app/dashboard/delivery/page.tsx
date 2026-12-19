"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Navigation,
  PackageCheck,
  Radio,
  Sparkles,
  Truck,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import type { DeliveryStatus, FoodListingDTO } from "@/lib/types";

interface DeliveryWithListing {
  id: string;
  foodListingId: string;
  riderId: string | null;
  pickupMode: string;
  status: DeliveryStatus;
  dropoffLocation: string;
  dropoffOrgName: string;
  routeDistanceKm: number;
  etaMinutes: number;
  assignedAt: string;
  pickedUpAt: string | null;
  deliveredAt: string | null;
  notes: string | null;
  rider?: {
    id: string;
    name: string;
    phone: string;
    organizationName: string;
    vehicleInfo: string | null;
  } | null;
  foodListing: FoodListingDTO;
}

export default function DeliveryDashboardPage() {
  const { user, loading: authLoading, quickDemoLogin } = useAuth();
  const [deliveries, setDeliveries] = useState<DeliveryWithListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDelivery = user?.role === "DELIVERY";

  const fetchDeliveries = useCallback(async () => {
    if (!isDelivery) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/deliveries?mine=true", {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load deliveries.");
      setDeliveries(data.deliveries || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  }, [isDelivery]);

  useEffect(() => {
    fetchDeliveries();
  }, [fetchDeliveries]);

  useEffect(() => {
    if (!isDelivery) return;
    const source = new EventSource("/api/events");
    source.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        if (parsed.type && parsed.type !== "connected") {
          fetchDeliveries();
        }
      } catch {
        // Ignore
      }
    };
    return () => source.close();
  }, [isDelivery, fetchDeliveries]);

  const handleMilestoneUpdate = async (
    deliveryId: string,
    targetStatus: DeliveryStatus
  ) => {
    setUpdatingId(deliveryId);
    setError(null);
    try {
      const res = await fetch(`/api/deliveries/${deliveryId}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: targetStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Status update failed.");
      }
      await fetchDeliveries();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update milestone.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#EA580C]" />
      </div>
    );
  }

  if (!isDelivery) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-[#EADFD4] bg-white p-8 shadow-xs">
          <Truck className="mx-auto h-10 w-10 text-amber-800" />
          <h1 className="mt-4 text-2xl font-extrabold text-[#2B1810]">
            Delivery Partner Dispatch
          </h1>
          <p className="mt-2 text-sm text-[#6B4C3B]">
            Sign in with a Delivery Partner account to accept campus food-rescue
            runs and update live transit milestones.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              disabled={demoLoading}
              onClick={async () => {
                setDemoLoading(true);
                await quickDemoLogin("delivery");
                setDemoLoading(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#DC4C07]"
            >
              <Sparkles className="h-4 w-4" />
              {demoLoading ? "Signing in..." : "1-Click Demo Rider Sign-In"}
            </button>
            <Link
              href="/login/delivery"
              className="rounded-xl border border-[#EADFD4] bg-[#FAF4EE] px-5 py-2.5 text-sm font-bold text-[#2B1810]"
            >
              Go to Delivery Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const activeRuns = deliveries.filter((d) => d.status !== "DELIVERED");
  const completedRuns = deliveries.filter((d) => d.status === "DELIVERED");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EADFD4] pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
              DELIVERY PARTNER FLEET
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
              <Radio className="h-3 w-3" />
              Live Dispatch
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-[#2B1810] sm:text-3xl">
            {user.name} · {user.organizationName}
          </h1>
          <p className="mt-0.5 text-sm text-[#6B4C3B]">
            {user.vehicleInfo || "Campus Rescue Vehicle"} · Base: {user.location}
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-2xl border border-[#EADFD4] bg-white px-4 py-3">
            <p className="text-[11px] font-bold uppercase text-[#7A5B49]">
              Active Runs
            </p>
            <p className="tabular-nums text-2xl font-extrabold text-[#EA580C]">
              {activeRuns.length}
            </p>
          </div>
          <div className="rounded-2xl border border-[#EADFD4] bg-white px-4 py-3">
            <p className="text-[11px] font-bold uppercase text-[#7A5B49]">
              Completed
            </p>
            <p className="tabular-nums text-2xl font-extrabold text-emerald-700">
              {completedRuns.length}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
          {error}
        </div>
      )}

      {/* Active Runs */}
      <section className="mt-8">
        <h2 className="text-lg font-extrabold text-[#2B1810]">
          Assigned & Active Rescue Routes
        </h2>

        {loading ? (
          <div className="mt-4 h-36 animate-pulse rounded-2xl bg-[#FAF4EE]" />
        ) : activeRuns.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#D8C7B8] bg-[#FAF4EE]/60 p-8 text-center text-sm text-[#6B4C3B]">
            No active runs assigned right now. New NGO claims will appear here
            automatically.
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            {activeRuns.map((run) => {
              const stepIndex =
                run.status === "ASSIGNED"
                  ? 1
                  : run.status === "PICKED_UP"
                  ? 2
                  : 3;

              return (
                <div
                  key={run.id}
                  className="rounded-3xl border border-[#EADFD4] bg-white p-6 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#C2410C]">
                        {run.riderId ? "Assigned Run" : "Open Pool — Accept Run"}
                      </span>
                      <h3 className="mt-2 text-xl font-extrabold text-[#2B1810]">
                        {run.foodListing.title}
                      </h3>
                      <p className="tabular-nums text-xs font-semibold text-[#6B4C3B]">
                        Feeds ~{run.foodListing.servings} people ·{" "}
                        {run.foodListing.estimatedKg} kg ·{" "}
                        {run.foodListing.dietaryTag}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-[#FAF4EE] px-4 py-2.5 text-xs">
                      <Navigation className="h-4 w-4 text-[#EA580C]" />
                      <div>
                        <p className="tabular-nums font-extrabold text-[#2B1810]">
                          {run.routeDistanceKm} km route
                        </p>
                        <p className="tabular-nums text-[#6B4C3B]">
                          Est. {run.etaMinutes} mins
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Pickup -> Dropoff Route Box */}
                  <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-[#EADFD4] bg-[#FFFDF9] p-4 md:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                      <div className="text-xs">
                        <p className="font-bold uppercase tracking-wider text-[#7A5B49]">
                          1. Pickup (Mess / Canteen)
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-[#2B1810]">
                          {run.foodListing.messName}
                        </p>
                        <p className="text-[#6B4C3B]">
                          {run.foodListing.pickupLocation} ({run.foodListing.zone})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 border-t border-[#EADFD4] pt-3 md:border-l md:border-t-0 md:pl-4 md:pt-0">
                      <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      <div className="text-xs">
                        <p className="font-bold uppercase tracking-wider text-[#7A5B49]">
                          2. Drop-Off (Partner NGO)
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-[#2B1810]">
                          {run.dropoffOrgName}
                        </p>
                        <p className="text-[#6B4C3B]">{run.dropoffLocation}</p>
                      </div>
                    </div>
                  </div>

                  {/* 3-Step Milestone Bar */}
                  <div className="mt-5">
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      {[
                        { label: "Assigned", step: 1 },
                        { label: "Picked Up at Mess", step: 2 },
                        { label: "Delivered to NGO", step: 3 },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className={`rounded-xl border px-3 py-2 text-center font-bold ${
                            stepIndex >= m.step
                              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                              : "border-[#EADFD4] bg-[#FAF4EE]/60 text-[#8A6B58]"
                          }`}
                        >
                          {m.label}
                        </div>
                      ))}
                    </div>

                    {/* Action CTA */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#6B4C3B]">
                        <Clock className="h-3.5 w-3.5" />
                        {run.pickedUpAt
                          ? `Picked up at ${new Date(
                              run.pickedUpAt
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}`
                          : `Assigned at ${new Date(
                              run.assignedAt
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}`}
                      </span>

                      <div className="flex flex-wrap gap-2">
                        {!run.riderId && run.status === "ASSIGNED" && (
                          <button
                            type="button"
                            disabled={updatingId === run.id}
                            onClick={() =>
                              handleMilestoneUpdate(run.id, "ASSIGNED")
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[#EA580C] bg-white px-4 py-2.5 text-xs font-bold text-[#EA580C] hover:bg-orange-50 disabled:opacity-60"
                          >
                            Accept Run
                          </button>
                        )}

                        {run.status === "ASSIGNED" && (
                          <button
                            type="button"
                            disabled={updatingId === run.id}
                            onClick={() =>
                              handleMilestoneUpdate(run.id, "PICKED_UP")
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#DC4C07] disabled:opacity-60"
                          >
                            {updatingId === run.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <>
                                <span>Mark Picked Up at Mess</span>
                                <ArrowRight className="h-4 w-4" />
                              </>
                            )}
                          </button>
                        )}

                        {run.status === "PICKED_UP" && (
                          <button
                            type="button"
                            disabled={updatingId === run.id}
                            onClick={() =>
                              handleMilestoneUpdate(run.id, "DELIVERED")
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-60"
                          >
                            {updatingId === run.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <>
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Mark Delivered to NGO</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Completed Runs */}
      {completedRuns.length > 0 && (
        <section className="mt-10 border-t border-[#EADFD4] pt-8">
          <h2 className="text-base font-extrabold text-[#2B1810]">
            Completed Deliveries ({completedRuns.length})
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {completedRuns.map((run) => (
              <div
                key={run.id}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    Delivered to {run.dropoffOrgName}
                  </span>
                  <span className="tabular-nums font-semibold text-[#6B4C3B]">
                    {run.deliveredAt
                      ? new Date(run.deliveredAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Completed"}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#2B1810]">
                  {run.foodListing.title} (~{run.foodListing.servings} servings)
                </p>
                <p className="mt-0.5 text-[#6B4C3B]">
                  {run.foodListing.messName} → {run.dropoffLocation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
