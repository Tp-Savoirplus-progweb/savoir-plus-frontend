"use client";

import { changerLangue } from "@/langues/actions";
import { useLangue, useTextes } from "@/langues/client";

const langues = [
  { code: "fr", nom: "Français" },
  { code: "en", nom: "English" },
];

/** Deux boutons, Français et English. À placer où l'on veut (profil, pied de page…). */
export function ChoixLangue({ surMarine = false }: { surMarine?: boolean }) {
  const actuelle = useLangue();
  const t = useTextes();

  return (
    <form
      action={changerLangue}
      role="group"
      aria-label={t.commun.langue}
      className={`flex rounded-xl p-1 ${surMarine ? "bg-white/10" : "bg-fond"}`}
    >
      {langues.map(({ code, nom }) => (
        <button
          key={code}
          name="langue"
          value={code}
          lang={code}
          aria-pressed={code === actuelle}
          className={`h-10 flex-1 rounded-lg px-4 text-sm ${
            code === actuelle ? "bg-bleu font-semibold text-white" : "font-medium"
          }`}
        >
          {nom}
        </button>
      ))}
    </form>
  );
}
