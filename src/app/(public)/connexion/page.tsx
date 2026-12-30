import { BoutonGoogle } from "@/components/ui/BoutonGoogle";
import { ConnexionForm } from "./ConnexionForm";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("connexion");

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <ConnexionForm />
      <div className="mt-6">
        <BoutonGoogle />
      </div>
    </div>
  );
}
