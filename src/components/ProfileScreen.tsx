"use client";

import React from "react";
import { Star, ChevronLeft, Settings, Heart, LogOut, Shield, Bell, HelpCircle, ChevronRight } from "lucide-react";

interface ProfileScreenProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function ProfileScreen({ isDark, onToggleTheme }: ProfileScreenProps) {
  const menuItems = [
    { icon: Heart, label: "الإعلانات المحفوظة", badge: "8", color: "text-red-500" },
    { icon: Bell, label: "الإشعارات", badge: "3", color: "text-primary" },
    { icon: Shield, label: "الأمان والخصوصية", color: "text-green-500" },
    { icon: Settings, label: "الإعدادات", color: "text-muted-foreground" },
    { icon: HelpCircle, label: "المساعدة والدعم", color: "text-amber-500" },
  ];

  return (
    <div className="space-y-4 py-4" dir="rtl">
      {/* Profile Header */}
      <div className="mx-4 bg-card rounded-3xl border border-border/50 p-5 flex items-center gap-4">
        <div className="relative flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80"
            alt="صورة الملف الشخصي"
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
          />
          <div className="absolute bottom-0 left-0 w-5 h-5 rounded-full bg-green-400 border-2 border-card" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-display font-bold text-lg text-foreground">أحمد الراشد</h2>
          <div className="flex items-center gap-1 mt-0.5">
            <Star size={12} fill="currentColor" className="text-amber-400" />
            <span className="font-price text-sm font-medium">4.7</span>
            <span className="text-xs text-muted-foreground font-body">• عضو منذ 2021</span>
          </div>
          <p className="text-xs text-muted-foreground font-body mt-0.5">الرياض، المملكة العربية السعودية</p>
        </div>
        <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0">
          <Settings size={16} />
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 px-4">
        {[
          { label: "الإعلانات", value: "23", color: "text-primary" },
          { label: "التقييمات", value: "47", color: "text-amber-500" },
          { label: "المتابعون", value: "128", color: "text-green-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-2xl p-3 text-center border border-border/50">
            <p className={`font-price font-bold text-xl ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Theme Toggle */}
      <div className="mx-4 bg-card rounded-2xl border border-border/50 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
            {isDark ? "🌙" : "☀️"}
          </div>
          <div>
            <p className="font-body font-medium text-sm text-foreground">الوضع الليلي</p>
            <p className="text-xs text-muted-foreground font-body">{isDark ? "مفعّل" : "موقف"}</p>
          </div>
        </div>
        <button
          onClick={onToggleTheme}
          className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
            isDark ? "bg-primary" : "bg-border"
          }`}
        >
          <div
            className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${
              isDark ? "right-0.5" : "left-0.5"
            }`}
          />
        </button>
      </div>

      {/* Menu */}
      <div className="mx-4 bg-card rounded-2xl border border-border/50 overflow-hidden">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <React.Fragment key={item.label}>
              {i > 0 && <div className="h-px bg-border/50 mx-4" />}
              <button className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50 transition-colors">
                <div className={`w-9 h-9 rounded-xl bg-muted flex items-center justify-center ${item.color}`}>
                  <Icon size={16} />
                </div>
                <span className="flex-1 text-right font-body text-sm text-foreground">{item.label}</span>
                {item.badge && (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-price flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
                <ChevronLeft size={16} className="text-muted-foreground" />
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Logout */}
      <div className="mx-4">
        <button className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl border border-destructive/30 text-destructive hover:bg-destructive/5 transition-colors">
          <LogOut size={16} />
          <span className="font-body font-medium text-sm">تسجيل الخروج</span>
        </button>
      </div>

      <div className="h-2" />
    </div>
  );
}
