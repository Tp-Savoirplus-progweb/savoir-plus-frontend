"use server";

import { cookies } from "next/headers";
import { cookieLangue, estLangue } from ".";

const unAn = 60 * 60 * 24 * 365;

/** Retient la langue choisie, puis Next.js réaffiche la page dans cette langue. */
export async function changerLangue(formulaire: FormData) {
  const langue = formulaire.get("langue");
  if (!estLangue(langue)) return;
  (await cookies()).set(cookieLangue, langue, { maxAge: unAn, sameSite: "lax", path: "/" });
}
