import type { ImageMetadata } from 'astro';

// Images live in src/assets/images so Astro can optimize them: it converts them to WebP/AVIF, resizes them for
// each screen and adds their width and height. Content files keep naming them by their path inside that folder,
// as before ("thumbnails/videogames/blood-arrows.png" in a project, "rust.png" for a skill logo in techs/).
// Files that never need optimizing (the favicon, videos) stay in public/.
const images = import.meta.glob<{ default: ImageMetadata }>(
	'/src/assets/images/**/*.{png,jpg,jpeg,webp,avif,gif}',
	{ eager: true },
);

/** The image at src/assets/images/<path>, ready for <Image>, <Picture> or getImage(). Fails the build if it is missing. */
export function getAssetImage(path: string): ImageMetadata {
	const image = images[`/src/assets/images/${path}`]?.default;
	if (!image) {
		throw new Error(`Image not found: src/assets/images/${path}`);
	}
	return image;
}
