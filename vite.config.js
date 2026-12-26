
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { LOCATION_SEO, SITE, seoTags, seoHtml } from "./src/locationSeo.js";

// Inline entry CSS during production builds
function inlineEntryCss() {
  return {
    name: "ngp-inline-entry-css",
    apply: "build",

    transformIndexHtml: {
      order: "post",

      handler(html, ctx) {
        if (!ctx?.bundle) return html;

        return html.replace(
          /<link\b[^>]*rel=["']stylesheet["'][^>]*>/g,
          (tag) => {
            const match = tag.match(
              /\bhref=["']\/?(assets\/[^"']+\.css)["']/
            );

            if (!match) return tag;

            const asset = ctx.bundle[match[1]];

            if (!asset || asset.type !== "asset") {
              return tag;
            }

            const css =
              typeof asset.source === "string"
                ? asset.source
                : Buffer.from(asset.source).toString("utf8");

            return `<style>${css.replace(
              /<\/style/gi,
              "<\\/style"
            )}</style>`;
          }
        );
      },
    },
  };
}

// On-page SEO for the location pages + sitemap.xml + robots.txt (build only).
// For every location in src/locationSeo.js it writes dist/<path>.html: a copy of index.html
// with that page's title, description, keywords, canonical, Open Graph and geo tags.
// .htaccess serves /<path> from <path>.html, so crawlers see the tags without running JS.
function locationSeoPages() {
  let outDir = "dist";
  let root = process.cwd();
  return {
    name: "ngp-location-seo",
    apply: "build",
    configResolved(c) {
      root = c.root;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    writeBundle() {
      const indexFile = path.join(outDir, "index.html");
      if (!fs.existsSync(indexFile)) return;
      const base = fs.readFileSync(indexFile, "utf8");
      const imageExists = (f) => fs.existsSync(path.join(outDir, "images", f));

      for (const route of Object.keys(LOCATION_SEO)) {
        const { tags } = seoTags(route);
        const { title, head } = seoHtml(route, imageExists);
        let html = base.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
        // remove the default copies of every tag this page sets
        for (const { tag, key, attrs } of tags) {
          const v = attrs[key].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          html = html.replace(new RegExp(`\\s*<${tag}\\b[^>]*\\b${key}=["']${v}["'][^>]*>`, "gi"), "");
        }
        html = html.replace(/<\/head>/i, `    ${head}\n  </head>`);
        fs.writeFileSync(path.join(outDir, route.slice(1) + ".html"), html);
      }

      // sitemap.xml — every page route in App.jsx + every blog post (skipped if public/sitemap.xml exists)
      if (!fs.existsSync(path.join(outDir, "sitemap.xml"))) {
        const app = fs.readFileSync(path.join(root, "src/App.jsx"), "utf8");
        const routes = [...app.matchAll(/path="([^"]+)"/g)]
          .map((m) => m[1])
          .filter((r) => !r.includes(":") && r !== "*");
        const blogFile = path.join(root, "src/components/blogData.js");
        const blogs = fs.existsSync(blogFile)
          ? [...fs.readFileSync(blogFile, "utf8").matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)].map((m) => `/blog/${m[1]}`)
          : [];
        const urls = [...new Set([...routes, ...blogs])];
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc></url>`).join("\n") +
          "\n</urlset>\n";
        fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml);
      }

      // robots.txt (skipped if public/robots.txt exists)
      if (!fs.existsSync(path.join(outDir, "robots.txt"))) {
        fs.writeFileSync(
          path.join(outDir, "robots.txt"),
          `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`
        );
      }
    },
  };
}

export default defineConfig({
  base: "/",

  plugins: [
    react(),
    inlineEntryCss(),
    locationSeoPages(),
  ],

  build: {
    target: "es2020",
    cssCodeSplit: true,
    assetsInlineLimit: 4096,

    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return undefined;
          }

          if (id.includes("/three/")) {
            return "three";
          }

          if (id.includes("/gsap/")) {
            return "gsap";
          }

          if (
            /[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/
              .test(id)
          ) {
            return "react";
          }

          return undefined;
        },
      },
    },
  },
});
