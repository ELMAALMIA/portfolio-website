import type { Content } from "@/lib/types";
import { shared } from "@/lib/content/shared";

export const en: Content = {
  hero: {
    ...shared.hero,
    cvUrl: "/cv/Ayoub_EL_MAALMI_CV_EN.pdf",
    summary:
      "Full Stack Java developer specialised in designing backend services and web applications with Spring Boot and Angular, focused on reliable, scalable and maintainable solutions built on clean code and teamwork.",
    contact: { ...shared.contact, location: "Rabat, Morocco" }
  },
  experiences: [
    {
      company: "Cegedim",
      role: "Software Engineer",
      location: "Rabat, Morocco",
      type: "Permanent",
      period: "Apr 2026 – Present",
      achievements: [
        "Developing back-end components and REST web services for an electronic signature platform with a microservices architecture, from functional specifications.",
        "Orchestrating signature journeys with Flowable and BPMN 2.0.",
        "Implementing an event-driven architecture with RabbitMQ (AMQP)."
      ],
      stack: shared.stacks.cegedim
    },
    {
      company: "2SIS",
      role: "Full Stack Developer",
      location: "Remote",
      type: "Internship",
      period: "Oct 2025 – Apr 2026",
      achievements: [
        "Built Spring Boot REST APIs and consumed them from the front end with Angular and TypeScript.",
        "Helped structure the Angular components (services, modules, routing).",
        "Integrated a payment service provider handling more than 1,000 transactions a day with a 99.9% success rate."
      ],
      stack: shared.stacks.sis
    },
    {
      company: "Oracle — Java Platform",
      role: "Software Engineer",
      location: "Casablanca, Morocco",
      type: "Internship",
      period: "Feb 2025 – Aug 2025",
      achievements: [
        "Automated Java Management Service (JMS) reporting with Java and Spring Boot, reducing manual effort by 90% and giving leadership real-time KPI visibility on OCI.",
        "Designed and built a JMS-based data pipeline for automated ingestion and transformation, ensuring data integrity and removing manual entry errors.",
        "Developed an interactive dashboard with Chart.js so stakeholders can explore actionable business indicators.",
        "Deployed containerised microservices to OCI production environments using Terraform for Infrastructure as Code."
      ],
      stack: shared.stacks.oracle
    },
    {
      company: "OkayEnergy",
      role: "Full Stack Developer",
      location: "Meknes, Morocco",
      type: "Internship",
      period: "Apr 2023 – May 2023",
      achievements: [
        "Developed a mobile application to monitor and simulate budgets for gas stations.",
        "Worked with non-technical stakeholders to turn business needs into application features."
      ],
      stack: shared.stacks.okay
    },
    {
      company: "2R Flèche",
      role: "Backend Java Developer",
      location: "Remote",
      type: "Internship",
      period: "Apr 2022 – Jul 2022",
      achievements: [
        "Developed RESTful backend services for an e-commerce platform and handled deployment on AWS.",
        "Worked with the team to improve API reliability, code maintainability and deployment stability."
      ],
      stack: shared.stacks.fleche
    }
  ],
  projects: [
    {
      title: "Java for Everyone — OCP Java Study Platform",
      period: "2026",
      description:
        "A study platform for the OCP Java 17 and 21 exams that I designed, built and run in production on my own server.",
      highlights: [
        "Spring Boot and PostgreSQL API with session security, CSRF protection, access approved by an administrator and mock exams graded on the server.",
        "29 course chapters, 265 practice questions and three 50-question mock exams, with static HTML pages for search engines.",
        "Docker, GitHub Actions and automatic deployment to a VPS with HTTPS and daily database backups."
      ],
      tech: shared.tech.javaForEveryone,
      links: [{ label: "Live site", href: shared.links.javaForEveryone }],
      caseStudy: { label: "Read the case study", href: "/case-studies/java-for-everyone" },
      category: "java"
    },
    {
      title: "minispring — Spring Internals from Scratch",
      period: "2026",
      description:
        "A dependency injection container written from scratch in Java 21 to make Spring’s machinery visible. A learning project, not a Spring replacement.",
      highlights: [
        "Component scanning, constructor injection, scopes, lifecycle callbacks, application events and proxy-based @Transactional.",
        "Conditional auto-configuration in a separate module, with no runtime dependency beyond the JDK.",
        "129 tests with coverage gates, CI with SonarCloud and a side-by-side comparison with Spring Boot."
      ],
      tech: shared.tech.minispring,
      links: [{ label: "Source code", href: shared.links.minispring }],
      category: "java"
    },
    {
      title: "Morocco Tourism App",
      period: "2025",
      description:
        "A tourism platform built on a microservices architecture, with data aggregation, content assistance powered by LLM APIs and containerised deployment.",
      highlights: [
        "Designed a microservices architecture with Spring Boot, loosely coupled and independently deployable.",
        "Integrated LLM APIs through a Python FastAPI gateway for content generation and recommendations.",
        "Containerised all services with Docker behind Nginx."
      ],
      tech: shared.tech.tourism,
      links: [{ label: "Live demo", href: shared.links.tourism }],
      category: "java"
    },
    {
      title: "Custom Java Testing Framework",
      period: "2024",
      description:
        "A lightweight Java testing framework inspired by JUnit, based on annotations and reflection, that runs tests automatically and produces reports for CI/CD.",
      highlights: [
        "Used the Reflection API and custom annotations to discover and run test methods at runtime.",
        "Implemented test lifecycle hooks (@BeforeEach, @AfterEach) and assertions without external dependencies.",
        "Generated HTML and XML reports for CI/CD integration."
      ],
      tech: shared.tech.testing,
      links: [{ label: "Source code", href: shared.links.testing }],
      category: "java"
    },
    {
      title: "Security API with Apache Shiro",
      period: "2026",
      description:
        "A demonstration of Apache Shiro 2 integrated with Spring Boot 3, without shiro-web or Spring Security.",
      highlights: [
        "Session-based authentication and role-based authorisation.",
        "Account lockout, rate limiting, audit logging and security response headers.",
        "Automated tests, Docker image and CI with GitHub Actions."
      ],
      tech: shared.tech.shiro,
      links: [{ label: "Source code", href: shared.links.shiro }],
      category: "java"
    },
    {
      title: "TastyAI — Intelligent Recipe Generator",
      period: "Sep 2024 – Jan 2025",
      description:
        "Spring Boot backend orchestrating multiple LLMs (OpenAI, Gemini, Mistral) with automated fallbacks, paired with a React/TypeScript front end.",
      highlights: [
        "Built a Java/Spring Boot service layer coordinating LLM outputs with consistency checks and fallback logic.",
        "Implemented Redis caching for API responses, reducing LLM costs and response times.",
        "Set up CI/CD and observability pipelines with rollout metrics and alerts."
      ],
      tech: shared.tech.tasty,
      links: [
        { label: "Live demo", href: shared.links.tastyDemo },
        { label: "Source code", href: shared.links.tastyCode }
      ],
      category: "java"
    },
    {
      title: "Salesforce AI Assistant — Lead Scoring & Smart Emails",
      period: "Sep 2024",
      description:
        "AI-powered Salesforce integration that prioritises leads and drafts personalised outreach, with a REST gateway for secure data exchange.",
      highlights: [
        "Automated lead scoring from CRM signals to surface high-value opportunities inside Salesforce.",
        "Generated contextual emails with OpenAI from lead data (name, company, latest interactions).",
        "Secured data exchange with OAuth 2.0 between Apex, Flows and the REST gateway."
      ],
      tech: shared.tech.salesforce,
      links: [],
      category: "ai"
    },
    {
      title: "aiL — Multi-Modal Authentication Platform",
      period: "May 2024 – Jun 2024",
      description: "Mobile application combining face and voice recognition for secure biometric verification in near real time.",
      highlights: [
        "Built a streaming pipeline to capture, process and validate biometric signatures.",
        "Reached 94% accuracy with TensorFlow models optimised for mobile.",
        "Designed secured REST APIs following clean architecture principles."
      ],
      tech: shared.tech.ail,
      links: [
        { label: "Mobile repo", href: shared.links.ailMobile },
        { label: "Backend repo", href: shared.links.ailBackend }
      ],
      category: "ai"
    },
    {
      title: "UML Generator — Java Reverse Engineering",
      period: "Jan 2024",
      description: "Pure Java desktop tool that turns Java projects into interactive UML class diagrams with the Reflection API and no external library.",
      highlights: [
        "Parsed projects with Java Reflection to extract classes, interfaces, attributes and relationships.",
        "Visualised diagrams in Swing with live filtering and exports.",
        "Optimised memory use to handle large codebases."
      ],
      tech: shared.tech.uml,
      links: [{ label: "Source code", href: shared.links.uml }],
      category: "java"
    },
    {
      title: "E-Supply-Online — Public Procurement Management",
      period: "Jan 2022 – May 2022",
      description: "Web platform managing procurement cycles from requests for information to invoice tracking, with workflows and dashboards.",
      highlights: [
        "Implemented MVC modules for workflow automation, notifications and reporting dashboards.",
        "Modelled the solution with the Unified Process and UML to align stakeholders.",
        "Improved MySQL performance and caching for concurrent use."
      ],
      tech: shared.tech.supply,
      links: [],
      category: "fullstack"
    }
  ],
  articles: shared.articles([
    "A layered testing approach for Java applications, from ports and adapters to integration journeys spanning domains.",
    "How to blend hexagonal architecture and event-driven patterns to keep Java services decoupled while scaling.",
    "Lessons from migrating a 299K LOC Spring monolith to a domain-driven hexagonal architecture with clean boundaries.",
    "Three debugging strategies (conditional breakpoints, profiling, post-mortem analysis) for complex Spring and Hibernate behaviour.",
    "Step-by-step guide to configuring Oracle Cloud Infrastructure instances as Jenkins build agents.",
    "A testing framework from scratch with Java Reflection and annotations, integrated into CI/CD workflows.",
    "Designing a scalable Big Data architecture with Spring Boot and MongoDB sharding: cluster setup, data distribution and performance."
  ]),
  certifications: shared.certifications,
  // Add real recommendations here, with the author's agreement: { author, role, quote, url? }.
  recommendations: [],
  coreSkills: {
    Backend: shared.skills.backend,
    Frontend: shared.skills.frontend,
    Databases: shared.skills.databases,
    "DevOps & Quality": shared.skills.devops
  },
  technicalKnowledge: {
    "Languages & Frameworks": shared.skills.languages,
    "Databases & Storage": shared.skills.storage,
    "Cloud & Platforms": ["AWS", "Cloud Fundamentals", "Terraform (IaC)"],
    Concepts: ["Agile/Scrum", "Microservices", "Domain-Driven Design", "Hexagonal Architecture", "Responsive Design"]
  },
  education: [
    { degree: "Master's Degree in Software Quality Engineering (Bac+5)", school: "USMBA, Fez, Morocco", period: "2023 – 2025", mention: "Graduated with honours" },
    { degree: "Bachelor's Degree in Information Systems Development (Bac+3)", school: "EST, Meknes, Morocco", period: "2022 – 2023", mention: "Graduated with honours" },
    { degree: "University Diploma of Technology in Computer Engineering (Bac+2)", school: "EST, Meknes, Morocco", period: "2020 – 2022", mention: "Graduated with honours" }
  ],
  languages: ["Arabic (native)", "French (professional, B2 DELF)", "English (professional, B2)"],
  interests: "Reading and writing, football, cooking",
  ui: {
    skip: "Skip to main content",
    nav: {
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      certifications: "Certs",
      writing: "Writing",
      education: "Education",
      contact: "Contact",
      toggle: "Toggle navigation",
      language: "Language"
    },
    hero: {
      badge: "Software Engineer at Cegedim",
      title: "Software Engineer",
      titleAccent: "Java / Angular",
      taglineFirst: " backends, ",
      taglineMiddle: " front ends, ",
      taglineEnd: "event-driven services and cloud deployments. Reliable software with clean code and measurable impact.",
      downloadCv: "Download CV",
      viewCv: "Online CV",
      verifyCert: "Verify",
      stats: [
        { label: "Current stack", value: "Java · Spring Boot · Angular", description: "Microservices, REST APIs and event-driven design" },
        { label: "Experience", value: "Cegedim · Oracle · 2SIS", description: "E-signature, OCI automation, payments" },
        { label: "Impact", value: "90% less manual work", description: "Automated reporting and data pipelines at Oracle" }
      ]
    },
    experience: {
      eyebrow: "Experience",
      title: "Building Java services in production",
      subtitle: "From automation at Oracle to electronic signature at Cegedim: reliable back-end systems with Spring Boot, messaging, cloud infrastructure and CI/CD."
    },
    projects: {
      eyebrow: "Projects",
      title: "Java backends, AI integrations and clean architecture",
      subtitle: "End-to-end projects: a live study platform, Spring Boot microservices, LLM orchestration, biometric authentication and developer tooling.",
      all: "All",
      filterLabel: "Filter projects",
      categories: { java: "Java/Spring", kotlin: "Kotlin", ai: "AI Integration", fullstack: "Full Stack" }
    },
    skills: {
      eyebrow: "Skills",
      title: "Core skills and technical knowledge",
      subtitle: "Centred on Java back-end and Angular front-end work, with databases and DevOps around them.",
      core: "Core skills",
      knowledge: "Technical knowledge"
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Validated expertise in Java and cloud",
      subtitle: "Credentials backing my Java, cloud and software engineering skills.",
      verify: "Verify",
      expires: "Expires"
    },
    terminal: {
      eyebrow: "Terminal",
      title: "Ask the portfolio",
      subtitle: "A small command line over the same content as this page. Type help, or tap a command.",
      inputLabel: "Type a command",
      welcome: "Welcome. Type help to see what I can answer.",
      unknown: "command not found: {cmd}. Type help.",
      hire: "Permission granted. Say hello: {email}",
      cvHint: "CV (PDF): {url}",
      commands: {
        help: "list the commands",
        whoami: "who I am",
        experience: "where I have worked",
        projects: "what I have built",
        skills: "what I work with",
        certs: "my certifications",
        contact: "how to reach me",
        cv: "where to download my CV",
        clear: "empty the screen"
      }
    },
    recommendations: {
      eyebrow: "Recommendations",
      title: "What people I worked with say",
      subtitle: "Words from colleagues and managers, shared with their agreement.",
      source: "Read the original"
    },
    writing: {
      eyebrow: "Writing",
      title: "Java architecture and engineering articles",
      subtitle: "Long-form articles on hexagonal architecture, testing strategies and debugging for Java and Spring applications.",
      views: "views",
      reads: "reads",
      open: "Read the article"
    },
    education: { eyebrow: "Education", title: "Academic background", languages: "Languages", interests: "Interests" },
    contact: {
      title: "Let's talk",
      subtitle: "A question about Java, Spring Boot or one of my projects? Send me a message.",
      name: "Name",
      namePlaceholder: "Your name",
      nameRequired: "Name is required",
      email: "Email",
      emailPlaceholder: "you@company.com",
      emailRequired: "Email is required",
      emailInvalid: "Invalid email address",
      message: "Message",
      messagePlaceholder: "Tell me what you would like to discuss.",
      messageRequired: "Message is required",
      messageMin: "Message must be at least 10 characters",
      send: "Send message",
      sending: "Sending...",
      success: "Message sent! I'll get back to you within 48 hours.",
      errorTitle: "Failed to send message.",
      errorHint: "Please try again, or email me directly at",
      footer: "Java, Spring Boot, Angular and cloud."
    },
    footerRole: "Software Engineer",
    cv: {
      role: "Software Engineer",
      profile: "Profile",
      skills: "Technical skills",
      knowledge: "Technical knowledge",
      experience: "Professional experience",
      projects: "Projects",
      education: "Education",
      certAndLang: "Certifications and languages",
      languages: "Languages",
      certifications: "Certifications",
      interests: "Interests",
      technologies: "Technologies",
      print: "Print",
      download: "Download PDF",
      back: "Back to the portfolio"
    }
  }
};
