import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { insights } from "@/data/insights";
import { privacyPolicy, termsAndConditions } from "@/data/legal";
import { site } from "@/lib/site";

/** Build timestamp for pages whose content ships with the deployment. */
const BUILT_AT = new Date();

type StaticEntry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const staticRoutes: StaticEntry[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
  { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map(({ path, priority, changeFrequency }) => ({
      url: path === "/" ? site.url : `${site.url}${path}`,
      lastModified: BUILT_AT,
      changeFrequency,
      priority,
    })),

    ...caseStudies.map((study) => ({
      url: `${site.url}/case-studies/${study.slug}`,
      lastModified: BUILT_AT,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),

    // Articles carry a real publication date, so crawlers get that instead.
    ...insights.map((insight) => ({
      url: `${site.url}/insights/${insight.slug}`,
      lastModified: insight.date,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),

    {
      url: `${site.url}/privacy`,
      lastModified: privacyPolicy.updated,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
    {
      url: `${site.url}/terms`,
      lastModified: termsAndConditions.updated,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    },
  ];
}
