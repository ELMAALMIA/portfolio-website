import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { FloatingNav } from "@/components/floating-nav";
import { LanguageProvider } from "@/lib/i18n";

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

export const metadata: Metadata = {
  title: "Ayoub El Maalmi — Software Engineer | Java, Spring Boot, Angular",
  description:
    "Portfolio of Ayoub El Maalmi, Software Engineer at Cegedim in Rabat: Java and Spring Boot backends, Angular front ends, REST APIs, PostgreSQL, Docker and CI/CD.",
  openGraph: {
    type: "website",
    url: "https://ayoub.elmaalmi.com",
    title: "Ayoub El Maalmi — Software Engineer | Java, Spring Boot, Angular",
    description:
      "Portfolio of Ayoub El Maalmi, Software Engineer at Cegedim in Rabat: Java and Spring Boot backends, Angular front ends, REST APIs, PostgreSQL, Docker and CI/CD.",
    siteName: "Ayoub El Maalmi",
    locale: "en_US",
    alternateLocale: "fr_FR",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ayoub El Maalmi, Software Engineer" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayoub El Maalmi — Software Engineer | Java, Spring Boot, Angular",
    description:
      "Portfolio of Ayoub El Maalmi, Software Engineer at Cegedim in Rabat: Java and Spring Boot backends, Angular front ends, REST APIs, PostgreSQL, Docker and CI/CD.",
    images: ["/og.png"]
  },
  metadataBase: new URL("https://ayoub.elmaalmi.com"),
  keywords: [
    "Software Engineer",
    "Java Developer",
    "Spring Boot",
    "Angular",
    "Microservices",
    "REST API",
    "RabbitMQ",
    "Flowable",
    "PostgreSQL",
    "Docker",
    "CI/CD",
    "OCI",
    "Rabat",
    "Morocco"
  ],
  authors: [{ name: "Ayoub El Maalmi", url: "https://ayoub.elmaalmi.com" }],
  icons: {
    icon: "/favicon.ico"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayoub El Maalmi",
  url: "https://ayoub.elmaalmi.com",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Cegedim" },
  description:
    "Portfolio of Ayoub El Maalmi, Software Engineer at Cegedim in Rabat: Java and Spring Boot backends, Angular front ends, REST APIs, PostgreSQL, Docker and CI/CD.",
  image: "https://ayoub.elmaalmi.com/photo.jpg",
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
    "OCI",
    "Hexagonal Architecture"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grid-pattern bg-[hsl(222,47%,6%)]">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LanguageProvider>
            <FloatingNav />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
