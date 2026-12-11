import type { APIRoute } from "astro";
import { healthPath, searchPath } from "../../lib/agent-site.mjs";

export const GET: APIRoute = ({ site, url }) => Response.json({
  openapi: "3.1.0",
  info: { title: "Portfolio Search", version: "1.0.0" },
  servers: [{ url: (site ?? url).origin }],
  paths: {
    [searchPath]: {
      get: {
        operationId: "searchPortfolio",
        summary: "Search published portfolio pages",
        parameters: [{
          name: "q", in: "query", required: true,
          schema: { type: "string", minLength: 1, maxLength: 200 },
        }],
        responses: {
          "200": {
            description: "Ranked results or a no-results message",
            content: { "text/markdown": { schema: { type: "string" } } },
          },
          "400": { description: "Missing or invalid query" },
          "503": { description: "Search index unavailable" },
        },
      },
    },
    [healthPath]: {
      get: {
        operationId: "getSearchStatus",
        responses: { "200": { description: "Search available" }, "503": { description: "Search unavailable" } },
      },
    },
  },
});
