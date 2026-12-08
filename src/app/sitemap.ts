import type { MetadataRoute } from "next";
import { SITE } from "@/lib/format";
import { getProductBySlug } from "@/lib/queries";

const ROUTES = [
  ["", 1],
  ["/about", 0.8],
  ["/menu", 0.9],
  ["/shop", 0.9],
  ["/corporate-orders", 0.8],
  ["/delivery-logistics", 0.8],
  ["/track-order", 0.6],
  ["/offers", 0.7],
  ["/contact", 0.7],
  ["/cart", 0.3],
  ["/login", 0.3],
  ["/register", 0.3],
] as const;

const PRODUCT_SLUGS = [
  "smoked-jollof-royale",
  "suya-ribeye",
  "seafood-linguine",
  "premium-long-grain-rice-5kg",
  "smoked-yaji-suya-spice",
  "premium-groundnut-oil-2l",
  "whole-frozen-chicken",
  "family-party-pack",
  "small-chops-celebration-tray",
  "corporate-lunch-pack",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const now = new Date();

  const pages = ROUTES.map(([path, priority]) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const products = PRODUCT_SLUGS.map((slug) => {
    const p = getProductBySlug(slug);
    return {
      url: `${base}/product/${slug}`,
      lastModified: p ? new Date() : now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    };
  });

  return [...pages, ...products];
}
