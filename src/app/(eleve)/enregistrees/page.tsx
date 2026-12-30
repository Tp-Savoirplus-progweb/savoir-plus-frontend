import { ListeEnregistrees } from "./ListeEnregistrees";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("enregistrees");

export default function Page() {
  return <ListeEnregistrees />;
}
