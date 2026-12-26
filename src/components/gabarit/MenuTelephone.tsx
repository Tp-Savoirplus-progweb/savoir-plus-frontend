"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTextes } from "@/langues/client";
import { estActif, liensEleve, ongletActif } from "./navigation";

/** Menu fixé en bas de l'écran, visible uniquement sur téléphone. */
export function MenuTelephone() {
  const chemin = usePathname();
  const t = useTextes();
  // La page d'abonnement n'a pas de menu du bas sur les maquettes.
  if (estActif(chemin, "/abonnement")) return null;

  return (
    <nav
      aria-label={t.menu.principal}
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-ligne bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {liensEleve.map(({ href, cle, Icone }) => {
        const actif = ongletActif(chemin, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={actif ? "page" : undefined}
            className={`flex h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 border-t-[3px] text-[11.5px] tracking-tight max-[340px]:text-[10px] ${
              actif ? "border-bleu font-bold text-bleu" : "border-transparent text-discret"
            }`}
          >
            <Icone size={21} strokeWidth={actif ? 2.4 : 1.9} aria-hidden="true" />
            {t.menu[cle]}
          </Link>
        );
      })}
    </nav>
  );
}
