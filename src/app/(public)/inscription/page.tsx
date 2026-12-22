import { BoutonGoogle } from "@/components/ui/BoutonGoogle";
import { PageEnCours } from "@/components/ui/PageEnCours";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("inscription");

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <PageEnCours page="inscription" />
      {/* Bouton prêt à être repris sous le vrai formulaire. */}
      <div className="mt-6">
        <BoutonGoogle />
      </div>
    </div>
  );
}
