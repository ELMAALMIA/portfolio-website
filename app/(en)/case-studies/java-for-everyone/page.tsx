import { JavaForEveryoneCaseStudy } from "@/components/case-study";
import { javaForEveryone } from "@/lib/case-studies";
import { pageMetadata } from "@/lib/site-metadata";

export const metadata = pageMetadata("en", "javaForEveryone", javaForEveryone.en.title, javaForEveryone.en.description);

export default function JavaForEveryoneCaseStudyPage() {
  return <JavaForEveryoneCaseStudy locale="en" />;
}
