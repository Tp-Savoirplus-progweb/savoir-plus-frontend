import type { Textes } from "@/langues";
import { lireTextes } from "@/langues/serveur";

/** Contenu provisoire d'une page. À remplacer par la vraie page de la fonctionnalité. */
export async function PageEnCours({ page }: { page: keyof Textes["titres"] }) {
  const t = await lireTextes();
  return (
    <section>
      <h1 className="text-2xl font-extrabold">{t.titres[page]}</h1>
      <p className="mt-2 text-discret">{t.commun.enCours}</p>
    </section>
  );
}
