import { MenuAdmin } from "@/components/gabarit/MenuAdmin";

/** Gabarit de l'espace administrateur : barre latérale marine et zone de contenu. */
export default function GabaritAdmin({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-fond md:flex-row">
      <MenuAdmin />
      <main className="min-w-0 flex-1 px-4 py-6 md:px-8 md:py-7">{children}</main>
    </div>
  );
}

