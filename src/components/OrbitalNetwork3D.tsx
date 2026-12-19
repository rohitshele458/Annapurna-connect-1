"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { HeartHandshake, Truck, Utensils } from "lucide-react";

const OrbitalNetworkScene = dynamic(() => import("./OrbitalNetworkScene"), {
  ssr: false,
  loading: () => <Fallback2DNetwork />,
});

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Fallback2DNetwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-4">
      <svg
        viewBox="0 0 420 280"
        className="h-full w-full max-w-[420px]"
        role="img"
        aria-label="Orbital network connecting college canteen, delivery route, and NGO community hub"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C2410C" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F97316" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Subtle orbital ellipses */}
        <ellipse
          cx="210"
          cy="140"
          rx="165"
          ry="82"
          fill="none"
          stroke="#EA580C"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          transform="rotate(-12 210 140)"
        />
        <ellipse
          cx="210"
          cy="140"
          rx="125"
          ry="58"
          fill="none"
          stroke="#C2410C"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeDasharray="5 5"
          transform="rotate(14 210 140)"
        />
        {/* Connecting arcs */}
        <path
          d="M 78 158 Q 210 38 342 122"
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 342 122 Q 210 232 78 158"
          fill="none"
          stroke="#D97706"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="4 6"
        />
        {/* Node 1: Mess */}
        <circle cx="78" cy="158" r="24" fill="#C2410C" fillOpacity="0.14" />
        <circle cx="78" cy="158" r="14" fill="#C2410C" />
        {/* Node 2: Relay */}
        <circle cx="210" cy="84" r="18" fill="#F97316" fillOpacity="0.18" />
        <circle cx="210" cy="84" r="10" fill="#F97316" />
        {/* Node 3: NGO */}
        <circle cx="342" cy="122" r="24" fill="#10B981" fillOpacity="0.15" />
        <circle cx="342" cy="122" r="14" fill="#EA580C" />
      </svg>
    </div>
  );
}

export function OrbitalNetwork3D() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manual2D, setManual2D] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const showFallback = reducedMotion || manual2D;

  return (
    <div className="relative flex h-[320px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-[#EADFD4] bg-gradient-to-br from-[#FAF4EE] via-[#FFFDF9] to-orange-50/60 p-4 shadow-sm sm:h-[360px]">
      {/* Subtle 3D / 2D header bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EADFD4] bg-white/90 px-3 py-1 text-[11px] font-bold text-[#6B4C3B] backdrop-blur-xs">
          <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
          Live Campus Rescue Topology
        </span>
        <button
          type="button"
          onClick={() => setManual2D((v) => !v)}
          className="rounded-full border border-[#EADFD4] bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#6B4C3B] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
        >
          {showFallback ? "Enable 3D" : "2D View"}
        </button>
      </div>

      {/* 3D Canvas or 2D SVG Fallback */}
      <div className="absolute inset-0">
        {showFallback ? (
          <Fallback2DNetwork />
        ) : (
          <WebGLErrorBoundary fallback={<Fallback2DNetwork />}>
            <OrbitalNetworkScene />
          </WebGLErrorBoundary>
        )}
      </div>

      {/* Crisp Node Legend Footer */}
      <div className="relative z-10 grid grid-cols-3 gap-2 rounded-2xl border border-[#EADFD4] bg-white/90 p-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#C2410C]/15 text-[#C2410C]">
            <Utensils className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#2B1810]">
              College Mess
            </p>
            <p className="truncate text-[10px] text-[#6B4C3B]">Surplus Origin</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-[#EA580C]">
            <Truck className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#2B1810]">
              Delivery Route
            </p>
            <p className="truncate text-[10px] text-[#6B4C3B]">Insulated Run</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <HeartHandshake className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-[#2B1810]">
              NGO Hub
            </p>
            <p className="truncate text-[10px] text-[#6B4C3B]">Meal Serve</p>
          </div>
        </div>
      </div>
    </div>
  );
}
