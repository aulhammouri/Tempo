"use client";

import React from "react";

export default function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border/50">
      {/* Image skeleton */}
      <div className="aspect-[4/3] skeleton-shimmer bg-muted" />

      {/* Content skeleton */}
      <div className="p-3 space-y-2.5">
        <div className="skeleton-shimmer bg-muted h-3.5 rounded-full w-4/5" />
        <div className="skeleton-shimmer bg-muted h-3.5 rounded-full w-3/5" />
        <div className="skeleton-shimmer bg-muted h-5 rounded-full w-1/2" />
        <div className="skeleton-shimmer bg-muted h-3 rounded-full w-2/3" />
        <div className="skeleton-shimmer bg-muted h-3 rounded-full w-1/2" />
      </div>
    </div>
  );
}
