import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";

function discoverAppRoutes(appDir: string): string[] {
  const disallowed = new Set(["api", "favicon.ico", "globals.css", "layout.tsx", "sitemap.ts", "robots.ts", "manifest.ts"]);
  const routes: string[] = [""]; // include index

  function traverse(currentDir: string, currentRoute: string) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (disallowed.has(entry.name)) continue;
      const fullPath = path.join(currentDir, entry.name);
      const routePath = path.join(currentRoute, entry.name);

      if (entry.isDirectory()) {
        // Dynamic segments and grouped routes are skipped from sitemap
        if (entry.name.startsWith("(") || entry.name.startsWith("[") || entry.name.startsWith("_") ) {
          // still traverse to find concrete children if any
          traverse(fullPath, currentRoute);
          continue;
        }

        const hasPage = fs.existsSync(path.join(fullPath, "page.tsx")) || fs.existsSync(path.join(fullPath, "page.jsx"));
        if (hasPage) {
          routes.push("/" + routePath.replace(/\\/g, "/"));
        }
        traverse(fullPath, routePath);
      } else if (entry.isFile()) {
        // top-level standalone page file
        if (entry.name === "page.tsx" || entry.name === "page.jsx") {
          routes.push("/" + currentRoute.replace(/\\/g, "/"));
        }
      }
    }
  }

  traverse(appDir, "");
  // de-duplicate and sort
  return Array.from(new Set(routes)).sort();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
  const appDir = path.join(process.cwd(), "src", "app");
  let pages: string[] = [];
  try {
    pages = discoverAppRoutes(appDir);
  } catch {
    pages = ["", "/about", "/packages", "/privacy-policy", "/contact"]; // fallback
  }

  return pages.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: p === "" || p === "/" ? 1 : 0.7,
  }));
}


