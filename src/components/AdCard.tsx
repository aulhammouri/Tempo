"use client";

import React, { useState } from "react";
import { Heart, MapPin, Clock } from "lucide-react";
import { Ad } from "@/lib/data";

interface AdCardProps {
  ad: Ad;
  onTap: (ad: Ad) => void;
  onSave: (id: string) => void;
  saved: boolean;
  animDelay?: number;
}

export default function AdCard({ ad, onTap, onSave, saved, animDelay = 0 }: AdCardProps) {
  const [heartAnim, setHeartAnim] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHeartAnim(true);
    onSave(ad.id);
    setTimeout(() => setHeartAnim(false), 400);
  };

  return (
    <div
      className="animate-fade-up"
      style={{ animationDelay: `${animDelay}ms`, animationFillMode: "both", opacity: 0 }}
    >
      <div
        onClick={() => onTap(ad)}
        className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-md hover:border-primary/20 transition-all duration-200 cursor-pointer group active:scale-[0.98]"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={ad.image}
            alt={ad.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {/* Featured badge */}
          {ad.featured && (
            <div className="absolute top-2 right-2 bg-amber-400 text-amber-900 text-xs font-display font-bold px-2 py-0.5 rounded-full shadow-sm">
              مميز ⭐
            </div>
          )}

          {/* Save button */}
          <button
            onClick={handleSave}
            className={`absolute top-2 left-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              saved
                ? "bg-red-500 text-white shadow-md"
                : "bg-black/30 backdrop-blur-sm text-white hover:bg-black/50"
            }`}
          >
            <Heart
              size={15}
              fill={saved ? "currentColor" : "none"}
              className={heartAnim ? "animate-heart-pop" : ""}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 space-y-2">
          {/* Title */}
          <h3 className="font-display font-semibold text-sm text-foreground leading-snug line-clamp-2">
            {ad.title}
          </h3>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="font-price font-bold text-base text-amber-500 dark:text-amber-400">
                {ad.price.toLocaleString("ar-SA")}
              </span>
              <span className="text-xs text-muted-foreground font-body">{ad.currency}</span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin size={11} className="flex-shrink-0" />
              <span className="text-xs font-body truncate">{ad.location}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock size={11} className="flex-shrink-0" />
              <span className="text-xs font-body">{ad.timeAgo}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
