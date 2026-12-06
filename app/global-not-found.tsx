/*
 * Page shown for any unknown address. The server cannot know the visitor's
 * language here, so it speaks both.
 */
import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

export const metadata: Metadata = {
  title: "404 — Page not found | Ayoub El Maalmi",
  description: "This page does not exist. Cette page n’existe pas.",
  icons: { icon: "/favicon.ico" }
};

const button = "rounded-lg px-5 py-2.5 text-sm font-semibold transition";

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${inter.variable} ${sora.variable}`}>
      <body className="grid-pattern bg-[hsl(222,47%,6%)] font-sans">
        <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
          <p className="font-heading text-7xl text-primary">404</p>
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-2xl text-white">Page not found</h1>
            <p className="font-heading text-lg text-slate-400" lang="fr">
              Page introuvable
            </p>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            This address leads nowhere. <span lang="fr">Cette adresse ne mène à aucune page.</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/" className={`${button} bg-primary text-primary-foreground hover:bg-primary-light`}>
              Back to the portfolio
            </a>
            <a href="/fr" lang="fr" className={`${button} border border-slate-700/60 bg-slate-900/40 text-slate-200 hover:border-primary/40`}>
              Retour au portfolio
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
