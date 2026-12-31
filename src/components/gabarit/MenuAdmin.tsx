"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Play,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/gabarit/Logo";
import { estActif } from "@/components/gabarit/navigation";
import { ChoixLangue } from "@/components/ui/ChoixLangue";
import { useTextes } from "@/langues/client";

export function MenuAdmin() {
  const chemin = usePathname();
  const t = useTextes();
  const [ouvert, setOuvert] = useState(false);

  const liens = [
    { href: "/admin", libelle: t.admin.menu.tableauDeBord, Icone: LayoutDashboard, exact: true },
    { href: "/admin/taxonomie", libelle: t.admin.menu.taxonomie, Icone: FolderTree },
    { href: "/admin/lecons", libelle: t.admin.menu.lecons, Icone: Play },
    { href: "/admin/utilisateurs", libelle: t.admin.menu.utilisateurs, Icone: Users },
    { href: "/admin/abonnements", libelle: t.admin.menu.abonnements, Icone: CreditCard },
    { href: "/admin/commentaires", libelle: t.admin.menu.commentaires, Icone: MessageSquare },
  ];

  const contenuMenu = (
    <div className="flex h-full flex-col bg-marine px-3.5 py-5 text-marine-clair">
      <div className="flex items-center justify-between px-2 pb-6">
        <div className="flex items-center gap-2">
          <Logo href="/admin" clair />
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white">
            {t.admin.titre}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOuvert(false)}
          aria-label={t.menu.fermer}
          className="rounded-lg p-1.5 text-marine-clair hover:bg-white/10 md:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label={t.menu.principal} className="flex-1 space-y-1">
        {liens.map(({ href, libelle, Icone, exact }) => {
          const actif = exact ? chemin === href : estActif(chemin, href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOuvert(false)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                actif
                  ? "bg-bleu font-semibold text-white"
                  : "text-marine-clair hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icone className="h-4 w-4 shrink-0" />
              <span>{libelle}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
        <ChoixLangue surMarine />
        <Link
          href="/accueil"
          onClick={() => setOuvert(false)}
          className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-marine-clair hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>{t.admin.menu.retourSite}</span>
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Barre du haut sur téléphone */}
      <header className="flex items-center justify-between border-b border-ligne bg-marine px-4 py-3 text-white md:hidden">
        <div className="flex items-center gap-2">
          <Logo href="/admin" clair />
          <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
            {t.admin.titre}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOuvert(true)}
          aria-label={t.menu.ouvrir}
          className="rounded-lg p-2 text-marine-clair hover:bg-white/10"
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Menu latéral fixe sur ordinateur */}
      <aside className="hidden w-64 shrink-0 md:block">{contenuMenu}</aside>

      {/* Tiroir mobile */}
      {ouvert && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-72 max-w-[85vw]">{contenuMenu}</div>
          <button
            type="button"
            aria-label={t.menu.fermer}
            onClick={() => setOuvert(false)}
            className="flex-1 bg-marine/60"
          />
        </div>
      )}
    </>
  );
}

