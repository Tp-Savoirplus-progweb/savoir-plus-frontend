import { PageEnCours } from "@/components/ui/PageEnCours";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("abonnement");

export default function Page() {
  return <PageEnCours page="abonnement" />;
}
