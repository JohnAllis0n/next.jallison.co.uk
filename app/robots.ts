import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// AI crawlers, blocked from the whole site. Search engines stay allowed.
const aiBots = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Bytespider",
  "Meta-ExternalAgent",
  "Amazonbot",
  "cohere-ai",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: aiBots,
        disallow: "/",
      },
    ],
    sitemap: "https://jallison.co.uk/sitemap.xml",
  };
}
