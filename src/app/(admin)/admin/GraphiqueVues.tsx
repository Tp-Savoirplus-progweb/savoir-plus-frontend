import { lireLangue, lireTextes } from "@/langues/serveur";
import type { StatistiquesAdmin } from "@/lib/types";

/** Hauteur de la plus grande barre, en pixels. */
const hauteurMax = 140;

/** Graphique en barres fait avec des <div> : la hauteur dépend du nombre de vues. */
export async function GraphiqueVues({ jours }: { jours: StatistiquesAdmin["vuesParJour"] }) {
  const t = await lireTextes();
  const locale = (await lireLangue()) === "en" ? "en-GB" : "fr-FR";
  // La plus grande valeur sert de référence (au moins 1, pour ne pas diviser par zéro).
  const maximum = Math.max(1, ...jours.map((j) => j.vues));

  return (
    <section className="carte p-4 md:p-5">
      <h2 className="mb-4 font-bold">{t.tableauDeBord.vues7Jours}</h2>
      <ul className="flex items-end gap-2 md:gap-4">
        {jours.map(({ date, vues }) => (
          <li key={date} className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <span className="text-xs font-semibold">{vues.toLocaleString(locale)}</span>
            <div
              aria-hidden="true"
              className="w-full max-w-12 rounded-t-md bg-bleu"
              style={{ height: (vues / maximum) * hauteurMax }}
            />
            <span className="text-xs text-discret">
              {/* « lun. » en français, « Mon » en anglais */}
              {new Date(date).toLocaleDateString(locale, { weekday: "short", timeZone: "UTC" })}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
