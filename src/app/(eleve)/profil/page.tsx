import { ChoixLangue } from "@/components/ui/ChoixLangue";
import { PageEnCours } from "@/components/ui/PageEnCours";
import { lireTextes, titreDePage } from "@/langues/serveur";

export const generateMetadata = titreDePage("profil");

export default async function Page() {
  const t = await lireTextes();
  return (
    <>
      <PageEnCours page="profil" />
      {/* Bloc prêt à être repris dans la vraie page de profil. */}
      <section className="carte mt-6 max-w-md p-4">
        <h2 className="mb-3 font-bold">{t.commun.langue}</h2>
        <ChoixLangue />
      </section>
    </>
  );
}
