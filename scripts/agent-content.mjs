import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { load } from "cheerio";
import TurndownService from "turndown";
import { agentMetadata, catalogPath, markdownType, specificationPath } from "../src/lib/agent-site.mjs";

const converter = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
});

/** @param {string} siteUrl */
export function agentContent(siteUrl) {
  const site = new URL(siteUrl);
  return {
    name: "portfolio-agent-content",
    hooks: {
      /** @param {{ dir: URL, logger: { info: (message: string) => void } }} context */
      async "astro:build:generated"({ dir, logger }) {
        const metadata = Object.entries(agentMetadata(site))
          .map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`)
          .join("\n");
        const index = [];

        for (const file of (await readdir(dir, { recursive: true })).sort()) {
          if (file !== "index.html" && !file.endsWith("/index.html")) continue;

          const $ = load(await readFile(new URL(file, dir), "utf8"));
          const main = $("main").first();
          if (!main.length || /\bnoindex\b/i.test($('meta[name="robots"]').attr("content") ?? "")) continue;

          const path = "/" + file.slice(0, -"index.html".length);
          const url = new URL(path, site);
          const description = $('meta[name="description"]').attr("content") ?? "";
          main.find("script, style, svg, dialog, [hidden], .sr-only, noscript, .hero-doodle").remove();
          const title = main.find("h1").first().text().replace(/\s+/g, " ").trim() || $("title").text();
          main.find("a[href], img[src]").each((_, element) => {
            const attribute = element.name === "a" ? "href" : "src";
            const value = $(element).attr(attribute);
            if (value) $(element).attr(attribute, new URL(value, url).href);
          });

          const markdown = converter.turndown(main.html() ?? "").trim();
          const text = main.text().replace(/\s+/g, " ").trim();
          const destination = new URL(`_agent-markdown${path}index.md`, dir);
          await mkdir(new URL(".", destination), { recursive: true });
          await writeFile(destination, `---\nagent:\n${metadata}\n---\n\n${markdown}\n`);
          index.push({ title, description, url: url.href, text });
        }

        await writeFile(new URL("../agent-search-index.json", dir), JSON.stringify(index));
        logger.info(`Published Markdown and indexed ${index.length} pages for agents`);
      },
      /** @param {{ dir: URL }} context */
      async "astro:build:done"({ dir }) {
        // The adapter writes its Build Output API config before this integration runs.
        const configFile = new URL("../../.vercel/output/config.json", dir);
        const config = JSON.parse(await readFile(configFile, "utf8"));
        const index = JSON.parse(await readFile(new URL("../agent-search-index.json", dir), "utf8"));
        const acceptMarkdown = {
          type: "header",
          key: "accept",
          value: String.raw`(?:^|.*,)\s*text/markdown(?![^,]*;\s*q\s*=\s*0(?:\.0*)?\s*(?:;|,|$))\s*(?:;[^,]*)?(?:,.*)?$`,
        };
        const discovery = [
          `<${catalogPath}>; rel="api-catalog"`,
          `<${specificationPath}>; rel="service-desc"`,
          '</agents.md>; rel="service-doc"',
        ].join(", ");
        const representations = index.flatMap(({ url }) => {
          const path = new URL(url).pathname;
          const root = path === "/";
          const src = root ? "^/$" : `^${path.slice(0, -1).replace(/[.*+?^\$\{\}()|[\]\\]/g, "\\$&")}/?$`;
          const headers = root ? { Vary: "Accept", Link: discovery } : { Vary: "Accept" };

          return [
            { src, headers, continue: true },
            {
              src,
              has: [acceptMarkdown],
              headers: { ...headers, "Content-Type": markdownType, "Cache-Control": "no-store" },
              dest: `/_agent-markdown${path}index.md`,
            },
          ];
        });
        config.routes.unshift(
          ...representations,
          { src: "^/\\.well-known/api-catalog/?$", headers: { "Content-Type": "application/linkset+json" }, continue: true },
          { src: "^/(agents|auth)\\.md$", headers: { "Content-Type": markdownType }, continue: true },
          { src: "^/_agent-markdown/.*\\.md$", headers: { "Content-Type": markdownType, "X-Robots-Tag": "noindex" }, continue: true },
        );
        await writeFile(configFile, JSON.stringify(config, null, 2) + "\n");
      },
    },
  };
}
