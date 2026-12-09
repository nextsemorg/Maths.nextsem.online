import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://maths.nextsem.online";
  const lastModified = new Date();
  return [
    { url: `${baseUrl}/`, lastModified },
    { url: `${baseUrl}/du-topics-in-calculus/`, lastModified },
    { url: `${baseUrl}/about/`, lastModified },
    { url: `${baseUrl}/contact/`, lastModified },
    { url: `${baseUrl}/privacy/`, lastModified },
    { url: `${baseUrl}/terms/`, lastModified },
  ];
}
