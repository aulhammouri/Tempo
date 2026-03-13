"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import AdCard from "./AdCard";
import SkeletonCard from "./SkeletonCard";
import { Ad, mockAds } from "@/lib/data";
import { RotateCw } from "lucide-react";

interface AdGridProps {
  ads: Ad[];
  savedIds: Set<string>;
  onAdTap: (ad: Ad) => void;
  onSave: (id: string) => void;
  onRefresh: () => void;
  refreshing: boolean;
}

export default function AdGrid({
  ads,
  savedIds,
  onAdTap,
  onSave,
  onRefresh,
  refreshing,
}: AdGridProps) {
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [displayCount, setDisplayCount] = useState(ads.length);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Pull to refresh state
  const [pullDistance, setPullDistance] = useState(0);
  const pullStartY = useRef<number | null>(null);
  const PULL_THRESHOLD = 70;

  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      pullStartY.current = e.touches[0].clientY;
    }
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (pullStartY.current === null) return;
    const delta = e.touches[0].clientY - pullStartY.current;
    if (delta > 0 && window.scrollY === 0) {
      setPullDistance(Math.min(delta * 0.5, PULL_THRESHOLD + 20));
    }
  };
  const handleTouchEnd = () => {
    if (pullDistance >= PULL_THRESHOLD) {
      onRefresh();
    }
    setPullDistance(0);
    pullStartY.current = null;
  };

  // Infinite scroll
  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    await new Promise((r) => setTimeout(r, 1200));
    setDisplayCount((p) => {
      if (p >= ads.length + 12) {
        setHasMore(false);
        return p;
      }
      return p + 6;
    });
    setLoadingMore(false);
  }, [loadingMore, hasMore, ads.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 0.1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore]);

  // Create extended ad list for infinite scroll demo
  const extendedAds = [...ads];
  while (extendedAds.length < displayCount) {
    extendedAds.push(
      ...mockAds.map((a) => ({ ...a, id: `${a.id}-ext-${extendedAds.length}` }))
    );
  }
  const visibleAds = extendedAds.slice(0, Math.min(displayCount, extendedAds.length));

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to refresh indicator */}
      {(pullDistance > 0 || refreshing) && (
        <div
          className="flex items-center justify-center transition-all duration-200"
          style={{ height: refreshing ? 56 : pullDistance }}
        >
          <div
            className={`w-9 h-9 rounded-full bg-card shadow-md flex items-center justify-center border border-border ${
              refreshing ? "animate-spin-slow" : ""
            }`}
            style={{
              transform: refreshing ? undefined : `rotate(${(pullDistance / PULL_THRESHOLD) * 360}deg)`,
              opacity: pullDistance > 10 ? 1 : pullDistance / 10,
            }}
          >
            <RotateCw size={16} className="text-primary" />
          </div>
        </div>
      )}

      {/* Refreshing overlay */}
      {refreshing && (
        <div className="flex items-center justify-center gap-2 py-2 text-primary">
          <RotateCw size={14} className="animate-spin-slow" />
          <span className="text-xs font-body text-muted-foreground">جارٍ التحديث...</span>
        </div>
      )}

      {/* Empty state */}
      {ads.length === 0 && !refreshing && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 text-center px-6">
          <div className="text-5xl">🔍</div>
          <h3 className="font-display font-bold text-lg text-foreground">لا توجد إعلانات</h3>
          <p className="text-sm text-muted-foreground font-body">
            لا توجد إعلانات مطابقة لبحثك. جرّب فئة أخرى أو كلمة بحث مختلفة.
          </p>
        </div>
      )}

      {/* Ad Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4">
        {visibleAds.map((ad, index) => (
          <AdCard
            key={ad.id}
            ad={ad}
            onTap={onAdTap}
            onSave={onSave}
            saved={savedIds.has(ad.id)}
            animDelay={Math.min(index % 10, 5) * 60}
          />
        ))}

        {/* Skeleton loaders */}
        {loadingMore &&
          Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
      </div>

      {/* Infinite scroll trigger */}
      {hasMore && <div ref={loaderRef} className="h-8 mt-4" />}

      {/* End of results */}
      {!hasMore && visibleAds.length > 0 && (
        <div className="flex items-center justify-center py-8 gap-3">
          <div className="h-px flex-1 bg-border mx-4" />
          <span className="text-xs text-muted-foreground font-body flex-shrink-0">لقد شاهدت جميع الإعلانات</span>
          <div className="h-px flex-1 bg-border mx-4" />
        </div>
      )}
    </div>
  );
}
