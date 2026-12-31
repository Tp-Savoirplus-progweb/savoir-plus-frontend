"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Bell, Search } from "lucide-react";
import { useTextes } from "@/langues/client";
import { eleveFictif } from "@/lib/donnees-fictives";
import { useNotifications } from "@/lib/notifications";
import { Logo } from "./Logo";
import { estActif, liensEleve, ongletActif, titresTelephone } from "./navigation";

/** Barre du haut de l'espace élève. Les liens y apparaissent à partir de la tablette. */
export function EnteteEleve() {
  const chemin = usePathname();
  const t = useTextes();
  // Sur téléphone, chaque page affiche son titre à la place du logo.
  const page = titresTelephone.find(({ href }) => estActif(chemin, href));
  // À remplacer par le vrai compte quand la connexion sera prête.
  const eleve = eleveFictif;
  const initiales = (eleve.prenom[0] + eleve.nom[0]).toUpperCase();
  // Nombre inconnu (pas connecté, ou erreur) : la cloche n'affiche rien.
  const nonLues = useNotifications().nonLues ?? 0;

  return (
    <header className="sticky top-0 z-20 border-b border-ligne bg-white">
      <div className="mx-auto flex h-16 max-w-[1264px] items-center gap-4 px-4 md:px-8 lg:h-20">
        {page && (
          <div className="flex items-center gap-1 md:hidden">
            {page.retour && (
              <Link
                href={page.retour}
                aria-label={t.commun.retour}
                className="-ml-3 grid size-11 place-items-center"
              >
                <ArrowLeft size={21} aria-hidden="true" />
              </Link>
            )}
            <p className="text-xl font-bold tracking-tight">{t.titres[page.cle]}</p>
          </div>
        )}
        <div className={page ? "hidden md:block" : ""}>
          <Logo href="/accueil" />
        </div>

        <nav aria-label={t.menu.principal} className="mx-auto hidden h-full gap-5 md:flex lg:gap-8">
          {liensEleve.map(({ href, cle, Icone }) => {
            const actif = ongletActif(chemin, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={actif ? "page" : undefined}
                className={`flex h-full items-center gap-1.5 border-b-[3px] pt-[3px] text-[15px] ${
                  actif
                    ? "border-bleu font-bold text-bleu"
                    : "border-transparent font-medium text-discret hover:text-bleu"
                }`}
              >
                <Icone size={20} aria-hidden="true" className="hidden lg:block" />
                {t.menu[cle]}
              </Link>
            );
          })}
        </nav>

        {page?.recherche && (
          <Link
            href="/recherche"
            aria-label={t.menu.rechercher}
            className="-mr-3 ml-auto grid size-11 place-items-center md:hidden"
          >
            <Search size={21} aria-hidden="true" />
          </Link>
        )}
        <div className={`ml-auto items-center gap-1 md:ml-0 ${page ? "hidden md:flex" : "flex"}`}>
          <Link
            href="/notifications"
            aria-label={t.menu.notifications(nonLues)}
            className="relative grid size-11 place-items-center"
          >
            <Bell size={21} aria-hidden="true" />
            {nonLues > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-0.5 top-0.5 min-w-[18px] rounded-full bg-abonne px-1 text-center text-xs font-bold leading-[18px]"
              >
                {nonLues}
              </span>
            )}
          </Link>
          <Link
            href="/profil"
            aria-label={t.menu.monProfil}
            className="grid size-11 place-items-center"
          >
            <span className="grid size-10 place-items-center rounded-full bg-bleu-pale text-sm font-bold text-bleu">
              {initiales}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
