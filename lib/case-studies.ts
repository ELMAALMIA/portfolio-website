/*
 * Long-form write-up of Java for Everyone, one text per language.
 * Every figure comes from the project's own README, build and deployment files.
 */
import type { Locale } from "@/lib/types";

export interface CaseStudy {
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  facts: { label: string; value: string }[];
  numbers: { value: string; label: string }[];
  sections: { title: string; paragraphs?: string[]; points?: string[] }[];
  flow: { title: string; steps: string[] };
  stack: string[];
  liveLabel: string;
  back: string;
  contactLine: string;
  contactLabel: string;
}

export const liveSite = "https://java-for-everyone.cloud/";

export const javaForEveryone: Record<Locale, CaseStudy> = {
  en: {
    eyebrow: "Case study",
    title: "Java for Everyone — a study platform I built and run",
    description:
      "How I designed, built and operate Java for Everyone, a free study platform for the OCP Java 17 and 21 exams: Spring Boot API, graded mock exams, SEO pages and CI-gated deployment to my own VPS.",
    intro:
      "Java for Everyone helps people prepare for the Oracle Certified Professional exams, Java SE 17 (1Z0-829) and Java SE 21 (1Z0-830). I am the only person behind it: I wrote the course, designed the product, built the API and run the server. This page explains the choices that matter.",
    facts: [
      { label: "Role", value: "Sole designer, developer and operator" },
      { label: "Year", value: "2026" },
      { label: "Status", value: "In production, on my own VPS" }
    ],
    numbers: [
      { value: "29", label: "course chapters (15 for Java 17, 14 for Java 21)" },
      { value: "265", label: "practice questions with explanations" },
      { value: "3", label: "mock exams of 50 questions, graded on the server" },
      { value: "~2 min", label: "at most, between passing checks on main and the new version online" }
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Good OCP preparation is spread over thick books and paid mock exams. I wanted one place where the course and the practice questions are free to read, and where the full mock exams stay under control so that their questions are not simply copied around.",
          "That gave two kinds of content with two different rules: a public course that must be fast and easy for search engines to read, and mock exams that need accounts, approval and server-side grading."
        ]
      },
      {
        title: "What I built",
        points: [
          "A course written in Markdown and turned by a Python build script into the pages and data of the app, so that adding a chapter means adding a file.",
          "A Spring Boot 3.5 API on Java 21 with PostgreSQL and Flyway migrations: registration, login with a server-side session cookie, CSRF protection and hashed passwords.",
          "An approval flow: a student asks for access to a mock track, an administrator approves, refuses or revokes it, and the student sees each decision at the next visit.",
          "Mock exams that are served without their answers and graded on the server, either question by question in practice mode or all at once in exam mode, with the attempt history kept on the account.",
          "Course progress saved in the browser at once and synchronised with the account in the background, with the most recent change winning from one device to the next."
        ]
      },
      {
        title: "Decisions and trade-offs",
        points: [
          "Answers never leave the server. The front end only holds a card per mock exam, and the CI fails if questions or answers ever find their way into it. The price is a round trip for each check in practice mode.",
          "Access is approved by hand. It keeps the mock questions from being handed out, at the cost of a small manual step for each new student.",
          "The course is public static HTML as well as the app. The app draws its screens with JavaScript under # addresses, which search engines and AI crawlers read poorly. So the build also writes plain pages for every chapter, with its own title, canonical address, structured data and a sitemap, and a script checks them in CI.",
          "Every mock answer was checked by compiling and running the code on JDK 17 and JDK 21, because a wrong answer in an exam course is worse than a missing one."
        ]
      },
      {
        title: "Running it",
        points: [
          "Docker containers for the site (nginx), the API and PostgreSQL, behind a shared reverse proxy with HTTPS certificates from certbot, renewed every night.",
          "A daily database dump, kept for 14 days, plus a script on my own computer that pulls the backups off the server.",
          "Basic security headers and a real 404 page on the site container."
        ]
      },
      {
        title: "What I would say about the trade-offs",
        paragraphs: [
          "The deployment needs no secret stored in GitHub, which I like. The flip side is plain: whoever can merge to main controls what runs on the server, because the API is built there with Docker. For a one-person project that is the right deal, and it is written down in the README so that it is a choice, not a surprise."
        ]
      }
    ],
    flow: {
      title: "From a commit to production",
      steps: [
        "Push or merge on main",
        "GitHub Actions: content build, site checks, backend tests with a real PostgreSQL",
        "All green: the production branch moves to that commit",
        "A timer on the VPS (every 2 minutes) fetches production, rebuilds and restarts what changed"
      ]
    },
    stack: ["Java 21", "Spring Boot 3.5", "Spring Security", "PostgreSQL", "Flyway", "Testcontainers", "Docker", "GitHub Actions", "Nginx", "Python", "JavaScript"],
    liveLabel: "Open the live site",
    back: "Back to the projects",
    contactLine: "Want to talk about it, or about a role?",
    contactLabel: "Get in touch"
  },
  fr: {
    eyebrow: "Étude de cas",
    title: "Java for Everyone — une plateforme d’étude que j’ai créée et que j’exploite",
    description:
      "Comment j’ai conçu, développé et j’exploite Java for Everyone, une plateforme gratuite pour préparer les examens OCP Java 17 et 21 : API Spring Boot, examens blancs corrigés côté serveur, pages pour le référencement et déploiement conditionné par la CI sur mon propre VPS.",
    intro:
      "Java for Everyone aide à préparer les examens Oracle Certified Professional, Java SE 17 (1Z0-829) et Java SE 21 (1Z0-830). Je suis seul derrière ce projet : j’ai écrit le cours, conçu le produit, développé l’API et je gère le serveur. Cette page explique les choix qui comptent.",
    facts: [
      { label: "Rôle", value: "Conception, développement et exploitation, seul" },
      { label: "Année", value: "2026" },
      { label: "Statut", value: "En production, sur mon propre VPS" }
    ],
    numbers: [
      { value: "29", label: "chapitres de cours (15 pour Java 17, 14 pour Java 21)" },
      { value: "265", label: "questions d’entraînement avec explications" },
      { value: "3", label: "examens blancs de 50 questions, corrigés sur le serveur" },
      { value: "~2 min", label: "au plus, entre des vérifications réussies sur main et la nouvelle version en ligne" }
    ],
    sections: [
      {
        title: "Le problème",
        paragraphs: [
          "Une bonne préparation à l’OCP est répartie entre de gros livres et des examens blancs payants. Je voulais un endroit où le cours et les questions d’entraînement sont gratuits, et où les examens blancs complets restent sous contrôle pour que leurs questions ne circulent pas copiées partout.",
          "Cela donne deux types de contenu avec deux règles différentes : un cours public, qui doit être rapide et facile à lire pour les moteurs de recherche, et des examens blancs qui demandent un compte, une validation et une correction côté serveur."
        ]
      },
      {
        title: "Ce que j’ai construit",
        points: [
          "Un cours écrit en Markdown, transformé par un script Python en pages et en données pour l’application : ajouter un chapitre, c’est ajouter un fichier.",
          "Une API Spring Boot 3.5 sur Java 21 avec PostgreSQL et des migrations Flyway : inscription, connexion avec cookie de session côté serveur, protection CSRF et mots de passe hachés.",
          "Un circuit de validation : l’étudiant demande l’accès à un parcours d’examens blancs, un administrateur accepte, refuse ou retire l’accès, et l’étudiant voit chaque décision à sa visite suivante.",
          "Des examens blancs servis sans leurs réponses et corrigés sur le serveur, question par question en mode entraînement ou tout d’un coup en mode examen, avec l’historique des tentatives gardé sur le compte.",
          "Une progression du cours enregistrée tout de suite dans le navigateur puis synchronisée avec le compte en arrière-plan, la modification la plus récente l’emportant d’un appareil à l’autre."
        ]
      },
      {
        title: "Décisions et compromis",
        points: [
          "Les réponses ne quittent jamais le serveur. Le front ne contient qu’une fiche par examen blanc, et la CI échoue si des questions ou des réponses s’y glissent. Le prix à payer : un aller-retour réseau pour chaque vérification en mode entraînement.",
          "L’accès est validé à la main. Cela évite que les questions des examens blancs soient distribuées, au prix d’une petite étape manuelle pour chaque nouvel étudiant.",
          "Le cours existe aussi en HTML statique public. L’application dessine ses écrans en JavaScript sous des adresses en #, que les moteurs de recherche et les robots d’IA lisent mal. Le build écrit donc aussi des pages simples pour chaque chapitre, avec leur titre, leur adresse canonique, leurs données structurées et un plan du site, et un script les vérifie dans la CI.",
          "Chaque réponse d’examen blanc a été vérifiée en compilant et en exécutant le code sur JDK 17 et JDK 21, parce qu’une mauvaise réponse dans un cours d’examen est pire qu’une réponse manquante."
        ]
      },
      {
        title: "L’exploitation",
        points: [
          "Des conteneurs Docker pour le site (nginx), l’API et PostgreSQL, derrière un reverse proxy partagé avec des certificats HTTPS de certbot, renouvelés chaque nuit.",
          "Une sauvegarde de la base chaque jour, gardée 14 jours, et un script sur mon propre ordinateur qui rapatrie les sauvegardes du serveur.",
          "Des en-têtes de sécurité de base et une vraie page 404 sur le conteneur du site."
        ]
      },
      {
        title: "Ce que je dis sur les compromis",
        paragraphs: [
          "Le déploiement n’a besoin d’aucun secret stocké dans GitHub, ce que j’apprécie. La contrepartie est simple : celui qui peut fusionner sur main contrôle ce qui tourne sur le serveur, car l’API y est construite avec Docker. Pour un projet à une personne, c’est le bon marché, et c’est écrit dans le README pour que ce soit un choix et non une surprise."
        ]
      }
    ],
    flow: {
      title: "D’un commit à la production",
      steps: [
        "Push ou fusion sur main",
        "GitHub Actions : build du contenu, vérifications du site, tests du backend avec un vrai PostgreSQL",
        "Tout est vert : la branche production avance jusqu’à ce commit",
        "Un minuteur sur le VPS (toutes les 2 minutes) récupère production, reconstruit et redémarre ce qui a changé"
      ]
    },
    stack: ["Java 21", "Spring Boot 3.5", "Spring Security", "PostgreSQL", "Flyway", "Testcontainers", "Docker", "GitHub Actions", "Nginx", "Python", "JavaScript"],
    liveLabel: "Ouvrir le site en ligne",
    back: "Retour aux projets",
    contactLine: "Envie d’en discuter, ou d’un poste ?",
    contactLabel: "Me contacter"
  }
};
