"use client";

import React from "react";
import { Home, Search, PlusCircle, BookMarked, User } from "lucide-react";

type Tab = "home" | "search" | "my-ads" | "profile";

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const navItems: { id: Tab; icon: React.ElementType; label: string }[] = [
  { id: "profile", icon: User, label: "حسابي" },
  { id: "my-ads", icon: BookMarked, label: "إعلاناتي" },
  { id: "search", icon: Search, label: "البحث" },
  { id: "home", icon: Home, label: "الرئيسية" },
];

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 right-0 left-0 z-40 bg-card border-t border-border safe-area-pb">
      <div className="flex items-center justify-around px-2 h-16 relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-4 py-2 rounded-2xl transition-all duration-200 ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div
                className={`relative transition-all duration-200 ${
                  isActive ? "scale-110" : "scale-100"
                }`}
              >
                <Icon
                  size={22}
                  fill={isActive ? "currentColor" : "none"}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                {isActive && (
                  <span className="absolute -inset-2 rounded-full bg-primary/10 -z-10" />
                )}
              </div>
              <span
                className={`text-[10px] font-body transition-all ${
                  isActive ? "font-semibold text-primary" : "font-normal"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
