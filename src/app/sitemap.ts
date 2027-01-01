import type { MetadataRoute } from "next";
import { allCaseStudies } from "@/content/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kenichishinagawa.com";
  const routes = ["", "/case-studies", "/design-system", "/design-system/foundations", "/design-system/components", "/design-system/patterns", "/design-system/quality", "/design-system/lab", "/design-system/figma", "/workflow", "/projects/forma", "/thinking", "/about"].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const studies = allCaseStudies.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...routes, ...studies];
}
