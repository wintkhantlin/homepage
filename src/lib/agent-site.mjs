export const searchPath = "/.well-known/search";
export const catalogPath = "/.well-known/api-catalog";
export const specificationPath = "/.well-known/search.openapi.json";
export const healthPath = "/.well-known/search-status";
export const markdownType = "text/markdown; charset=utf-8";

/** @param {URL} site */
export function agentMetadata(site) {
  return {
    instructions: "Search the public portfolio with keywords or a natural-language query. Results are returned in Markdown.",
    endpoint: new URL(searchPath, site).href + "?q={query}",
    method: "GET",
    documentation: new URL("/agents.md", site).href,
  };
}
