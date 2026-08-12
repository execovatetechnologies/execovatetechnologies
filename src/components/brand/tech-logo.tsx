import {
  siAnthropic,
  siDocker,
  siFastapi,
  siFlutter,
  siGithubactions,
  siGitlab,
  siGooglecloud,
  siGraphql,
  siKubernetes,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siSap,
  siTailwindcss,
  siTerraform,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/lib/utils";

/**
 * Technology marks, keyed by the exact label used in `data/technologies.ts`.
 *
 * Path data comes from Simple Icons (CC0). Marks are rendered monochrome in
 * `currentColor` rather than in each brand's own colour: a strip of twenty
 * saturated logos fights the teal accent and reads as a sponsor wall, which is
 * the opposite of the intended effect.
 *
 * Amazon, Microsoft, Oracle and OpenAI have all had their marks withdrawn from
 * the set at the trademark holder's request, so those names are set as
 * wordmarks. That is close to how those brands present themselves anyway — AWS
 * and Oracle are wordmarks, not symbols — so the strip still reads as composed.
 */
const MARKS: Record<string, SimpleIcon> = {
  SAP: siSap,
  "Google Cloud": siGooglecloud,
  Kubernetes: siKubernetes,
  Docker: siDocker,
  Terraform: siTerraform,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  "Next.js": siNextdotjs,
  React: siReact,
  "React Native": siReact,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Python: siPython,
  FastAPI: siFastapi,
  Flutter: siFlutter,
  Anthropic: siAnthropic,
  "GitHub Actions": siGithubactions,
  "GitLab CI": siGitlab,
  "REST & GraphQL": siGraphql,
};

export const hasTechLogo = (name: string) => name in MARKS;

/**
 * Renders the brand mark for a technology, or nothing when the name has no mark
 * to draw — callers always show the name as text, so a missing mark degrades to
 * a wordmark rather than to a gap.
 */
export function TechLogo({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const mark = MARKS[name];
  if (!mark) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      focusable="false"
      className={cn("size-4 shrink-0", className)}
    >
      <path d={mark.path} fill="currentColor" />
    </svg>
  );
}
