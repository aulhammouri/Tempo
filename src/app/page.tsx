"use client";

import React, { useState, useEffect, useMemo } from "react";
import TopAppBar from "@/components/TopAppBar";
import CategoryChips from "@/components/CategoryChips";
import AdGrid from "@/components/AdGrid";
import BottomNav from "@/components/BottomNav";
import AdDetailSheet from "@/components/AdDetailSheet";
import PostAdSheet from "@/components/PostAdSheet";
import Snackbar from "@/components/Snackbar";
import MyAdsScreen from "@/components/MyAdsScreen";
import ProfileScreen from "@/components/ProfileScreen";
import { Ad, mockAds } from "@/lib/data";
import { Plus } from "lucide-react";

type Tab = "home" | "search" | "my-ads" | "profile";

export default function Page() {
  const [isDark, setIsDark] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [postAdOpen, setPostAdOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });

  // Initialize theme from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    setIsDark(dark);
  }, []);

  // Apply theme
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleToggleTheme = () => setIsDark((p) => !p);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveTab("home");
  };

  const handleCategoryChange = (id: string) => {
    setActiveCategory(id);
    setSearchQuery("");
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === "search") {
      // Handled in TopAppBar
    }
  };

  const handleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setSnackbar({ open: true, message: "تم إزالة الإعلان من المحفوظات" });
      } else {
        next.add(id);
        setSnackbar({ open: true, message: "✓ تم حفظ الإعلان بنجاح" });
      }
      return next;
    });
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setRefreshing(false);
    setSnackbar({ open: true, message: "تم تحديث الإعلانات" });
  };

  const handlePostAdSuccess = () => {
    setPostAdOpen(false);
    setSnackbar({ open: true, message: "🎉 تم نشر إعلانك بنجاح!" });
    setActiveTab("home");
  };

  // Filter ads
  const filteredAds = useMemo(() => {
    let result = mockAds;
    if (activeCategory !== "all") {
      result = result.filter((a) => a.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <div
      className={`min-h-dvh bg-background ${activeTab === "home" ? "dot-grid-bg" : ""} transition-colors duration-300`}
      dir="rtl"
    >
      {/* Top Bar */}
      <TopAppBar
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />

      {/* Main Content */}
      <main className="pt-14 pb-24 min-h-dvh">
        {activeTab === "home" && (
          <>
            {/* Category Chips */}
            <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-md border-b border-border/40">
              <CategoryChips
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>

            {/* Search result label */}
            {searchQuery && (
              <div className="px-4 pt-3 pb-1" dir="rtl">
                <p className="text-sm text-muted-foreground font-body">
                  نتائج البحث عن{" "}
                  <span className="text-primary font-medium">"{searchQuery}"</span>
                  {" "}— {filteredAds.length} إعلان
                </p>
              </div>
            )}

            {/* Featured banner */}
            {!searchQuery && activeCategory === "all" && (
              <div className="px-4 pt-4 pb-2">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-l from-primary to-blue-600 dark:from-primary dark:to-indigo-500 p-5 shadow-lg">
                  <div className="relative z-10">
                    <p className="font-display font-bold text-xl text-white leading-snug">
                      اعثر على أفضل العروض
                    </p>
                    <p className="text-white/80 text-sm font-body mt-1">
                      آلاف الإعلانات في منطقتك
                    </p>
                    <button className="mt-3 bg-white text-primary px-5 py-2 rounded-full text-sm font-display font-bold shadow-sm hover:shadow-md transition-shadow">
                      تصفح الآن
                    </button>
                  </div>
                  <div className="absolute -left-4 -top-4 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
                  <div className="absolute -right-8 -bottom-6 w-40 h-40 rounded-full bg-white/5 blur-3xl" />
                  <div className="absolute left-4 top-2 text-5xl opacity-30">🛒</div>
                </div>
              </div>
            )}

            {/* Section title */}
            {!searchQuery && (
              <div className="px-4 pt-4 pb-2 flex items-center justify-between">
                <h2 className="font-display font-bold text-base text-foreground">
                  {activeCategory === "all" ? "أحدث الإعلانات" : `إعلانات ${filteredAds.length > 0 ? `(${filteredAds.length})` : ""}`}
                </h2>
                <button className="text-xs text-primary font-body hover:underline">عرض الكل</button>
              </div>
            )}

            <AdGrid
              ads={filteredAds}
              savedIds={savedIds}
              onAdTap={setSelectedAd}
              onSave={handleSave}
              onRefresh={handleRefresh}
              refreshing={refreshing}
            />
          </>
        )}

        {activeTab === "search" && (
          <div>
            {/* Category Chips */}
            <div className="sticky top-14 z-30 bg-background/90 backdrop-blur-md border-b border-border/40">
              <CategoryChips
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>
            <div className="px-4 pt-4 pb-2">
              <p className="text-sm font-body text-muted-foreground">
                تصفح إعلانات — <span className="text-primary font-medium">{filteredAds.length} نتيجة</span>
              </p>
            </div>
            <AdGrid
              ads={filteredAds}
              savedIds={savedIds}
              onAdTap={setSelectedAd}
              onSave={handleSave}
              onRefresh={handleRefresh}
              refreshing={refreshing}
            />
          </div>
        )}

        {activeTab === "my-ads" && (
          <MyAdsScreen onPostAd={() => setPostAdOpen(true)} />
        )}

        {activeTab === "profile" && (
          <ProfileScreen isDark={isDark} onToggleTheme={handleToggleTheme} />
        )}
      </main>

      {/* Bottom Nav */}
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      {/* FAB */}
      <button
        onClick={() => setPostAdOpen(true)}
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 h-13 px-5 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm shadow-lg fab-pulse hover:scale-105 active:scale-95 transition-transform"
        style={{ height: "52px" }}
      >
        <Plus size={20} />
        نشر إعلان
      </button>

      {/* Ad Detail Sheet */}
      <AdDetailSheet
        ad={selectedAd}
        onClose={() => setSelectedAd(null)}
        saved={selectedAd ? savedIds.has(selectedAd.id) : false}
        onSave={handleSave}
      />

      {/* Post Ad Sheet */}
      <PostAdSheet
        open={postAdOpen}
        onClose={() => setPostAdOpen(false)}
        onSuccess={handlePostAdSuccess}
      />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        onClose={() => setSnackbar((p) => ({ ...p, open: false }))}
      />
    </div>
  );
}
