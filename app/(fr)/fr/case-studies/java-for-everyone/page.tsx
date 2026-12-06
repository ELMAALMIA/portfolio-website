import { JavaForEveryoneCaseStudy } from "@/components/case-study";
import { javaForEveryone } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("fr", "javaForEveryone", javaForEveryone.fr.title, javaForEveryone.fr.description);

export default function JavaForEveryoneCaseStudyPage() {
  return <JavaForEveryoneCaseStudy locale="fr" />;
}
