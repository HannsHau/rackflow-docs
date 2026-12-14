// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from 'starlight-links-validator';


// https://astro.build/config
export default defineConfig({
  site: "https://docs.rackflow.app",
  // Makes starlight-links-validator flag links without trailing slash
  trailingSlash: "always",
  redirects: {
    // Old statistics tutorial → Reporting layer tutorial (avoid dead bookmarks / inbound links)
    "/tutorials/setupstatistics/": "/tutorials/setupreporting/",
    "/tutorials/setupstatistics": "/tutorials/setupreporting/",
  },
  integrations: [
    starlight({
      title: "RackFlow Docs",
      logo: {
        src: "./src/assets/logo.svg",
      },
      customCss: [
        // Relative path to your custom CSS file
        "./src/styles/custom.css",
      ],
      plugins: [starlightLinksValidator()],
      head: [
        // Inject runtime environment variables
        {
          tag: "script",
          attrs: { src: "/env.js" },
        },
        {
          tag: "script",
          attrs: { src: "/consent.js", defer: true },
        },
        {
          tag: "script",
          attrs: { src: "/posthog.js" },
        },
      ],
      components: {
        Header: "./src/components/Header.astro",
        Sidebar: "./src/components/Sidebar.astro",
        MobileMenuFooter: "./src/components/MobileMenuFooter.astro",
        MobileMenuToggle: "./src/components/MobileMenuToggle.astro",
        Footer: "./src/components/Footer.astro",
        PageFrame: "./src/components/PageFrame.astro",
        TwoColumnContent: "./src/components/TwoColumnContent.astro",
      },
      sidebar: [
        {
          label: "Tutorials",
          items: [{ autogenerate: { directory: "tutorials" } }],
        },
        {
          label: "Editor",
          items: [{ autogenerate: { directory: "editor" } }],
        },
        {
          label: "Reference",
          items: [{ autogenerate: { directory: "reference" } }],
        },
      ],
    }),
  ],
});
