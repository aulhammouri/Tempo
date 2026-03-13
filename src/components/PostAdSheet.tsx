"use client";

import React, { useState } from "react";
import { Plus, X, ChevronRight, Upload, Check } from "lucide-react";
import { categories } from "@/lib/data";

interface PostAdSheetProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type Step = 1 | 2 | 3 | 4;

export default function PostAdSheet({ open, onClose, onSuccess }: PostAdSheetProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photosAdded, setPhotosAdded] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const filteredCats = categories.filter((c) => c.id !== "all");

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) newErrors.title = "العنوان مطلوب";
    if (!formData.price.trim()) newErrors.price = "السعر مطلوب";
    if (!formData.location.trim()) newErrors.location = "الموقع مطلوب";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!selectedCategory) return;
      setStep(2);
    } else if (step === 2) {
      if (validateStep2()) setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handlePublish = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    onSuccess();
    handleReset();
  };

  const handleReset = () => {
    setStep(1);
    setSelectedCategory("");
    setFormData({ title: "", description: "", price: "", location: "" });
    setErrors({});
    setPhotosAdded(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="fixed bottom-0 right-0 left-0 z-50 animate-slide-up bg-card rounded-t-[28px] max-h-[92dvh] flex flex-col">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 flex-shrink-0" dir="rtl">
          <h2 className="font-display font-bold text-lg text-foreground">نشر إعلان جديد</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80"
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress */}
        <div className="px-4 mb-4 flex-shrink-0">
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                  s <= step ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1.5">
            {["الفئة", "التفاصيل", "الصور", "نشر"].map((label, i) => (
              <span
                key={label}
                className={`text-[10px] font-body ${
                  i + 1 <= step ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 px-4" dir="rtl">
          {/* Step 1: Category */}
          {step === 1 && (
            <div className="space-y-3 pb-4">
              <p className="text-sm text-muted-foreground font-body">اختر فئة الإعلان</p>
              <div className="grid grid-cols-2 gap-2">
                {filteredCats.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all duration-200 ${
                      selectedCategory === cat.id
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border bg-card text-foreground hover:border-primary/30"
                    }`}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <div className="text-right">
                      <p className="font-display font-semibold text-sm">{cat.label}</p>
                      <p className="font-price text-xs text-muted-foreground">{cat.count}</p>
                    </div>
                    {selectedCategory === cat.id && (
                      <Check size={16} className="mr-auto text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <div className="space-y-4 pb-4">
              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-1.5">
                  عنوان الإعلان *
                </label>
                <input
                  value={formData.title}
                  onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                  placeholder="أدخل عنواناً واضحاً ومختصراً"
                  className={`w-full px-4 py-3 rounded-2xl border bg-background font-body text-sm outline-none transition-colors ${
                    errors.title ? "border-destructive" : "border-border focus:border-primary"
                  }`}
                  dir="rtl"
                />
                {errors.title && <p className="text-xs text-destructive mt-1 font-body">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-body font-medium text-foreground mb-1.5">
                  الوصف
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
                  placeholder="اكتب وصفاً مفصلاً للإعلان..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary bg-background font-body text-sm outline-none transition-colors resize-none"
                  dir="rtl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-body font-medium text-foreground mb-1.5">
                    السعر (ر.س) *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData((p) => ({ ...p, price: e.target.value }))}
                    placeholder="0"
                    className={`w-full px-4 py-3 rounded-2xl border bg-background font-price text-sm outline-none transition-colors text-left ${
                      errors.price ? "border-destructive" : "border-border focus:border-primary"
                    }`}
                    dir="ltr"
                  />
                  {errors.price && <p className="text-xs text-destructive mt-1 font-body">{errors.price}</p>}
                </div>
                <div>
                  <label className="block text-sm font-body font-medium text-foreground mb-1.5">
                    الموقع *
                  </label>
                  <input
                    value={formData.location}
                    onChange={(e) => setFormData((p) => ({ ...p, location: e.target.value }))}
                    placeholder="مثال: الرياض"
                    className={`w-full px-4 py-3 rounded-2xl border bg-background font-body text-sm outline-none transition-colors ${
                      errors.location ? "border-destructive" : "border-border focus:border-primary"
                    }`}
                    dir="rtl"
                  />
                  {errors.location && <p className="text-xs text-destructive mt-1 font-body">{errors.location}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {step === 3 && (
            <div className="space-y-4 pb-4">
              <p className="text-sm text-muted-foreground font-body">أضف صوراً لإعلانك (اختياري)</p>

              {photosAdded ? (
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-square rounded-2xl bg-muted flex items-center justify-center relative overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                        <Check size={24} className="text-primary" />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => setPhotosAdded(false)}
                    className="aspect-square rounded-2xl border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setPhotosAdded(true)}
                  className="w-full aspect-video rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:text-primary transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                    <Upload size={24} />
                  </div>
                  <div className="text-center">
                    <p className="font-display font-semibold text-sm">اضغط لإضافة صور</p>
                    <p className="text-xs mt-0.5">JPG, PNG حتى 10MB</p>
                  </div>
                </button>
              )}
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4 pb-4">
              <p className="text-sm text-muted-foreground font-body">راجع تفاصيل إعلانك قبل النشر</p>

              <div className="bg-muted/50 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {filteredCats.find((c) => c.id === selectedCategory)?.icon}
                  </span>
                  <span className="font-body text-sm text-muted-foreground">
                    {filteredCats.find((c) => c.id === selectedCategory)?.label}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <p className="font-display font-semibold text-foreground">{formData.title || "—"}</p>
                {formData.description && (
                  <p className="text-sm font-body text-muted-foreground line-clamp-3">{formData.description}</p>
                )}
                <div className="flex items-center justify-between">
                  <span className="font-price font-bold text-lg text-amber-500">
                    {Number(formData.price || 0).toLocaleString("ar-SA")} ر.س
                  </span>
                  <span className="text-sm font-body text-muted-foreground">{formData.location}</span>
                </div>
                {photosAdded && (
                  <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400">
                    <Check size={14} />
                    <span className="text-xs font-body">3 صور مضافة</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 pt-3 pb-6 border-t border-border flex-shrink-0" dir="rtl">
          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep((s) => (s - 1) as Step)}
                className="h-12 px-5 rounded-2xl bg-muted text-foreground font-body font-medium flex items-center gap-1.5 hover:bg-muted/80 transition-colors"
              >
                <ChevronRight size={16} />
                السابق
              </button>
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                disabled={step === 1 && !selectedCategory}
                className="flex-1 h-12 rounded-2xl bg-primary text-primary-foreground font-body font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {step === 3 && !photosAdded ? "تخطي" : "التالي"}
                <ChevronRight size={16} className="rotate-180" />
              </button>
            ) : (
              <button
                onClick={handlePublish}
                disabled={submitting}
                className="flex-1 h-12 rounded-2xl bg-primary text-primary-foreground font-display font-bold flex items-center justify-center gap-2 hover:bg-primary/90 disabled:opacity-70 transition-colors"
              >
                {submitting ? (
                  <div className="w-5 h-5 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                ) : (
                  <>
                    <Plus size={18} />
                    نشر الإعلان
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
