import type { Metadata } from "next";
import { lireTextes } from "@/langues/serveur";
import { LeconsClient } from "./LeconsClient";

export async function generateMetadata(): Promise<Metadata> {
  const t = await lireTextes();
  return { title: t.admin.lecons.titre };
}

export default function PageAdminLecons() {
  return <LeconsClient />;
}

