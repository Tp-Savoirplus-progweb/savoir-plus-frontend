import Link from "next/link";

type Props = { href?: string; clair?: boolean };

/** Livre ouvert et nom du site. « clair » sert sur fond marine. */
export function Logo({ href = "/", clair = false }: Props) {
  const couleur = clair ? "text-white" : "text-bleu";
  return (
    <Link
      href={href}
      className={`flex items-center gap-2 text-[1.45rem] font-extrabold leading-none tracking-[-0.055em] ${
        clair ? "text-white" : "text-marine"
      }`}
    >
      <svg viewBox="0 0 40 36" aria-hidden="true" className={`h-8 w-9 ${couleur}`}>
        <path
          fill="currentColor"
          d="M2 8q7-1 17 5v21Q10 29 2 30Q0 30 0 28V10Q0 8 2 8M38 8q-7-1-17 5v21q9-5 17-4q2 0 2-2V10q0-2-2-2"
        />
        <path
          fill="currentColor"
          className={clair ? "stroke-marine" : "stroke-white"}
          strokeWidth="1.7"
          strokeLinejoin="round"
          d="M20 32Q14 25 5 25V2Q13 2 20 9Q27 2 35 2V25Q26 25 20 32M20 9V32"
        />
      </svg>
      <span>
        Savoir<span className={couleur}>+</span>
      </span>
    </Link>
  );
}
