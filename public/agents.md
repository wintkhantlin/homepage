# Portfolio discovery

Read and search Wint Khant Lin’s public portfolio, project case studies, and technical notes.

- Use `GET /.well-known/search?q={query}` with a URL-encoded query of up to 200 characters. Results use Markdown and link to the original pages.
- Send `Accept: text/markdown` when requesting a portfolio page to read that page as Markdown.
- Discover the search API at [/.well-known/api-catalog](/.well-known/api-catalog) or consult the [OpenAPI description](/.well-known/search.openapi.json).
- Check search availability at [/.well-known/search-status](/.well-known/search-status).

The public pages and search endpoint are available without credentials.
