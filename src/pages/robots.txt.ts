import type { APIRoute } from 'astro';

// robots.txt tells crawlers what they may visit and where the sitemap is. It is generated so that the
// sitemap address follows SITE_URL (see astro.config.mjs).
// Everything is open to every crawler, AI assistants' crawlers included (GPTBot, ClaudeBot, PerplexityBot...),
// so they can describe this portfolio accurately. Pages that should not appear in search results are not blocked
// here but marked noindex: a crawler has to be able to visit a page to read that mark.
export const GET: APIRoute = ({ site }) => {
	const sitemapUrl = new URL('/sitemap-index.xml', site);

	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
