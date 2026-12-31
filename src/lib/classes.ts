/**
 * Classes connues du dépôt de démonstration (feature/donnees-demo).
 * Le back-end ne stocke pas le pays/le système/le cycle : seul `classId` y figure.
 */
export const CLASSE_VERS_ID: Record<string, number> = {
  "3e": 1,
  "4e": 2,
};

/** Classes proposées dans le formulaire d'inscription et dans le profil. */
export const CLASSES_DEMO = [
  { nom: "3e", id: 1 },
  { nom: "4e", id: 2 },
] as const;

/** Libellé « 3e » à partir de classId. Le catalogue (M5) pourra fournir ce mapping. */
export function nomClasseParId(classId: number | null): string | null {
  if (classId == null) return null;
  const entree = CLASSES_DEMO.find((c) => c.id === classId);
  return entree?.nom ?? null;
}
