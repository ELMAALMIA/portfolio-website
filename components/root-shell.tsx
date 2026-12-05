/* The <html> document shared by the English and French root layouts. */
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { FloatingNav } from "@/components/floating-nav";
import { LanguageProvider } from "@/lib/i18n";
import { descriptions, jobTitles, siteUrl } from "@/lib/site-metadata";
import type { Locale } from "@/lib/types";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

const jsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayoub El Maalmi",
  url: siteUrl,
  jobTitle: jobTitles[locale],
  worksFor: { "@type": "Organization", name: "Cegedim" },
  description: descriptions[locale],
  image: `${siteUrl}/photo.jpg`,
  email: "elmaalmiayoub@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rabat",
    addressCountry: "MA"
  },
  sameAs: [
    "https://www.linkedin.com/in/ayoub-el-maalmi-8b274a1a1/",
    "https://github.com/ELMAALMIA",
    "https://medium.com/@ayoubelmaalmi"
  ],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "Angular",
    "TypeScript",
    "Microservices",
    "REST APIs",
    "RabbitMQ",
    "Flowable",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "Keycloak",
    "Apache Shiro",
    "OCI",
    "Hexagonal Architecture",
    "Domain-Driven Design"
  ]
});

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }} />
      </head>
      <body className="grid-pattern bg-[hsl(222,47%,6%)]">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LanguageProvider initialLocale={locale}>
            <FloatingNav />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
