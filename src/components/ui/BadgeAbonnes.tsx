"use client";

import { Lock } from "lucide-react";
import { useTextes } from "@/langues/client";

export function BadgeAbonnes() {
  const t = useTextes();
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-abonne px-2 py-0.5 text-xs font-semibold text-marine">
      <Lock size={12} strokeWidth={2.6} aria-hidden="true" />
      {t.commun.abonnes}
    </span>
  );
}
