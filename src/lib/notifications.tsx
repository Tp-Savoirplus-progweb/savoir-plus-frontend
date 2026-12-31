"use client";

import { createContext, useContext, useState } from "react";
import { notificationsFictives } from "./donnees-fictives";
import type { Notification } from "./types";

type ValeurNotifications = {
  notifications: Notification[];
  /** Nombre de notifications pas encore lues. */
  nonLues: number;
  marquerLue: (id: number) => void;
  toutMarquerLu: () => void;
};

const ContexteNotifications = createContext<ValeurNotifications | null>(null);

/** Partage les notifications entre l'en-tête (la cloche) et la page Notifications. */
export function FournisseurNotifications({ children }: { children: React.ReactNode }) {
  // Données fictives : à remplacer par un appel à l'API quand le back-end existera.
  const [notifications, setNotifications] = useState(notificationsFictives);
  // Calculé à partir de la liste : la cloche est donc toujours à jour.
  const nonLues = notifications.filter((n) => !n.lue).length;

  function marquerLue(id: number) {
    setNotifications((liste) => liste.map((n) => (n.id === id ? { ...n, lue: true } : n)));
  }

  function toutMarquerLu() {
    setNotifications((liste) => liste.map((n) => ({ ...n, lue: true })));
  }

  return (
    <ContexteNotifications value={{ notifications, nonLues, marquerLue, toutMarquerLu }}>
      {children}
    </ContexteNotifications>
  );
}

/** À utiliser dans un composant « use client » : const { nonLues } = useNotifications(); */
export function useNotifications() {
  const contexte = useContext(ContexteNotifications);
  if (!contexte) {
    throw new Error("useNotifications doit être utilisé dans FournisseurNotifications");
  }
  return contexte;
}
