import type { APIRoute } from "astro";
import { markdownResponse, readSearchIndex, searchMarkdown } from "../../lib/agent-search";

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const query = url.searchParams.get("q")?.trim();
  if (!query || query.length > 200) {
    return markdownResponse("# Search query required\n\nSupply a nonempty q parameter of up to 200 characters.\n", 400);
  }

  try {
    return markdownResponse(searchMarkdown(await readSearchIndex(), query), 200, {
      "Accept-Query": "q",
      "Cache-Control": "no-store",
    });
  } catch (error) {
    console.error("Unable to read the agent search index", error);
    return markdownResponse("# Search unavailable\n", 503, { "Retry-After": "60" });
  }
};
