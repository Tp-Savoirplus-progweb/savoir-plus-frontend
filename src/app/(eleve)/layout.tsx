import { EnteteEleve } from "@/components/gabarit/EnteteEleve";
import { MenuTelephone } from "@/components/gabarit/MenuTelephone";
import { PiedDePage } from "@/components/gabarit/PiedDePage";
import { FournisseurNotifications } from "@/lib/notifications";

/** Gabarit de l'espace élève : en-tête, contenu, menu du bas sur téléphone. */
export default function GabaritEleve({ children }: { children: React.ReactNode }) {
  return (
    <FournisseurNotifications>
      <div className="flex min-h-dvh flex-col">
        <EnteteEleve />
        <main className="mx-auto w-full max-w-[1264px] flex-1 px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-5 md:px-8 md:pb-16 md:pt-10">
          {children}
        </main>
        <div className="hidden md:block">
          <PiedDePage />
        </div>
        <MenuTelephone />
      </div>
    </FournisseurNotifications>
  );
}
