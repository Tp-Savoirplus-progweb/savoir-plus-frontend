import { PageEnCours } from "@/components/ui/PageEnCours";
import { titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("contact");

export default function Page() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 md:px-8">
      <PageEnCours page="contact" />
    </div>
  );
}
