"use client";

import { ChevronDown } from "lucide-react";
import { useLangue, useTextes } from "@/langues/client";
import { taxonomie } from "@/lib/donnees-fictives";
import { nomDuPays } from "@/lib/format";

/** Liste des pays. Il n'y en a qu'un pour l'instant ; les autres viendront de l'API. */
export function SelecteurPays({ large = false }: { large?: boolean }) {
  const langue = useLangue();
  const t = useTextes();
  return (
    <span
      className={`relative flex items-center bg-white ${
        large
          ? "h-12 rounded-xl border border-ligne"
          : "h-10 min-w-40 max-[350px]:min-w-32 rounded-full"
      }`}
    >
      <svg
        viewBox="0 0 30 20"
        className="absolute left-3 h-3.5 w-5 rounded-[2px]"
        aria-hidden="true"
      >
        <path fill="#007a5e" d="M0 0h10v20H0z" />
        <path fill="#ce1126" d="M10 0h10v20H10z" />
        <path
          fill="#fcd116"
          d="M20 0h10v20H20zM15 6l1 2.900h3l-2.400 1.800.9 2.900-2.500-1.800-2.500 1.800.9-2.900L11 8.900h3z"
        />
      </svg>
      <select
        aria-label={t.menu.pays}
        className="h-full w-full cursor-pointer appearance-none rounded-[inherit] bg-transparent pl-10 pr-9 max-[350px]:pr-6 text-sm font-medium text-texte"
      >
        {taxonomie.map(({ pays }) => (
          <option key={pays} value={pays}>
            {nomDuPays(pays, langue)}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 text-discret max-[350px]:right-1"
      />
    </span>
  );
}
