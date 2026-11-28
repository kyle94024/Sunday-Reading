import type { MetadataRoute } from "next";

// Keep crawlers off the draft gallery and admin: those routes exist
// for Kyle, and every stray bot hit used to wake the Neon compute via
// ISR regeneration. Public pages stay crawlable.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/drafts", "/drafts/", "/admin", "/admin/"],
      },
    ],
  };
}
