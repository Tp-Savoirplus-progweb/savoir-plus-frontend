"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Star } from "lucide-react";
import { Figure } from "@/components/lecon/Figure";
import { SelecteurPays } from "@/components/ui/SelecteurPays";
import { TitreSection } from "@/components/ui/TitreSection";
import { useLangue, useTextes } from "@/langues/client";
import { chapitres3e, eleveFictif, taxonomie } from "@/lib/donnees-fictives";
import { nomDuPays } from "@/lib/format";
import { matieres } from "@/lib/matieres";
import type { CleCycle, CodeMatiere } from "@/lib/types";

/** Choix du système, du cycle et de la classe, puis liste des matières et chapitres. */
export function ExplorateurCatalogue({ matiereOuverte }: { matiereOuverte: CodeMatiere }) {
  const t = useTextes();
  const langue = useLangue();
  const pays = taxonomie[0];
  const [nomSysteme, setNomSysteme] = useState("Francophone");
  const [cleCycle, setCleCycle] = useState<CleCycle>("premier");
  const [classe, setClasse] = useState(eleveFictif.classe);

  const systeme = pays.systemes.find((s) => s.nom === nomSysteme) ?? pays.systemes[0];
  const cycle = systeme.cycles.find((c) => c.cle === cleCycle) ?? systeme.cycles[0];

  // Changer un niveau remet les niveaux suivants sur leur premier choix.
  function choisirSysteme(nom: string) {
    if (nom === nomSysteme) return;
    const nouveau = pays.systemes.find((s) => s.nom === nom)!;
    setNomSysteme(nom);
    setCleCycle(nouveau.cycles[0].cle);
    setClasse(nouveau.cycles[0].classes[0]);
  }
  function choisirCycle(cle: CleCycle) {
    if (cle === cleCycle) return;
    setCleCycle(cle);
    setClasse(systeme.cycles.find((c) => c.cle === cle)!.classes[0]);
  }

  // Seule la 3e a des chapitres fictifs pour le moment.
  const chapitres = classe === "3e" ? chapitres3e : [];
  const codes = [...new Set(chapitres.map((c) => c.matiere))];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr] lg:gap-12 lg:items-start">
      <div className="carte grid gap-4 p-4 md:p-5 lg:sticky lg:top-28 lg:gap-5">
        <label className="grid gap-2 text-sm font-semibold">
          {t.menu.pays}
          <SelecteurPays large />
        </label>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t.catalogue.systeme}</legend>
          <div className="flex rounded-xl bg-fond p-1">
            {pays.systemes.map(({ nom }) => (
              <button
                key={nom}
                type="button"
                aria-pressed={nom === systeme.nom}
                onClick={() => choisirSysteme(nom)}
                className={`h-10 flex-1 rounded-lg text-sm ${
                  nom === systeme.nom
                    ? "bg-bleu font-semibold text-white"
                    : "font-medium text-discret hover:text-bleu"
                }`}
              >
                {nom}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t.catalogue.cycle}</legend>
          <div className="flex flex-wrap gap-2">
            {systeme.cycles.map(({ cle }) => (
              <Pastille key={cle} choisie={cle === cycle.cle} onClick={() => choisirCycle(cle)}>
                {t.catalogue.cycles[cle]}
              </Pastille>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-semibold">{t.catalogue.classe}</legend>
          <div className="flex flex-wrap gap-2">
            {cycle.classes.map((nom) => (
              <Pastille key={nom} choisie={nom === classe} onClick={() => setClasse(nom)}>
                {nom === eleveFictif.classe ? (
                  <>
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    {nom} · {t.catalogue.taClasse}
                  </>
                ) : (
                  nom
                )}
              </Pastille>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="min-w-0">
        <p className="mb-5 text-[13px] text-discret">
          {nomDuPays(pays.pays, langue)} › {systeme.nom} › {t.catalogue.cycles[cycle.cle]} ›{" "}
          <strong className="text-bleu">{classe}</strong>
        </p>
        <TitreSection>{t.catalogue.matieresDe(classe, systeme.nom === "Francophone")}</TitreSection>

        {codes.length === 0 && <p className="carte p-5 text-discret">{t.catalogue.vide}</p>}

        <div className="grid gap-3">
          {codes.map((code) => {
            const liste = chapitres.filter((c) => c.matiere === code);
            return (
              <details key={code} open={code === matiereOuverte} className="carte group">
                <summary className="flex cursor-pointer list-none items-center focus-visible:-outline-offset-4 gap-2.5 p-3 hover:bg-bleu-pale/50 [&::-webkit-details-marker]:hidden">
                  <Figure
                    nom={matieres[code].figure}
                    mini
                    className={`h-12 w-[58px] shrink-0 rounded-lg md:h-[74px] md:w-32 md:rounded-xl ${matieres[code].fond}`}
                  />
                  <span className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between">
                    <span className="block font-bold tracking-tight md:text-xl">
                      {matieres[code].nom}
                    </span>
                    <span className="block text-[13px] font-medium text-discret md:text-sm">
                      {t.commun.chapitres(liste.length)}
                    </span>
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-bleu group-open:rotate-180"
                  />
                </summary>
                <ul className="border-t border-ligne">
                  {liste.map((chapitre) => (
                    <li key={chapitre.id} className="border-b border-ligne last:border-0">
                      <Link
                        href={`/chapitres/${chapitre.id}`}
                        className="flex min-h-14 items-center focus-visible:-outline-offset-4 gap-3 px-4 py-3 text-[15px] font-medium md:px-5 hover:bg-bleu-pale/50"
                      >
                        <span className="min-w-0">
                          {t.catalogue.chapitre(chapitre.numero, chapitre.titre)}
                        </span>
                        <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[13px] text-discret md:text-sm">
                          {t.commun.lecons(chapitre.lecons.length)}
                          <ChevronRight size={18} aria-hidden="true" className="text-bleu" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}

type PropsPastille = { choisie: boolean; onClick: () => void; children: React.ReactNode };

function Pastille({ choisie, onClick, children }: PropsPastille) {
  return (
    <button
      type="button"
      aria-pressed={choisie}
      onClick={onClick}
      className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 max-[340px]:px-2 text-sm ${
        choisie
          ? "border-bleu bg-bleu font-semibold text-white"
          : "border-ligne bg-white font-medium text-discret hover:border-bleu"
      }`}
    >
      {children}
    </button>
  );
}
