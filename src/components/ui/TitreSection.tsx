"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTextes } from "@/langues/client";

type Props = {
  children: string;
  /** Adresse du lien « Tout voir », s'il y en a un. */
  toutVoir?: string;
  grand?: boolean;
};

/** Titre de section, avec un lien « Tout voir » si besoin. */
export function TitreSection({ children, toutVoir, grand = false }: Props) {
  const t = useTextes();
  return (
    <div className={`flex items-center justify-between gap-3 ${grand ? "mb-6 md:mb-8" : "mb-3"}`}>
      <h2
        className={`font-bold tracking-[-0.035em] ${
          grand ? "text-2xl md:text-[2.1rem]" : "text-xl md:text-[1.65rem]"
        }`}
      >
        {children}
      </h2>
      {toutVoir && (
        <Link
          href={toutVoir}
          aria-label={t.commun.toutVoirDe(children)}
          className="flex shrink-0 items-center gap-1 py-2 text-sm font-semibold text-bleu hover:underline"
        >
          {t.commun.toutVoir}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
