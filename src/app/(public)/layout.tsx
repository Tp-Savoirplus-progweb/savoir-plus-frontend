import { EntetePublic } from "@/components/gabarit/EntetePublic";
import { PiedDePage } from "@/components/gabarit/PiedDePage";

/** Gabarit des pages ouvertes à tous, sans compte. */
export default function GabaritPublic({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <EntetePublic />
      <main className="flex-1">{children}</main>
      <PiedDePage />
    </div>
  );
}
