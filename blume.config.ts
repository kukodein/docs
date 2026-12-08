import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { defineConfig } from "blume";

async function injectNoindexHtml(dirPath: string): Promise<void> {
  const entries = await readdir(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = join(dirPath, entry.name);
    if (entry.isDirectory()) {
      await injectNoindexHtml(fullPath);
    } else if (entry.name.endsWith(".html")) {
      const html = await readFile(fullPath, "utf8");
      if (!html.includes('name="robots"') && html.includes("</head>")) {
        const updated = html.replace(
          "</head>",
          '<meta name="robots" content="noindex, nofollow"></head>'
        );
        await writeFile(fullPath, updated, "utf8");
      }
    }
  }
}

const noindexMeta: AstroIntegration = {
  name: "noindex-meta",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      await injectNoindexHtml(fileURLToPath(dir));
    },
  },
};

export default defineConfig({
  title: "Kukode Docs",
  description: "Documentation powered by Blume.",
  logo: {
    image: "/logo.svg",
    text: "Kukode Docs",
  },
  deployment: {
    site: "https://docs.kukode.my.id",
  },
  lastModified: "git",
  feedback: false,
  footer: {
    copyright: `© ${new Date().getFullYear()} Kukode.`,
    links: [
      { href: "/quickstart", label: "Quickstart" },
      { href: "/configuration", label: "Configuration" },
      { href: "/faq", label: "FAQ" },
    ],
    socials: { x: "https://x.com/haydenbleasel" },
  },
  seo: {
    sitemap: false,
    robots: false,
    structuredData: false,
  },
  integrations: [noindexMeta],
  navigation: {
    tabs: [
      { label: "Docs", path: "/" },
      { label: "Quickstart", path: "/_nav/quickstart", href: "/quickstart" },
      { label: "Content", path: "/_nav/content", href: "/content" },
      { label: "Configuration", path: "/_nav/configuration", href: "/configuration" },
      { label: "CLI", path: "/_nav/cli", href: "/cli" },
      { label: "References", path: "/_nav/references", href: "/references" },
    ],
  },
  i18n: {
    defaultLocale: "en",
    locales: [
      { code: "en", label: "English" },
      { code: "id", label: "Bahasa Indonesia" },
    ],
  },
  export: true,
});
