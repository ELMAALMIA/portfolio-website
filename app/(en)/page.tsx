import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { homeAlternates } from "@/lib/site-metadata";

export const metadata: Metadata = { alternates: homeAlternates("en") };

export default function EnglishHome() {
  return <HomePage />;
}
