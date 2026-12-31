"use client";

import { Fragment } from "react";
import { changerLangue } from "@/langues/actions";
import { useLangue, useTextes } from "@/langues/client";

const langues = [
  { code: "fr", nom: "Français", court: "FR" },
  { code: "en", nom: "English", court: "EN" },
];

type Props = {
  surMarine?: boolean;
  /** Version courte « FR | EN », pour la barre du haut. */
  compact?: boolean;
};

/** Deux boutons, Français et English. À placer où l'on veut (profil, barre du haut…). */
export function ChoixLangue({ surMarine = false, compact = false }: Props) {
  const actuelle = useLangue();
  const t = useTextes();

  return (
    <form
      action={changerLangue}
      role="group"
      aria-label={t.commun.langue}
      className={
        compact
          ? "flex items-center"
          : `flex rounded-xl p-1 ${surMarine ? "bg-white/10" : "bg-fond"}`
      }
    >
      {langues.map(({ code, nom, court }, position) => (
        <Fragment key={code}>
          {compact && position > 0 && (
            <span aria-hidden="true" className="text-discret">
              |
            </span>
          )}
          <button
            name="langue"
            value={code}
            lang={code}
            aria-label={compact ? nom : undefined}
            aria-pressed={code === actuelle}
            className={
              compact
                ? `h-10 px-1 text-sm ${
                    code === actuelle ? "font-bold text-bleu underline" : "font-medium text-discret"
                  }`
                : `h-10 flex-1 rounded-lg px-4 text-sm ${
                    code === actuelle ? "bg-bleu font-semibold text-white" : "font-medium"
                  }`
            }
          >
            {compact ? court : nom}
          </button>
        </Fragment>
      ))}
    </form>
  );
}
