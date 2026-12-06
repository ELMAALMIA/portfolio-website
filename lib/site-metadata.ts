/* Titles and descriptions for search engines and link previews, one set per language. */
import type { Metadata } from "next";
import type { Locale } from "@/lib/types";

export const siteUrl = "https://ayoub.elmaalmi.com";

export const homePaths: Record<Locale, string> = { en: "/", fr: "/fr" };

/** Pages that exist once per language, each at its own address. */
export const localizedPages = {
  home: homePaths,
  javaForEveryone: { en: "/case-studies/java-for-everyone", fr: "/fr/case-studies/java-for-everyone" } as Record<Locale, string>
};

/** The same page in the other languages, when pathname is one of the localized pages. */
export const siblingsOf = (pathname: string): Record<Locale, string> | undefined =>
  Object.values(localizedPages).find((paths) => Object.values(paths).includes(pathname));

export const jobTitles: Record<Locale, string> = { en: "Software Engineer", fr: "Ingénieur Logiciel" };

const titles: Record<Locale, string> = {
  en: "Ayoub El Maalmi — Software Engineer | Java, Spring Boot, Angular",
  fr: "Ayoub El Maalmi — Ingénieur Logiciel | Java, Spring Boot, Angular"
};

export const descriptions: Record<Locale, string> = {
  en: "Portfolio of Ayoub El Maalmi, Software Engineer at Cegedim in Rabat and Oracle Certified Java SE 17 Developer: Java and Spring Boot backends, Angular, Docker and CI/CD.",
  fr: "Portfolio d’Ayoub El Maalmi, ingénieur logiciel chez Cegedim à Rabat, certifié Oracle Java SE 17 : backends Java et Spring Boot, Angular, Docker et CI/CD."
};

const keywords: Record<Locale, string[]> = {
  en: ["Software Engineer", "Java Developer", "Spring Boot", "Angular", "Microservices", "REST API", "OCP Java 17", "Keycloak", "Kubernetes", "Docker", "CI/CD", "Rabat", "Morocco"],
  fr: ["Ingénieur logiciel", "Développeur Java", "Spring Boot", "Angular", "Microservices", "API REST", "OCP Java 17", "Keycloak", "Kubernetes", "Docker", "CI/CD", "Rabat", "Maroc"]
};

/** One share image per language (title text is part of the picture). */
const shareImages: Record<Locale, { url: string; alt: string }> = {
  en: { url: "/og.png", alt: "Ayoub El Maalmi, Software Engineer" },
  fr: { url: "/og-fr.png", alt: "Ayoub El Maalmi, Ingénieur Logiciel" }
};

/** What every page of one language shares. */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: titles[locale],
    description: descriptions[locale],
    keywords: keywords[locale],
    openGraph: {
      type: "website",
      url: `${siteUrl}${homePaths[locale]}`,
      title: titles[locale],
      description: descriptions[locale],
      siteName: "Ayoub El Maalmi",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      images: [{ ...shareImages[locale], width: 1200, height: 630 }]
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale],
      description: descriptions[locale],
      images: [shareImages[locale].url]
    },
    authors: [{ name: "Ayoub El Maalmi", url: siteUrl }],
    icons: { icon: "/favicon.ico" }
  };
}

/** Tells search engines that the two home pages are the same page in two languages. */
export function homeAlternates(locale: Locale): Metadata["alternates"] {
  return {
    canonical: homePaths[locale],
    languages: { en: homePaths.en, fr: homePaths.fr, "x-default": homePaths.en }
  };
}

/** Metadata of an inner page that exists in both languages. */
export function pageMetadata(locale: Locale, page: keyof typeof localizedPages, title: string, description: string): Metadata {
  const paths = localizedPages[page];
  return {
    title,
    description,
    alternates: { canonical: paths[locale], languages: { en: paths.en, fr: paths.fr, "x-default": paths.en } },
    openGraph: { ...siteMetadata(locale).openGraph, type: "article", url: `${siteUrl}${paths[locale]}`, title, description },
    twitter: { ...siteMetadata(locale).twitter, title, description }
  };
}
