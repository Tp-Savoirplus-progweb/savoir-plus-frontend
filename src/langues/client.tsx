"use client";

import { createContext, useContext } from "react";
import { dictionnaires, langueParDefaut, type Langue } from ".";

const ContexteLangue = createContext<Langue>(langueParDefaut);

/** Placé dans le gabarit racine : donne la langue à tous les composants « use client ». */
export function FournisseurLangue({
  langue,
  children,
}: {
  langue: Langue;
  children: React.ReactNode;
}) {
  return <ContexteLangue value={langue}>{children}</ContexteLangue>;
}

export function useLangue() {
  return useContext(ContexteLangue);
}

/** Textes à utiliser dans un composant « use client » : const t = useTextes(); */
export function useTextes() {
  return dictionnaires[useLangue()];
}
