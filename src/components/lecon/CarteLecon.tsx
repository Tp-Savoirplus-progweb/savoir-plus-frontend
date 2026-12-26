import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BadgeAbonnes } from "@/components/ui/BadgeAbonnes";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { enMinutes } from "@/lib/format";
import { matieres } from "@/lib/matieres";
import type { Lecon } from "@/lib/types";
import { Figure } from "./Figure";

type Props = { lecon: Lecon; detail: string };

/** Carte verticale : grand dessin, puis matière et titre. */
export function CarteLecon({ lecon, detail }: Props) {
  return (
    <Link href={`/lecons/${lecon.id}`} className="carte carte-cliquable flex h-full flex-col">
      <span className={`relative block pb-2 ${matieres[lecon.matiere].fond}`}>
        <Figure nom={lecon.figure} className="aspect-[2.25]" />
        <span className="absolute bottom-2 right-2 rounded-md bg-marine px-2 py-0.5 text-[13px] font-semibold text-white">
          {enMinutes(lecon.duree)}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-4 md:p-5">
        <span className="flex min-h-6 flex-wrap items-center justify-between gap-1.5">
          <EtiquetteMatiere matiere={lecon.matiere} />
          {lecon.abonnes && <BadgeAbonnes />}
        </span>
        <span className="mb-1 mt-1.5 block font-bold leading-snug tracking-tight md:text-lg">
          {lecon.titre}
        </span>
        <span className="block text-sm text-discret">{detail}</span>
      </span>
    </Link>
  );
}

/** Ligne d'une liste : petit dessin à gauche, texte à droite. */
export function LigneLecon({ lecon, detail }: Props) {
  return (
    <Link href={`/lecons/${lecon.id}`} className="group flex items-center gap-3.5 py-4 md:gap-5">
      <Figure
        nom={lecon.figure}
        mini
        className={`h-16 w-20 shrink-0 rounded-xl md:h-24 md:w-36 ${matieres[lecon.matiere].fond}`}
      />
      <span className="block min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <EtiquetteMatiere matiere={lecon.matiere} />
          {lecon.abonnes && <BadgeAbonnes />}
        </span>
        <span className="mt-1 block font-bold leading-snug tracking-tight group-hover:text-bleu md:text-lg">
          {lecon.titre}
        </span>
        <span className="mt-0.5 block text-sm text-discret">
          {enMinutes(lecon.duree)} · {detail}
        </span>
      </span>
      <ChevronRight size={20} aria-hidden="true" className="hidden shrink-0 text-bleu md:block" />
    </Link>
  );
}
