import type { APIRoute } from "astro";
import { readSearchIndex } from "../../lib/agent-search";

export const prerender = false;

export const GET: APIRoute = async () => {
  const healthy = await readSearchIndex().then((pages) => pages.length > 0, () => false);
  return Response.json({ status: healthy ? "ok" : "unavailable" }, {
    status: healthy ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
};
