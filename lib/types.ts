export type Locale = "en" | "fr";

export interface Experience {
  company: string;
  role: string;
  location: string;
  type: string;
  period: string;
  achievements: string[];
  stack: string[];
}

export interface Project {
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  links: { label: string; href: string }[];
  /** longer write-up on this site (opens in the same tab) */
  caseStudy?: { label: string; href: string };
  period?: string;
  category?: "java" | "kotlin" | "ai" | "fullstack";
}

export interface Article {
  title: string;
  summary: string;
  url: string;
  views: number;
  reads: number;
  published: string;
}

export interface Certification {
  title: string;
  issuer: string;
  issued?: string;
  expiry?: string;
  url?: string;
  /** also shown at the top of the page */
  featured?: boolean;
  skills: string[];
}

/** A real recommendation, shown only with the author's agreement. */
export interface Recommendation {
  author: string;
  role: string;
  quote: string;
  /** where the original can be read, for example the LinkedIn recommendation */
  url?: string;
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  mention?: string;
}

export interface Content {
  hero: {
    name: string;
    summary: string;
    contact: { email: string; phone: string; location: string };
    cvUrl: string;
    socials: { label: string; href: string }[];
  };
  experiences: Experience[];
  projects: Project[];
  articles: Article[];
  certifications: Certification[];
  /** the section is hidden while this list is empty */
  recommendations: Recommendation[];
  coreSkills: Record<string, string[]>;
  technicalKnowledge: Record<string, string[]>;
  education: Education[];
  languages: string[];
  interests: string;
  ui: {
    skip: string;
    nav: {
      experience: string;
      projects: string;
      skills: string;
      certifications: string;
      writing: string;
      education: string;
      contact: string;
      toggle: string;
      language: string;
    };
    hero: {
      badge: string;
      title: string;
      titleAccent: string;
      taglineFirst: string;
      taglineMiddle: string;
      taglineEnd: string;
      downloadCv: string;
      viewCv: string;
      verifyCert: string;
      stats: { label: string; value: string; description: string }[];
    };
    experience: { eyebrow: string; title: string; subtitle: string };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      all: string;
      filterLabel: string;
      categories: Record<"java" | "kotlin" | "ai" | "fullstack", string>;
    };
    skills: { eyebrow: string; title: string; subtitle: string; core: string; knowledge: string };
    certifications: { eyebrow: string; title: string; subtitle: string; expires: string; verify: string };
    terminal: {
      eyebrow: string;
      title: string;
      subtitle: string;
      inputLabel: string;
      welcome: string;
      unknown: string;
      hire: string;
      cvHint: string;
      commands: Record<"help" | "whoami" | "experience" | "projects" | "skills" | "certs" | "contact" | "cv" | "clear", string>;
    };
    recommendations: { eyebrow: string; title: string; subtitle: string; source: string };
    writing: { eyebrow: string; title: string; subtitle: string; views: string; reads: string; open: string };
    education: { eyebrow: string; title: string; languages: string; interests: string };
    contact: {
      title: string;
      subtitle: string;
      name: string;
      namePlaceholder: string;
      nameRequired: string;
      email: string;
      emailPlaceholder: string;
      emailRequired: string;
      emailInvalid: string;
      message: string;
      messagePlaceholder: string;
      messageRequired: string;
      messageMin: string;
      send: string;
      sending: string;
      success: string;
      errorTitle: string;
      errorHint: string;
      footer: string;
    };
    footerRole: string;
    cv: {
      role: string;
      profile: string;
      skills: string;
      knowledge: string;
      experience: string;
      projects: string;
      education: string;
      certAndLang: string;
      languages: string;
      certifications: string;
      interests: string;
      technologies: string;
      print: string;
      download: string;
      back: string;
    };
  };
}
