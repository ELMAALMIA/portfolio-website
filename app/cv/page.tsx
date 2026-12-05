import type { Metadata } from "next";
import { CvSheet } from "@/components/cv-sheet";
import "./cv.css";

export const metadata: Metadata = {
  title: "CV — Ayoub El Maalmi, Software Engineer",
  description: "Curriculum vitae of Ayoub El Maalmi, Software Engineer (Java, Spring Boot, Angular), in English and French.",
  alternates: { canonical: "/cv" }
};

export default function CvPage() {
  return (
    <main id="main-content">
      <CvSheet />
    </main>
  );
}
