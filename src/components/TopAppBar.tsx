"use client";

import React, { useState, useEffect } from "react";
import { Search, Moon, Sun, Bell, X, Mic } from "lucide-react";
import { recentSearches } from "@/lib/data";

interface TopAppBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function TopAppBar({
  isDark,
  onToggleTheme,
  onSearch,
  searchQuery,
}: TopAppBarProps) {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (val: string) => {
    onSearch(val);
    if (!val) setSearchExpanded(false);
  };

  const handleClose = () => {
    setInputValue("");
    onSearch("");
    setSearchExpanded(false);
  };

  return (
    <>
      {/* Top App Bar */}
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "shadow-md backdrop-blur-md bg-card/95 dark:bg-card/95"
            : "bg-card dark:bg-card"
        }`}
      >
        <div className="flex items-center gap-2 px-4 h-14">
          {/* Search expanded state */}
          {searchExpanded ? (
            <div className="flex items-center gap-2 w-full">
              <button
                onClick={handleClose}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
              >
                <X size={20} />
              </button>
              <input
                autoFocus
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearchSubmit(inputValue);
                  if (e.key === "Escape") handleClose();
                }}
                placeholder="ابحث عن أي شيء..."
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-base outline-none text-right"
                dir="rtl"
              />
              <button className="p-1.5 text-primary flex-shrink-0">
                <Mic size={20} />
              </button>
              <button
                onClick={() => handleSearchSubmit(inputValue)}
                className="p-1.5 text-primary flex-shrink-0"
              >
                <Search size={20} />
              </button>
            </div>
          ) : (
            <>
              {/* Logo / App Name */}
              <div className="flex items-center gap-2 flex-1">
                <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-foreground font-bold text-sm font-price">M</span>
                </div>
                <span className="font-display font-bold text-lg text-foreground leading-none">
                  متجري
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setSearchExpanded(true)}
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-foreground"
                  aria-label="بحث"
                >
                  <Search size={20} />
                </button>
                <button
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-foreground relative"
                  aria-label="الإشعارات"
                >
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                <button
                  onClick={onToggleTheme}
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-muted transition-colors text-foreground"
                  aria-label="تبديل الثيم"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Search suggestions dropdown */}
      {searchExpanded && (
        <div className="fixed top-14 right-0 left-0 z-40 bg-card dark:bg-card shadow-xl border-b border-border">
          <div className="px-4 py-3">
            <p className="text-xs text-muted-foreground mb-3 font-display">عمليات البحث الأخيرة</p>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setInputValue(s);
                    handleSearchSubmit(s);
                  }}
                  className="px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm hover:bg-primary/10 hover:text-primary transition-colors font-body"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop for search */}
      {searchExpanded && (
        <div
          className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
          onClick={handleClose}
          style={{ top: "112px" }}
        />
      )}
    </>
  );
}
