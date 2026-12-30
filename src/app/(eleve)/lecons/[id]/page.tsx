import { notFound } from "next/navigation";
import { InteractionsLecon } from "@/components/lecon/InteractionsLecon";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { lireTextes, titreDePage } from "@/langues/serveur";
import { chapitres3e } from "@/lib/donnees-fictives";
import { enMinutes } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };

export const generateMetadata = titreDePage("lecon");

export default async function PageLecon({ params }: Props) {
  const { id } = await params;
  const leconId = Number(id);
  const chapitre = chapitres3e.find((c) => c.lecons.some((l) => l.id === leconId));
  const lecon = chapitre?.lecons.find((l) => l.id === leconId);
  if (!lecon || !chapitre) notFound();
  const t = await lireTextes();

  return (
    <div className="mx-auto max-w-3xl">
      <EtiquetteMatiere matiere={lecon.matiere} />
      <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.035em] md:text-[2.1rem]">
        {lecon.titre}
      </h1>
      <p className="mt-1 text-sm text-discret">
        {t.catalogue.chapitre(chapitre.numero, chapitre.titre)} · {enMinutes(lecon.duree)}
      </p>
      <InteractionsLecon leconId={leconId} />
    </div>
  );
}
