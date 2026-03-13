"use client";

import React from "react";
import { Plus, Edit2, Trash2, Eye } from "lucide-react";
import { mockAds } from "@/lib/data";

interface MyAdsScreenProps {
  onPostAd: () => void;
}

export default function MyAdsScreen({ onPostAd }: MyAdsScreenProps) {
  const myAds = mockAds.slice(0, 3);

  return (
    <div className="space-y-4 py-4" dir="rtl">
      <div className="flex items-center justify-between px-4">
        <h2 className="font-display font-bold text-xl text-foreground">إعلاناتي</h2>
        <button
          onClick={onPostAd}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-body font-medium"
        >
          <Plus size={16} />
          إعلان جديد
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-4">
        {[
          { label: "إعلانات نشطة", value: "3", color: "text-green-500" },
          { label: "المشاهدات", value: "248", color: "text-primary" },
          { label: "المحفوظة", value: "12", color: "text-amber-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-2xl p-3 text-center border border-border/50">
            <p className={`font-price font-bold text-xl ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Ads list */}
      <div className="px-4 space-y-3">
        {myAds.map((ad) => (
          <div key={ad.id} className="bg-card rounded-2xl border border-border/50 overflow-hidden flex">
            <img
              src={ad.image}
              alt={ad.title}
              className="w-20 h-20 object-cover flex-shrink-0"
            />
            <div className="flex-1 p-3 min-w-0">
              <h4 className="font-display font-semibold text-sm text-foreground line-clamp-1">{ad.title}</h4>
              <p className="font-price font-bold text-amber-500 text-sm mt-0.5">
                {ad.price.toLocaleString("ar-SA")} {ad.currency}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <Eye size={11} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground font-body">82 مشاهدة</span>
                <span className="text-xs text-muted-foreground mx-1">•</span>
                <span className="text-xs text-green-500 font-body">نشط</span>
              </div>
            </div>
            <div className="flex flex-col gap-1 p-2 justify-center flex-shrink-0">
              <button className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
                <Edit2 size={14} />
              </button>
              <button className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state for more */}
      <div className="mx-4 border-2 border-dashed border-border rounded-2xl p-6 flex flex-col items-center gap-3 text-center">
        <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
          <Plus size={24} />
        </div>
        <p className="font-display font-semibold text-foreground">انشر إعلاناً جديداً</p>
        <p className="text-sm text-muted-foreground font-body">الوصول لآلاف المشترين في منطقتك</p>
        <button
          onClick={onPostAd}
          className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-body font-medium text-sm"
        >
          نشر إعلان
        </button>
      </div>
    </div>
  );
}
