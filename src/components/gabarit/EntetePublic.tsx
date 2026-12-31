"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ChoixLangue } from "@/components/ui/ChoixLangue";
import { LienBouton } from "@/components/ui/LienBouton";
import { SelecteurPays } from "@/components/ui/SelecteurPays";
import { useTextes } from "@/langues/client";
import { Logo } from "./Logo";

const liens = [
  { href: "/catalogue", cle: "catalogue" },
  { href: "/#comment-ca-marche", cle: "commentCaMarche" },
  { href: "/#abonnement", cle: "abonnement" },
] as const;

/** Barre du haut des pages publiques, avec un menu dépliable sur téléphone. */
export function EntetePublic() {
  const [ouvert, setOuvert] = useState(false);
  const t = useTextes();
  const boutonMenu = useRef<HTMLButtonElement>(null);
  const fermer = () => setOuvert(false);

  function toucheClavier(e: React.KeyboardEvent) {
    if (e.key !== "Escape" || !ouvert) return;
    fermer();
    boutonMenu.current?.focus();
  }

  // Au clavier, le menu se ferme quand on passe au contenu de la page.
  function focusSorti(e: React.FocusEvent) {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) fermer();
  }

  return (
    <header
      className="sticky top-0 z-20 border-b border-ligne bg-white"
      onKeyDown={toucheClavier}
      onBlur={focusSorti}
    >
      <div className="mx-auto flex h-16 max-w-[1264px] items-center gap-2 px-4 sm:gap-4 md:px-8 lg:h-20 lg:gap-8">
        <Logo />
        <nav aria-label={t.menu.principal} className="hidden gap-6 xl:flex">
          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              className="text-[15px] font-medium hover:text-bleu"
            >
              {t.menu[lien.cle]}
            </Link>
          ))}
        </nav>
        {/* Sur téléphone, le pays prend moins de place (sans drapeau) pour laisser « FR | EN ». */}
        <div className="ml-auto flex items-center gap-1 max-sm:[&>span]:min-w-0 max-sm:[&>span>svg:first-child]:hidden max-sm:[&_select]:pl-2 max-sm:[&_select]:pr-5 max-sm:[&>span>svg:last-child]:right-1">
          <ChoixLangue compact />
          <SelecteurPays />
        </div>
        <div className="hidden gap-3 xl:flex">
          <LienBouton href="/connexion" variante="contour">
            {t.menu.seConnecter}
          </LienBouton>
          <LienBouton href="/inscription">{t.menu.creerCompte}</LienBouton>
        </div>
        <button
          ref={boutonMenu}
          type="button"
          className="-mx-2 grid size-11 place-items-center xl:hidden"
          aria-expanded={ouvert}
          aria-controls="menu-public"
          aria-label={ouvert ? t.menu.fermer : t.menu.ouvrir}
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {ouvert && (
        <nav
          id="menu-public"
          aria-label={t.menu.principal}
          className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-y border-ligne bg-white px-4 py-3 xl:hidden"
        >
          {liens.map((lien) => (
            <Link key={lien.href} href={lien.href} onClick={fermer} className="py-3">
              {t.menu[lien.cle]}
            </Link>
          ))}
          <div className="mt-2 grid gap-3" onClick={fermer}>
            <LienBouton href="/connexion" variante="contour">
              {t.menu.seConnecter}
            </LienBouton>
            <LienBouton href="/inscription">{t.menu.creerCompte}</LienBouton>
          </div>
        </nav>
      )}
    </header>
  );
}
