import { readFile } from "node:fs/promises";
import { markdownType } from "./agent-site.mjs";

interface SearchPage {
  title: string;
  description: string;
  url: string;
  text: string;
}

let index: SearchPage[] | undefined;

export async function readSearchIndex(): Promise<SearchPage[]> {
  if (index) return index;
  const pages: SearchPage[] = JSON.parse(await readFile("dist/agent-search-index.json", "utf8"));
  index = pages;
  return pages;
}

export function markdownResponse(body: string, status = 200, extraHeaders?: HeadersInit) {
  const headers = new Headers(extraHeaders);
  headers.set("Content-Type", markdownType);
  return new Response(body, { status, headers });
}

function escapeMarkdown(text: string) {
  return text.replace(/[\\`*_{}\[\]()#+\-!.|<>~]/g, "\\$&");
}

export function searchMarkdown(pages: SearchPage[], query: string) {
  const cleaned = query.replace(/\s+/g, " ");
  const terms = [...new Set(cleaned.normalize("NFC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [])];
  const matches = pages.map((page) => {
    const title = page.title.normalize("NFC").toLowerCase();
    const description = page.description.normalize("NFC").toLowerCase();
    const body = page.text.normalize("NFC").toLowerCase();
    const score = terms.reduce((total, term) => total
      + (title.includes(term) ? 10 : 0)
      + (description.includes(term) ? 4 : 0)
      + (body.includes(term) ? 1 : 0), 0);
    return { page, score };
  }).filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const lines = [`# Search results for: "${escapeMarkdown(cleaned)}"`, ""];
  if (!matches.length) lines.push("No matching pages.");
  for (const { page } of matches) {
    lines.push(`## [${escapeMarkdown(page.title)}](<${page.url}>)`, "", escapeMarkdown(page.description), "");
  }
  return lines.join("\n") + "\n";
}
