import { titreDePage } from "@/langues/serveur";
import { RechercheLecons } from "./RechercheLecons";

export const generateMetadata = titreDePage("recherche");

export default function Page() {
  return <RechercheLecons />;
}
