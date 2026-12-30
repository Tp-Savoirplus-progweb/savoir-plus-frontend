import { ProfilVue } from "./ProfilVue";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("profil");

export default function Page() {
  return <ProfilVue />;
}
