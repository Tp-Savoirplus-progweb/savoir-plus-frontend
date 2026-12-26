import Image from "next/image";

type Props = {
  nom: string;
  className?: string;
  /** Version simplifiée du dessin, pour les petites vignettes. */
  mini?: boolean;
  /** Le dessin va jusqu'aux bords, sans marge. */
  bordABord?: boolean;
  prioritaire?: boolean;
};

/**
 * Dessin d'une leçon, pris dans public/figures (nom.svg et nom-mini.svg).
 * Le titre est toujours écrit à côté : le dessin est donc ignoré par les lecteurs d'écran.
 */
export function Figure({
  nom,
  className = "",
  mini = false,
  bordABord = false,
  prioritaire = false,
}: Props) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <Image
        src={`/figures/${nom}${mini ? "-mini" : ""}.svg`}
        alt=""
        fill
        unoptimized
        loading={prioritaire ? "eager" : "lazy"}
        className={`object-contain ${bordABord ? "" : "p-2"}`}
      />
    </span>
  );
}
