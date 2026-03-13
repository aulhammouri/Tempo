"use client";

import React from "react";
import { categories } from "@/lib/data";

interface CategoryChipsProps {
  activeCategory: string;
  onCategoryChange: (id: string) => void;
}

export default function CategoryChips({
  activeCategory,
  onCategoryChange,
}: CategoryChipsProps) {
  return (
    <div className="overflow-x-auto scrollbar-hide -mx-0">
      <div className="flex gap-2 px-4 py-3" dir="rtl">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-body whitespace-nowrap flex-shrink-0 transition-all duration-200 ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 font-medium"
                  : "bg-card dark:bg-card text-foreground border border-border hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.label}</span>
              {isActive && (
                <span className="font-price text-xs opacity-75 bg-primary-foreground/20 px-1.5 py-0.5 rounded-full">
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
