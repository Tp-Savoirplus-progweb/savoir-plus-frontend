import { BoutonGoogle } from "@/components/ui/BoutonGoogle";
import { InscriptionForm } from "./InscriptionForm";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("inscription");

export default function Page() {
  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <InscriptionForm />
      <div className="mt-6">
        <BoutonGoogle />
      </div>
    </div>
  );
}
