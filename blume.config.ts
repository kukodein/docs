import { defineConfig } from "blume";

export default defineConfig({
  title: "Kukode Docs",
  description: "Documentation powered by Blume.",
  logo: {
    image: "/logo.svg",
    text: "Kukode Docs",
  },
  // Uncomment and set your GitHub repo to enable "Edit on GitHub" & repo link:
  // github: "your-username/your-docs-repo",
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
