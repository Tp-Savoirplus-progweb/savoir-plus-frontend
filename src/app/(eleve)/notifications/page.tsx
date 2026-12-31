import { titreDePage } from "@/langues/serveur";
import { ListeNotifications } from "./ListeNotifications";

export const generateMetadata = titreDePage("notifications");

export default function Page() {
  return <ListeNotifications />;
}
