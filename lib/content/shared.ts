/* Facts that are the same in every language: names, links, technologies, numbers. */
import type { Article, Certification } from "@/lib/types";

const medium = "https://medium.com/@ayoubelmaalmi";

const articleFacts: Omit<Article, "summary">[] = [
  { title: "End-to-End Testing in Hexagonal Architecture: The Complete Testing Strategy", url: `${medium}/end-to-end-testing-in-hexagonal-architecture-the-complete-testing-strategy-e40bf704f359`, views: 353, reads: 357, published: "14 Aug 2025" },
  { title: "Event-Driven Hexagonal Architecture: Integrating RabbitMQ with Clean Architecture Principles", url: `${medium}/event-driven-hexagonal-architecture-integrating-rabbitmq-with-clean-architecture-principles-d9a5aaa2cd4e`, views: 275, reads: 188, published: "13 Sep 2025" },
  { title: "Implementing Hexagonal Architecture in Java: Breaking Free from Framework Tyranny", url: `${medium}/implementing-hexagonal-architecture-in-java-breaking-free-from-framework-tyranny-273cfedbc735`, views: 284, reads: 130, published: "14 Aug 2025" },
  { title: "Practical Debugging Techniques for Java Developers", url: `${medium}/practical-debugging-techniques-for-java-developers-c0a673ed4bea`, views: 210, reads: 94, published: "17 Oct 2025" },
  { title: "Setting Up an OCI Instance as a Jenkins Node", url: `${medium}/setting-up-an-oci-instance-as-a-jenkins-node-0fec4b0758e0`, views: 129, reads: 20, published: "1 Dec 2025" },
  { title: "Building a Custom Java Test Framework and Running It in GitHub Actions", url: `${medium}/building-a-custom-java-test-framework-and-running-it-in-github-actions-e968bffc7ffc`, views: 74, reads: 19, published: "28 Dec 2025" },
  { title: "Setting Up a Big Data Architecture with Spring Boot and MongoDB Sharding (in French)", url: `${medium}/mise-en-place-dune-architecture-big-data-avec-spring-boot-et-mongodb-sharding-94f72fb80666`, views: 50, reads: 50, published: "04 Jan 2025" }
];

const certifications: Certification[] = [
  {
    title: "Oracle Certified Professional: Java SE 17 Developer",
    issuer: "Oracle",
    issued: "Mar 2026",
    featured: true,
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=061EA44AEEEA600B9806FEEB3E93391223C9D9E7C80B6F5B939AC59257EFC06C",
    skills: ["Java 17", "OCP", "Streams", "Concurrency", "Modules", "Records"]
  },
  {
    title: "Oracle Cloud Infrastructure 2024 Certified Foundations Associate",
    issuer: "Oracle",
    issued: "Feb 2025",
    expiry: "Feb 2027",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=4CED6235E812F8E0B098C815D719F8F607D5CD4F5C3E1F9C7F99947CAE5A3272",
    skills: ["OCI", "Cloud Architecture", "Security"]
  },
  { title: "Foundations of Project Management", issuer: "Google", issued: "Feb 2024", url: "https://www.coursera.org/account/accomplishments/verify/FK5UP9NWH3AL", skills: ["Project Planning", "Stakeholder Management"] },
  { title: "The Complete Android + Kotlin Developer Course™", issuer: "Udemy", issued: "Nov 2023", url: "https://www.udemy.com/certificate/UC-c22ea441-ff75-4fb1-8d72-caeb7b9c0cf0/", skills: ["Kotlin", "KMM", "Android", "Kotlin Multiplatform"] },
  { title: "Software Engineer Intern Certificate", issuer: "HackerRank", issued: "Nov 2023", url: "https://www.hackerrank.com/certificates/b56ee27642ad", skills: ["Java", "Object-Oriented Design"] },
  {
    title: "Java: Mastering Multithreading",
    issuer: "LinkedIn Learning",
    issued: "Nov 2023",
    url: "https://www.linkedin.com/learning/certificates/55479dbc9f416dfe0288c651dbb42c6f5bc7e481406fb79a008f22a5a4dfaa2b",
    skills: ["Concurrency", "Java", "Performance"]
  }
];

export const shared = {
  hero: {
    name: "Ayoub El Maalmi",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ayoub-el-maalmi-8b274a1a1/" },
      { label: "GitHub", href: "https://github.com/ELMAALMIA" },
      { label: "Medium", href: medium }
    ]
  },
  contact: { email: "elmaalmiayoub@gmail.com", phone: "+212 6 16 24 24 62" },
  articles: (summaries: string[]): Article[] => articleFacts.map((a, i) => ({ ...a, summary: summaries[i] })),
  certifications,
  skills: {
    backend: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices", "Apache Shiro", "Keycloak", "Gravitee"],
    frontend: ["Angular", "TypeScript", "RxJS", "HTML5", "CSS3", "Tailwind CSS"],
    databases: ["PostgreSQL", "MySQL", "Oracle Database", "MongoDB"],
    devops: ["Git", "Docker", "Kubernetes", "Jenkins", "CI/CD", "JUnit", "Mockito", "OCI"],
    languages: ["Python", "FastAPI", "React", "React Native", "Kotlin"],
    storage: ["Firebase", "Redis"]
  },
  stacks: {
    cegedim: ["Java", "Spring Boot", "Flowable", "BPMN", "RabbitMQ", "PostgreSQL", "REST APIs", "Angular", "Git", "CI/CD"],
    sis: ["Java", "Spring Boot", "PostgreSQL", "REST APIs", "Angular", "RxJS", "Git", "CI/CD"],
    oracle: ["Java", "Spring Boot", "Python", "Shell", "JavaScript", "Chart.js", "Oracle DB", "Jenkins", "OCI", "Terraform"],
    okay: ["Java", "Spring Boot", "Kotlin", "XML", "React"],
    fleche: ["Java", "AWS", "REST APIs", "MySQL", "JWT"]
  },
  tech: {
    minispring: ["Java", "Dependency Injection", "Reflection API", "Dynamic Proxies", "Maven", "GitHub Actions", "SonarCloud"],
    shiro: ["Java", "Spring Boot", "Apache Shiro", "RBAC", "JUnit", "Docker", "GitHub Actions"],
    javaForEveryone: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker", "GitHub Actions", "Nginx", "JavaScript"],
    tourism: ["Java", "Spring Boot", "REST APIs", "PostgreSQL", "Python", "FastAPI", "LLM APIs", "React", "Docker", "Nginx"],
    testing: ["Java", "Reflection API", "Annotations", "Maven", "Design Patterns", "CI/CD"],
    tasty: ["Java", "Spring Boot", "TypeScript", "React", "LLM APIs", "Redis", "Netlify", "CI/CD"],
    salesforce: ["Salesforce", "Apex", "Node.js", "OpenAI API", "OAuth 2.0", "LWC", "CI/CD"],
    ail: ["React Native", "Expo", "Flask", "TensorFlow", "Python", "Docker"],
    uml: ["Java", "Swing", "Reflection API", "Design Patterns"],
    supply: ["Laravel", "PHP", "MySQL", "jQuery", "JavaScript"]
  },
  links: {
    minispring: "https://github.com/ELMAALMIA/minispring",
    shiro: "https://github.com/ELMAALMIA/spring-boot-App-Sec-Shiro-API",
    javaForEveryone: "https://java-for-everyone.cloud/",
    tourism: "https://assad-tourist-app-mvp.vercel.app/",
    testing: "https://github.com/ELMAALMIA/Simple-Test-Framework-",
    tastyDemo: "https://tastyai.netlify.app/",
    tastyCode: "https://github.com/ELMAALMIA/ws-recipe",
    ailMobile: "https://github.com/ELMAALMIA/aiL",
    ailBackend: "https://github.com/Amine-H-Filali/-Authentication-App-Face-Voice-",
    uml: "https://github.com/ELMAALMIA/UML-Diagrams-Generator"
  }
};
