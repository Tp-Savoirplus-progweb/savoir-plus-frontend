import { useTextes } from "@/langues/client";

/** Ce qu'on affiche à la place d'un chiffre ou d'une liste : chargement, ou service en panne. */
export function EtatPartie({
  chargement,
  reessayer,
}: {
  chargement: boolean;
  reessayer: () => void;
}) {
  const t = useTextes();
  if (chargement) {
    return <p className="py-2 text-sm text-discret">{t.tableauDeBord.chargement}</p>;
  }
  return (
    <div className="py-1">
      <p className="font-semibold text-erreur">{t.tableauDeBord.indisponible}</p>
      <button
        type="button"
        onClick={reessayer}
        className="mt-2 h-10 rounded-lg border border-bleu px-3 text-sm font-semibold text-bleu"
      >
        {t.tableauDeBord.reessayer}
      </button>
    </div>
  );
}
