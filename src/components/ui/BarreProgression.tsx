/** Barre de progression. valeur va de 0 à 100. */
export function BarreProgression({ valeur, libelle }: { valeur: number; libelle: string }) {
  return (
    <div
      role="progressbar"
      aria-label={libelle}
      aria-valuenow={valeur}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 overflow-hidden rounded-full bg-bleu-pale"
    >
      <div className="h-full rounded-full bg-bleu" style={{ width: `${valeur}%` }} />
    </div>
  );
}
