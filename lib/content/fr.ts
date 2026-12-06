import type { Content } from "@/lib/types";
import { shared } from "@/lib/content/shared";

export const fr: Content = {
  hero: {
    ...shared.hero,
    cvUrl: "/cv/Ayoub_EL_MAALMI_CV_FR.pdf",
    summary:
      "Développeur Full Stack Java spécialisé dans la conception de services backend et d’applications web avec Spring Boot et Angular, axé sur la création de solutions fiables, évolutives et maintenables, fondées sur les principes du Clean Code et le travail collaboratif.",
    contact: { ...shared.contact, location: "Rabat, Maroc" }
  },
  experiences: [
    {
      company: "Cegedim",
      role: "Ingénieur Logiciel",
      location: "Rabat, Maroc",
      type: "CDI",
      period: "Avr 2026 – Présent",
      achievements: [
        "Développement de composants back-end et de webservices REST au sein d’une plateforme de signature électronique en architecture microservices, à partir des spécifications fonctionnelles.",
        "Orchestration des parcours de signature avec Flowable et BPMN 2.0.",
        "Mise en œuvre d’une architecture event-driven avec RabbitMQ (AMQP)."
      ],
      stack: shared.stacks.cegedim
    },
    {
      company: "2SIS",
      role: "Développeur Full Stack",
      location: "Télétravail",
      type: "Stage",
      period: "Oct 2025 – Avr 2026",
      achievements: [
        "Développement et consommation d’APIs REST Spring Boot côté frontend avec Angular et TypeScript.",
        "Participation à la structuration des composants Angular (services, modules, routing).",
        "Intégration d’un PSP traitant plus de 1 000 transactions par jour avec un taux de succès de 99,9 %."
      ],
      stack: shared.stacks.sis
    },
    {
      company: "Oracle — Java Platform",
      role: "Ingénieur Logiciel",
      location: "Casablanca, Maroc",
      type: "Stage",
      period: "Fév 2025 – Août 2025",
      achievements: [
        "Automatisation de la génération de rapports Java Management Service (JMS) avec Java et Spring Boot, réduisant l’effort manuel de 90 % et offrant à la direction une visibilité en temps réel des KPI sur OCI.",
        "Conception et mise en place d’un pipeline de données basé sur JMS pour l’ingestion et la transformation automatisées, garantissant l’intégrité des données et éliminant les erreurs de saisie manuelle.",
        "Développement d’un tableau de bord interactif avec Chart.js permettant aux parties prenantes d’exploiter des indicateurs métier actionnables.",
        "Déploiement de microservices conteneurisés dans les environnements de production OCI avec Terraform pour l’IaC."
      ],
      stack: shared.stacks.oracle
    },
    {
      company: "OkayEnergy",
      role: "Développeur Full Stack",
      location: "Meknès, Maroc",
      type: "Stage",
      period: "Avr 2023 – Mai 2023",
      achievements: [
        "Développement d’une application mobile pour le suivi et la simulation de budgets relatifs aux stations-essence.",
        "Collaboration avec les parties prenantes non techniques pour traduire les besoins métier en fonctionnalités."
      ],
      stack: shared.stacks.okay
    },
    {
      company: "2R Flèche",
      role: "Développeur Backend Java",
      location: "Télétravail",
      type: "Stage",
      period: "Avr 2022 – Juil 2022",
      achievements: [
        "Développement de services backend RESTful pour une plateforme e-commerce, avec gestion du déploiement sur AWS.",
        "Collaboration avec l’équipe pour améliorer la fiabilité des API, la maintenabilité du code et la stabilité des déploiements."
      ],
      stack: shared.stacks.fleche
    }
  ],
  projects: [
    {
      title: "Java for Everyone — Plateforme de préparation OCP Java",
      period: "2026",
      description:
        "Plateforme de préparation aux examens OCP Java 17 et 21, que j’ai conçue, développée et que j’exploite en production sur mon propre serveur.",
      highlights: [
        "API Spring Boot et PostgreSQL : sessions sécurisées, protection CSRF, accès validé par un administrateur et examens blancs corrigés côté serveur.",
        "29 chapitres de cours, 265 questions d’entraînement et trois examens blancs de 50 questions, avec des pages HTML statiques pour les moteurs de recherche.",
        "Docker, GitHub Actions et déploiement automatique sur un VPS avec HTTPS et sauvegardes quotidiennes de la base."
      ],
      tech: shared.tech.javaForEveryone,
      links: [{ label: "Voir le site", href: shared.links.javaForEveryone }],
      caseStudy: { label: "Lire l’étude de cas", href: "/fr/case-studies/java-for-everyone" },
      category: "java"
    },
    {
      title: "minispring — Les mécanismes de Spring réécrits",
      period: "2026",
      description:
        "Un conteneur d’injection de dépendances écrit de zéro en Java 21 pour rendre visibles les mécanismes de Spring. Un projet pédagogique, pas un remplaçant de Spring.",
      highlights: [
        "Scan des composants, injection par constructeur, portées, cycle de vie, événements et @Transactional par proxy.",
        "Auto-configuration conditionnelle dans un module séparé, sans dépendance d’exécution en dehors du JDK.",
        "129 tests avec seuils de couverture, CI avec SonarCloud et comparaison côte à côte avec Spring Boot."
      ],
      tech: shared.tech.minispring,
      links: [{ label: "Code source", href: shared.links.minispring }],
      category: "java"
    },
    {
      title: "Application Touristique Maroc",
      period: "2025",
      description:
        "Plateforme touristique basée sur une architecture microservices, avec agrégation de données, assistance par contenu alimentée par des APIs LLM et déploiement conteneurisé.",
      highlights: [
        "Conception d’une architecture microservices Spring Boot, faiblement couplée et déployable indépendamment.",
        "Intégration d’APIs LLM via une passerelle Python FastAPI pour la génération de contenu et les recommandations.",
        "Conteneurisation de tous les services avec Docker derrière Nginx."
      ],
      tech: shared.tech.tourism,
      links: [{ label: "Démo", href: shared.links.tourism }],
      category: "java"
    },
    {
      title: "Framework de Test Java Personnalisé",
      period: "2024",
      description:
        "Framework de test Java léger inspiré de JUnit, basé sur les annotations et la réflexion, qui automatise l’exécution des tests et génère des rapports pour l’intégration CI/CD.",
      highlights: [
        "Découverte et exécution des méthodes de test à l’exécution avec l’API de réflexion et des annotations personnalisées.",
        "Cycle de vie des tests (@BeforeEach, @AfterEach) et assertions sans dépendance externe.",
        "Génération de rapports HTML et XML pour l’intégration CI/CD."
      ],
      tech: shared.tech.testing,
      links: [{ label: "Code source", href: shared.links.testing }],
      category: "java"
    },
    {
      title: "API sécurisée avec Apache Shiro",
      period: "2026",
      description:
        "Démonstration de l’intégration d’Apache Shiro 2 avec Spring Boot 3, sans shiro-web ni Spring Security.",
      highlights: [
        "Authentification par session et autorisation par rôles.",
        "Verrouillage de compte, limitation de débit, journal d’audit et en-têtes de sécurité.",
        "Tests automatisés, image Docker et CI avec GitHub Actions."
      ],
      tech: shared.tech.shiro,
      links: [{ label: "Code source", href: shared.links.shiro }],
      category: "java"
    },
    {
      title: "TastyAI — Générateur intelligent de recettes",
      period: "Sep 2024 – Jan 2025",
      description:
        "Backend Spring Boot orchestrant plusieurs LLM (OpenAI, Gemini, Mistral) avec bascule automatique, associé à un frontend React/TypeScript.",
      highlights: [
        "Couche de services Java/Spring Boot coordonnant les réponses des LLM avec contrôles de cohérence et solutions de repli.",
        "Cache Redis des réponses d’API, réduisant les coûts des LLM et les temps de réponse.",
        "Mise en place de pipelines CI/CD et d’observabilité avec métriques et alertes."
      ],
      tech: shared.tech.tasty,
      links: [
        { label: "Démo", href: shared.links.tastyDemo },
        { label: "Code source", href: shared.links.tastyCode }
      ],
      category: "java"
    },
    {
      title: "Assistant IA Salesforce — Scoring de prospects et e-mails",
      period: "Sep 2024",
      description:
        "Intégration Salesforce basée sur l’IA qui priorise les prospects et rédige des messages personnalisés, avec une passerelle REST pour des échanges sécurisés.",
      highlights: [
        "Scoring automatique des prospects à partir des signaux CRM, directement dans Salesforce.",
        "Génération d’e-mails contextualisés avec OpenAI à partir des données du prospect.",
        "Échanges sécurisés avec OAuth 2.0 entre Apex, les Flows et la passerelle REST."
      ],
      tech: shared.tech.salesforce,
      links: [],
      category: "ai"
    },
    {
      title: "aiL — Plateforme d’authentification multimodale",
      period: "Mai 2024 – Juin 2024",
      description: "Application mobile combinant reconnaissance faciale et vocale pour une vérification biométrique sécurisée en quasi temps réel.",
      highlights: [
        "Pipeline de capture, de traitement et de validation des signatures biométriques.",
        "94 % de précision avec des modèles TensorFlow optimisés pour le mobile.",
        "Conception d’APIs REST sécurisées selon les principes de la clean architecture."
      ],
      tech: shared.tech.ail,
      links: [
        { label: "Dépôt mobile", href: shared.links.ailMobile },
        { label: "Dépôt backend", href: shared.links.ailBackend }
      ],
      category: "ai"
    },
    {
      title: "Générateur UML — Rétro-ingénierie Java",
      period: "Jan 2024",
      description: "Outil de bureau en Java pur qui transforme des projets Java en diagrammes de classes UML interactifs avec l’API de réflexion, sans bibliothèque externe.",
      highlights: [
        "Analyse des projets par réflexion pour extraire classes, interfaces, attributs et relations.",
        "Visualisation des diagrammes en Swing avec filtrage en direct et exports.",
        "Optimisation de la mémoire pour les grandes bases de code."
      ],
      tech: shared.tech.uml,
      links: [{ label: "Code source", href: shared.links.uml }],
      category: "java"
    },
    {
      title: "E-Supply-Online — Gestion des marchés publics",
      period: "Jan 2022 – Mai 2022",
      description: "Plateforme web gérant le cycle d’achat, de la demande d’information au suivi des factures, avec workflows et tableaux de bord.",
      highlights: [
        "Modules MVC d’automatisation des workflows, notifications et tableaux de bord.",
        "Modélisation avec le Processus Unifié et UML pour aligner les parties prenantes.",
        "Amélioration des performances MySQL et du cache pour les accès concurrents."
      ],
      tech: shared.tech.supply,
      links: [],
      category: "fullstack"
    }
  ],
  articles: shared.articles([
    "Une stratégie de tests par couches pour les applications Java, des ports et adaptateurs aux parcours d’intégration entre domaines.",
    "Combiner architecture hexagonale et approche événementielle pour garder des services Java découplés qui montent en charge.",
    "Retour d’expérience sur la migration d’un monolithe Spring de 299 000 lignes vers une architecture hexagonale orientée domaine.",
    "Trois méthodes de débogage (points d’arrêt conditionnels, profilage, analyse post-mortem) pour Spring et Hibernate.",
    "Guide pas à pas pour utiliser une instance Oracle Cloud Infrastructure comme agent Jenkins.",
    "Un framework de test écrit de zéro avec la réflexion et les annotations Java, intégré aux workflows CI/CD.",
    "Conception d’une architecture Big Data évolutive avec Spring Boot et le sharding MongoDB : cluster, répartition des données et performances."
  ]),
  certifications: shared.certifications,
  // Add real recommendations here, with the author's agreement: { author, role, quote, url? }.
  recommendations: [],
  coreSkills: {
    Backend: shared.skills.backend,
    Frontend: shared.skills.frontend,
    "Bases de données": shared.skills.databases,
    "DevOps et qualité": shared.skills.devops
  },
  technicalKnowledge: {
    "Langages et frameworks": shared.skills.languages,
    "Bases de données et stockage": shared.skills.storage,
    "Cloud et plateformes": ["AWS", "Fondamentaux du Cloud", "Terraform (IaC)"],
    Concepts: ["Agile/Scrum", "Microservices", "Domain-Driven Design", "Architecture hexagonale", "Responsive Design"]
  },
  education: [
    { degree: "Master Qualité du Logiciel (MQL) (Bac+5)", school: "USMBA, Fès, Maroc", period: "2023 – 2025", mention: "Obtenu avec mention" },
    { degree: "Licence en Développement des Systèmes d’Information et de Communication (Bac+3)", school: "EST, Meknès, Maroc", period: "2022 – 2023", mention: "Obtenu avec mention" },
    { degree: "Diplôme Universitaire de Technologie (DUT) en Génie Informatique (Bac+2)", school: "EST, Meknès, Maroc", period: "2020 – 2022", mention: "Obtenu avec mention" }
  ],
  languages: ["Arabe (natif)", "Français (professionnel, B2 DELF)", "Anglais (professionnel, B2)"],
  interests: "Lecture et écriture, football, cuisine",
  ui: {
    skip: "Aller au contenu principal",
    nav: {
      experience: "Expérience",
      projects: "Projets",
      skills: "Compétences",
      certifications: "Certifs",
      writing: "Articles",
      education: "Formation",
      contact: "Contact",
      toggle: "Ouvrir le menu",
      language: "Langue"
    },
    hero: {
      badge: "Ingénieur Logiciel chez Cegedim",
      title: "Ingénieur Logiciel",
      titleAccent: "Java / Angular",
      taglineFirst: " côté serveur, ",
      taglineMiddle: " côté interface, ",
      taglineEnd: "services orientés événements et déploiements cloud. Des logiciels fiables, un code propre et un impact mesurable.",
      downloadCv: "Télécharger le CV",
      viewCv: "CV en ligne",
      verifyCert: "Vérifier",
      stats: [
        { label: "Stack actuelle", value: "Java · Spring Boot · Angular", description: "Microservices, APIs REST et architecture orientée événements" },
        { label: "Expérience", value: "Cegedim · Oracle · 2SIS", description: "Signature électronique, automatisation OCI, paiements" },
        { label: "Impact", value: "90 % d’effort manuel en moins", description: "Rapports et pipelines de données automatisés chez Oracle" }
      ]
    },
    experience: {
      eyebrow: "Expérience",
      title: "Des services Java en production",
      subtitle: "De l’automatisation chez Oracle à la signature électronique chez Cegedim : des systèmes back-end fiables avec Spring Boot, la messagerie, le cloud et le CI/CD."
    },
    projects: {
      eyebrow: "Projets",
      title: "Backends Java, intégrations IA et architecture propre",
      subtitle: "Des projets de bout en bout : une plateforme de préparation en ligne, des microservices Spring Boot, l’orchestration de LLM, la biométrie et des outils pour développeurs.",
      all: "Tous",
      filterLabel: "Filtrer les projets",
      categories: { java: "Java/Spring", kotlin: "Kotlin", ai: "Intégration IA", fullstack: "Full Stack" }
    },
    skills: {
      eyebrow: "Compétences",
      title: "Compétences et connaissances techniques",
      subtitle: "Centrées sur le back-end Java et le front-end Angular, avec les bases de données et le DevOps autour.",
      core: "Compétences techniques",
      knowledge: "Connaissances techniques"
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Une expertise validée en Java et cloud",
      subtitle: "Des certifications qui appuient mes compétences en Java, cloud et génie logiciel.",
      verify: "Vérifier",
      expires: "Expire"
    },
    terminal: {
      eyebrow: "Terminal",
      title: "Interroger le portfolio",
      subtitle: "Une petite ligne de commande sur le même contenu que cette page. Tape help, ou touche une commande.",
      inputLabel: "Saisir une commande",
      welcome: "Bienvenue. Tape help pour voir ce que je sais répondre.",
      unknown: "commande introuvable : {cmd}. Tape help.",
      hire: "Autorisation accordée. Dis bonjour : {email}",
      cvHint: "CV (PDF) : {url}",
      commands: {
        help: "liste les commandes",
        whoami: "qui je suis",
        experience: "où j’ai travaillé",
        projects: "ce que j’ai construit",
        skills: "avec quoi je travaille",
        certs: "mes certifications",
        contact: "comment me joindre",
        cv: "où télécharger mon CV",
        clear: "vider l’écran"
      }
    },
    recommendations: {
      eyebrow: "Recommandations",
      title: "Ce que disent ceux avec qui j’ai travaillé",
      subtitle: "Des mots de collègues et de responsables, publiés avec leur accord.",
      source: "Lire l’original"
    },
    writing: {
      eyebrow: "Articles",
      title: "Architecture et ingénierie Java",
      subtitle: "Des articles détaillés sur l’architecture hexagonale, les stratégies de test et le débogage d’applications Java et Spring (la plupart en anglais).",
      views: "vues",
      reads: "lectures",
      open: "Lire l’article"
    },
    education: { eyebrow: "Formation", title: "Parcours académique", languages: "Langues", interests: "Intérêts" },
    contact: {
      title: "Échangeons",
      subtitle: "Une question sur Java, Spring Boot ou l’un de mes projets ? Envoyez-moi un message.",
      name: "Nom",
      namePlaceholder: "Votre nom",
      nameRequired: "Le nom est obligatoire",
      email: "E-mail",
      emailPlaceholder: "vous@entreprise.com",
      emailRequired: "L’adresse e-mail est obligatoire",
      emailInvalid: "Adresse e-mail invalide",
      message: "Message",
      messagePlaceholder: "De quoi souhaitez-vous parler ?",
      messageRequired: "Le message est obligatoire",
      messageMin: "Le message doit contenir au moins 10 caractères",
      send: "Envoyer le message",
      sending: "Envoi...",
      success: "Message envoyé ! Je vous réponds sous 48 heures.",
      errorTitle: "L’envoi a échoué.",
      errorHint: "Réessayez, ou écrivez-moi directement à",
      footer: "Java, Spring Boot, Angular et cloud."
    },
    footerRole: "Ingénieur Logiciel",
    cv: {
      role: "Ingénieur Logiciel",
      profile: "Profil",
      skills: "Compétences techniques",
      knowledge: "Connaissances techniques",
      experience: "Expérience professionnelle",
      projects: "Projets",
      education: "Formation",
      certAndLang: "Certifications et langues",
      languages: "Langues",
      certifications: "Certifications",
      interests: "Intérêts",
      technologies: "Technologies",
      print: "Imprimer",
      download: "Télécharger le PDF",
      back: "Retour au portfolio"
    }
  }
};
