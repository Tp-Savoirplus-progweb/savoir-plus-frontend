import { LienBouton } from "@/components/ui/LienBouton";
import { lireTextes } from "@/langues/serveur";

export default async function PageIntrouvable() {
  const t = (await lireTextes()).introuvable;
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-extrabold">{t.titre}</h1>
      <p className="text-discret">{t.texte}</p>
      <LienBouton href="/">{t.retour}</LienBouton>
    </main>
  );
}
