import Link from "next/link";
import { ChoixLangue } from "@/components/ui/ChoixLangue";
import { lireTextes } from "@/langues/serveur";
import { Logo } from "./Logo";

export async function PiedDePage() {
  const t = await lireTextes();
  return (
    <footer className="bg-marine text-sm text-marine-clair">
      <div className="mx-auto flex max-w-[1264px] flex-col gap-4 px-4 py-8 md:flex-row md:items-center md:gap-10 md:px-8">
        <Logo clair />
        <nav aria-label={t.pied.titre} className="-my-2 flex gap-6">
          <Link href="/catalogue" className="py-2 hover:text-white">
            {t.menu.catalogue}
          </Link>
          <Link href="/contact" className="py-2 hover:text-white">
            {t.pied.contact}
          </Link>
          <Link href="/mentions" className="py-2 hover:text-white">
            {t.pied.mentions}
          </Link>
        </nav>
        <p className="md:ml-auto">© 2026 Savoir+</p>
        <div className="self-start md:self-auto">
          <ChoixLangue surMarine />
        </div>
      </div>
    </footer>
  );
}
