import { RootShell } from "@/components/root-shell";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata("fr");

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
