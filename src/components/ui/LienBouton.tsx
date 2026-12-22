import Link from "next/link";

const variantes = {
  plein: "bg-bleu text-white hover:bg-marine",
  contour: "border-[1.5px] border-bleu bg-white text-bleu hover:bg-bleu-pale",
};

const tailles = {
  normal: "h-11 px-5 text-[15px]",
  grand: "h-12 px-6 text-base md:h-[54px]",
};

type Props = {
  href: string;
  variante?: keyof typeof variantes;
  taille?: keyof typeof tailles;
  children: React.ReactNode;
};

/** Un lien qui a l'apparence d'un bouton. */
export function LienBouton({ href, variante = "plein", taille = "normal", children }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-xl font-semibold transition-colors ${tailles[taille]} ${variantes[variante]}`}
    >
      {children}
    </Link>
  );
}
