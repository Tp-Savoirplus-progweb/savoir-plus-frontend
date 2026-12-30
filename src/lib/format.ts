import type { Langue } from "@/langues";

/** 480 → « 8 min » */
export function enMinutes(secondes: number) {
  return `${Math.max(1, Math.round(secondes / 60))} min`;
}

/** 252 → « 4:12 » */
export function enMinutesSecondes(secondes: number) {
  return `${Math.floor(secondes / 60)}:${String(secondes % 60).padStart(2, "0")}`;
}

/** 5000 → « 5 000 FCFA » ou « 5,000 FCFA » (espaces insécables, pour ne pas couper le montant) */
export function enFrancs(montant: number, langue: Langue) {
  const nombre = montant.toLocaleString(langue === "fr" ? "fr-FR" : "en-GB");
  return `${nombre.replace(/\s/g, "\u00a0")}\u00a0FCFA`;
}

/** « CM » → « Cameroun » ou « Cameroon » */
export function nomDuPays(code: string, langue: Langue) {
  return new Intl.DisplayNames([langue], { type: "region" }).of(code) ?? code;
}

export function enDateCourte(iso: string, langue: Langue) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(langue === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
  }).format(date);
}

export function enDateHeure(iso: string, langue: Langue) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(langue === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
