// @ts-check
import { defineConfig } from 'astro/config';
import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { loadEnv } from 'vite';
import rehypeStraightDoubleQuotes from './src/plugins/rehype-straight-double-quotes.mjs';

// Public address of the website (protocol and domain), used to build absolute URLs: canonical links,
// social previews (og:image, og:url), the sitemap and robots.txt.
// It is read from SITE_URL in `.env.development` (`npm run dev`) or `.env.production` (`npm run build`).
// A SITE_URL environment variable, e.g. in a CI pipeline, takes priority over both files.
const mode = process.env.NODE_ENV === 'development' ? 'development' : 'production';
const { SITE_URL } = loadEnv(mode, process.cwd(), '');

if (!SITE_URL || !URL.canParse(SITE_URL)) {
	throw new Error(`SITE_URL is missing or not a valid URL. Set it in .env.${mode}, e.g. SITE_URL=https://example.com`);
}

// Where the build writes the site. The sitemap filter below reads the built pages from here.
const outDir = './dist';

// Pages kept out of search engines are left out of the sitemap too. They are the ones whose built HTML has the
// robots noindex meta (Layout's `noindex` prop): /development/, skill pages without projects, and any added later.
// The sitemap is written after the pages, so each one can be read here.
function isNoindex(page) {
	const { pathname } = new URL(page);
	try {
		const html = readFileSync(new URL(`.${pathname}index.html`, new URL(`${outDir}/`, import.meta.url)), 'utf-8');
		return html.includes('<meta name="robots" content="noindex"');
	} catch {
		return false;
	}
}

// https://astro.build/config
export default defineConfig({
	site: SITE_URL,
	outDir,
	integrations: [
		sitemap({
			filter: page => !isNoindex(page),
		}),
	],
	// Astro 7 removes whitespace by JSX rules by default ('jsx'), which drops the space between inline elements on
	// separate lines. `true` keeps Astro 6's lossless compression, so the pages look the same.
	compressHTML: true,
	markdown: {
		// The remark/rehype pipeline of Astro 6 (Astro 7's default is Sätteri), so Markdown renders as before and
		// the rehype plugin keeps working
		processor: unified({
			rehypePlugins: [rehypeStraightDoubleQuotes],
		}),
	},
});
