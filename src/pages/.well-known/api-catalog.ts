import type { APIRoute } from "astro";
import { healthPath, searchPath, specificationPath } from "../../lib/agent-site.mjs";

export const GET: APIRoute = ({ site, url }) => {
  const origin = site ?? url;
  return Response.json({
    linkset: [{
      anchor: new URL(searchPath, origin).href,
      "service-desc": [{ href: new URL(specificationPath, origin).href, type: "application/json" }],
      "service-doc": [{ href: new URL("/agents.md", origin).href, type: "text/markdown" }],
      status: [{ href: new URL(healthPath, origin).href, type: "application/json" }],
    }],
  }, { headers: { "Content-Type": "application/linkset+json" } });
};
