"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Phone, MessageCircle, Heart, ChevronRight, ChevronLeft, Star, MapPin, Clock, Share2, Flag } from "lucide-react";
import { Ad } from "@/lib/data";

interface AdDetailSheetProps {
  ad: Ad | null;
  onClose: () => void;
  saved: boolean;
  onSave: (id: string) => void;
}

export default function AdDetailSheet({ ad, onClose, saved, onSave }: AdDetailSheetProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [heartAnim, setHeartAnim] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);

  useEffect(() => {
    if (ad) {
      setCurrentImage(0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [ad]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startY.current = e.touches[0].clientY;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!startY.current || !sheetRef.current) return;
    const delta = e.touches[0].clientY - startY.current;
    if (delta > 0) {
      sheetRef.current.style.transform = `translateY(${delta}px)`;
    }
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!startY.current || !sheetRef.current) return;
    const delta = e.changedTouches[0].clientY - startY.current;
    if (delta > 100) {
      onClose();
    } else {
      sheetRef.current.style.transform = "";
    }
    startY.current = null;
  };

  const handleSave = () => {
    if (!ad) return;
    setHeartAnim(true);
    onSave(ad.id);
    setTimeout(() => setHeartAnim(false), 400);
  };

  if (!ad) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        className="fixed bottom-0 right-0 left-0 z-50 animate-slide-up bg-card rounded-t-[28px] max-h-[92dvh] flex flex-col transition-transform"
        style={{ willChange: "transform" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 pb-6">
          {/* Image Carousel */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={ad.images[currentImage]}
              alt={ad.title}
              className="w-full h-full object-cover"
            />

            {/* Navigation arrows */}
            {ad.images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((p) => (p + 1) % ad.images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setCurrentImage((p) => (p - 1 + ad.images.length) % ad.images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}

            {/* Image dots */}
            {ad.images.length > 1 && (
              <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                {ad.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`rounded-full transition-all ${
                      i === currentImage ? "w-4 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Close & actions overlay */}
            <div className="absolute top-3 right-3 left-3 flex justify-between">
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white">
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="px-4 pt-4 space-y-4" dir="rtl">
            {/* Title & Price */}
            <div>
              <h2 className="font-display font-bold text-xl text-foreground leading-snug mb-2">
                {ad.title}
              </h2>
              <div className="flex items-center gap-2">
                <span className="font-price font-bold text-2xl text-amber-500 dark:text-amber-400">
                  {ad.price.toLocaleString("ar-SA")}
                </span>
                <span className="text-sm text-muted-foreground font-body">{ad.currency}</span>
                {ad.featured && (
                  <span className="mr-auto bg-amber-400/20 text-amber-600 dark:text-amber-400 text-xs font-display font-semibold px-2 py-0.5 rounded-full border border-amber-400/30">
                    ⭐ إعلان مميز
                  </span>
                )}
              </div>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin size={14} className="text-primary" />
                <span className="text-sm font-body">{ad.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock size={14} className="text-primary" />
                <span className="text-sm font-body">{ad.timeAgo}</span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Description */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-2">تفاصيل الإعلان</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {ad.description}
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-border" />

            {/* Seller info */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-3">المعلن</h3>
              <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-2xl">
                <img
                  src={ad.seller.avatar}
                  alt={ad.seller.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0 border-2 border-primary/20"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-foreground truncate">{ad.seller.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={12} fill="currentColor" className="text-amber-400" />
                    <span className="font-price text-sm font-medium text-foreground">{ad.seller.rating}</span>
                    <span className="text-xs text-muted-foreground font-body">• عضو منذ {ad.seller.memberSince}</span>
                  </div>
                  <p className="text-xs text-muted-foreground font-body mt-0.5">{ad.seller.adsCount} إعلان نشط</p>
                </div>
                <button className="text-xs text-primary font-body font-medium flex-shrink-0 hover:underline">
                  عرض الكل
                </button>
              </div>
            </div>

            {/* Report */}
            <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-destructive transition-colors">
              <Flag size={13} />
              <span className="font-body">الإبلاغ عن الإعلان</span>
            </button>
          </div>
        </div>

        {/* Fixed CTA Buttons */}
        <div className="px-4 pt-3 pb-6 border-t border-border bg-card flex-shrink-0" dir="rtl">
          <div className="flex gap-2">
            {/* Save */}
            <button
              onClick={handleSave}
              className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                saved
                  ? "bg-red-500 text-white shadow-md"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Heart
                size={18}
                fill={saved ? "currentColor" : "none"}
                className={heartAnim ? "animate-heart-pop" : ""}
              />
            </button>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${ad.seller.phone.replace(/\+/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-11 rounded-2xl bg-green-500 hover:bg-green-600 text-white flex items-center justify-center gap-2 font-body font-medium text-sm transition-colors"
            >
              <MessageCircle size={18} />
              واتساب
            </a>

            {/* Call */}
            <a
              href={`tel:${ad.seller.phone}`}
              className="flex-1 h-11 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center gap-2 font-body font-medium text-sm transition-colors"
            >
              <Phone size={18} />
              اتصال
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
