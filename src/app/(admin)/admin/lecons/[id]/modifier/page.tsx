"use client";

import { use, useEffect, useState } from "react";
import { useTextes } from "@/langues/client";
import { catalogueApi, type LeconAdminDto } from "@/lib/catalogue-api";
import { ErreurApi } from "@/lib/api";
import { FormulaireLecon } from "../../FormulaireLecon";

export default function PageModifierLecon({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const t = useTextes();
  const [lecon, setLecon] = useState<LeconAdminDto | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    catalogueApi
      .lireLeconAdmin(Number(id))
      .then(setLecon)
      .catch((e) => setErreur(e instanceof ErreurApi ? e.message : "Leçon introuvable"));
  }, [id]);

  if (erreur) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
        {erreur}
      </div>
    );
  }
  if (!lecon) {
    return <div className="p-8 text-sm text-discret">{t.admin.actions.chargement}</div>;
  }
  return <FormulaireLecon leconInitiale={lecon} />;
}

