"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle, X } from "lucide-react";

interface SnackbarProps {
  message: string;
  open: boolean;
  onClose: () => void;
  type?: "success" | "info";
}

export default function Snackbar({ message, open, onClose, type = "success" }: SnackbarProps) {
  useEffect(() => {
    if (open) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-0 left-0 z-50 flex justify-center px-4 pointer-events-none">
      <div
        className="animate-fade-up flex items-center gap-3 bg-foreground text-background px-4 py-3 rounded-2xl shadow-xl max-w-sm w-full pointer-events-auto"
        dir="rtl"
      >
        {type === "success" && (
          <CheckCircle size={18} className="text-green-400 flex-shrink-0" />
        )}
        <span className="flex-1 text-sm font-body font-medium">{message}</span>
        <button onClick={onClose} className="text-background/60 hover:text-background flex-shrink-0">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
