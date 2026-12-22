import { getImage } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';
import { getBackground } from '@scripts/background';
import { getAssetImage } from '@scripts/images';
import { profile, spokenLanguages } from '@scripts/profile';
import { cv } from '@scripts/cv';
import { findSkill, skillSections } from '@scripts/utils';

// Structured data (JSON-LD, https://schema.org): the same facts as the visible page, in a form that search engines
// and AI assistants read without guessing. Each function builds one node from the content collections; the
// StructuredData component puts them on the page. The person and the website have a fixed "@id", so every page
// refers to the same ones. Search engines read each page on its own, so a page that is about the person carries
// the full Person, and the rest carry a short reference with its name.

type Node = Record<string, unknown>;
type Project = CollectionEntry<'projects'>;

/** Public address of the current page: the canonical URL in Layout and the "url" of the page's nodes */
export function pageUrl(astro: { url: URL; site?: URL }) {
	return new URL(astro.url.pathname, astro.site ?? astro.url).href;
}

const personId = (site: URL) => new URL('/#person', site).href;
const websiteId = (site: URL) => new URL('/#website', site).href;
const unique = (values: (string | undefined)[]) => [...new Set(values.filter((value): value is string => Boolean(value)))];

/** Short reference to the person, for authors and contributors */
export function personRef(site: URL): Node {
	return { '@type': 'Person', '@id': personId(site), name: profile.name, url: new URL('/', site).href };
}

/** The person in full: job, education, languages, profiles elsewhere... */
export async function personSchema(site: URL): Promise<Node> {
	const experience = await getBackground('experience');
	const education = await getBackground('education');
	const currentRole = experience.find(entry => entry.data.end === 'present')?.data;
	const allEntries = [...experience, ...education];

	return {
		...personRef(site),
		alternateName: profile.alias,
		description: `${profile.headline} based in ${profile.location}.`,
		homeLocation: { '@type': 'Place', name: profile.location },
		...(currentRole && {
			jobTitle: currentRole.title,
			...(currentRole.organization && { worksFor: { '@type': 'Organization', name: currentRole.organization } }),
		}),
		knowsLanguage: spokenLanguages.map(({ name }) => ({ '@type': 'Language', name })),
		alumniOf: unique(education.map(entry => entry.data.organization)).map(name => ({ '@type': 'CollegeOrUniversity', name })),
		hasCredential: education.map(entry => ({
			'@type': 'EducationalOccupationalCredential',
			name: entry.data.title,
			credentialCategory: 'degree',
			...(entry.data.organization && { recognizedBy: { '@type': 'CollegeOrUniversity', name: entry.data.organization } }),
		})),
		knowsAbout: unique(['Computer graphics', 'Real-time rendering', ...allEntries.flatMap(entry => entry.data.technologies ?? [])]),
		sameAs: Object.values(profile.links),
		// The CV for machines, when one is set at build time (src/scripts/cv.ts): a document about the person
		...(cv.forMachines && {
			subjectOf: {
				'@type': 'DigitalDocument',
				name: `CV of ${profile.name}`,
				encodingFormat: 'application/pdf',
				url: cv.forMachines,
			},
		}),
	};
}

/** The website as a whole (Home) */
export function websiteSchema(site: URL): Node {
	return {
		'@type': 'WebSite',
		'@id': websiteId(site),
		url: new URL('/', site).href,
		name: profile.siteName,
		alternateName: `${profile.name}'s portfolio`,
		inLanguage: 'en',
		author: { '@id': personId(site) },
	};
}

/** A page about the person (Background, About), with the full Person as its subject */
export async function profilePageSchema(site: URL, url: string, name: string, description?: string): Promise<Node> {
	return {
		'@type': 'ProfilePage',
		url,
		name,
		...(description && { description }),
		isPartOf: { '@id': websiteId(site) },
		mainEntity: await personSchema(site),
	};
}

// Technologies that are programming or shading languages, by the skill section they belong to
const languageSkills = new Set(
	skillSections
		.filter(section => section.id === 'languages' || section.id === 'shading-languages')
		.flatMap(section => section.skills.map(skill => skill.name)),
);

const statusLabels: Record<string, string> = { active: 'In development', inactive: 'On hold', finished: 'Finished', archived: 'Archived' };

/**
 * A project page: VideoGame for games, SoftwareSourceCode when its link is a GitHub repository (both if both),
 * CreativeWork otherwise. With a `role`, the person is credited as a contributor with that role instead of the author.
 */
export async function projectSchema(project: Project, site: URL, url: string): Promise<Node> {
	const { title, description, year, status, technologies = [], link, thumbnail, role, license } = project.data;
	const isGame = (await getCollection('projectsVideogames')).some(game => game.id === project.id);
	const isRepository = link !== undefined && new URL(link).hostname === 'github.com';

	const types = [isGame && 'VideoGame', isRepository && 'SoftwareSourceCode'].filter(Boolean) as string[];
	const languages = unique(technologies.map(tech => findSkill(tech)?.name).filter(name => name && languageSkills.has(name)));
	// Full-size WebP copy of the thumbnail (the page itself only shows smaller ones)
	const image = thumbnail && (await getImage({ src: getAssetImage(thumbnail), format: 'webp' })).src;

	return {
		'@type': types.length === 0 ? 'CreativeWork' : types.length === 1 ? types[0] : types,
		url,
		name: title,
		description,
		...(image && { image: new URL(image, site).href }),
		...(year && { dateCreated: `${year}` }),
		...(status && statusLabels[status] && { creativeWorkStatus: statusLabels[status] }),
		...(technologies.length > 0 && { keywords: technologies.join(', ') }),
		...(isRepository ? { codeRepository: link } : link && { sameAs: link }),
		...(isRepository && languages.length > 0 && { programmingLanguage: languages }),
		...(license && { license: `https://spdx.org/licenses/${license}.html` }),
		...(role
			? { contributor: { '@type': 'Role', roleName: role, contributor: personRef(site) } }
			: { author: personRef(site) }),
		isPartOf: { '@id': websiteId(site) },
	};
}

/** The page's nodes as one JSON-LD document. "<" is escaped so the JSON can never close its <script> tag early. */
export function toJsonLd(nodes: Node[]) {
	const document = { '@context': 'https://schema.org', '@graph': nodes };
	return JSON.stringify(document).replace(/</g, '\\u003c');
}

/** Navigation path shown by search engines under the result, e.g. Home › Projects › Magma Engine */
export function breadcrumbSchema(site: URL, trail: { name: string; path: string }[]): Node {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: trail.map(({ name, path }, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name,
			item: new URL(path, site).href,
		})),
	};
}

/** A page that lists projects, with the projects it shows in order */
export function projectListSchema(site: URL, url: string, name: string, projects: Project[]): Node {
	return {
		'@type': 'CollectionPage',
		url,
		name,
		isPartOf: { '@id': websiteId(site) },
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: projects.map((project, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: project.data.title,
				url: new URL(`/projects/${project.id}/`, site).href,
			})),
		},
	};
}
