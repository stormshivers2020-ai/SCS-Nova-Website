import type { MetadataRoute } from "next";
import { siteMetadataBase } from "@/data/siteMeta";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteMetadataBase().origin.replace(/\/$/, "");
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/raven`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/saga`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/studio`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/cauris`, lastModified, changeFrequency: "monthly", priority: 0.55 },
    { url: `${base}/demo`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/rangeos-demo`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/light-demo`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}
