import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { homeAlternates } from "@/lib/site-metadata";

export const metadata: Metadata = { alternates: homeAlternates("fr") };

export default function FrenchHome() {
  return <HomePage />;
}
