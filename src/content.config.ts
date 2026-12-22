import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

// The Markdown body of a project uses these sections, in this order (all optional except Overview):
// ## Overview, ## Features (short labels such as "SSAO", shown as chips), ## Highlights (full sentences:
// what you built or contributed), ## Architecture, ## Technical Details, ## Screenshots
// Screenshots go inside <div class="screenshots">: the page shows them scaled down, and each one opens at full size
// when clicked (see ProjectLayout.astro). For an image in the text, wrap it in <div class="zoomable"> to do the same.
const projectSchema = z.object({
	title: z.string(),
	description: z.string(),
	slug: z.string(),
	technologies: z.array(z.string()).optional(),
	featured: z.boolean().optional(),
	priority: z.number().optional(),
	year: z.number().optional(),
	status: z.enum(['active', 'inactive', 'finished', 'archived', 'hidden']).optional(),
	link: z.url().optional(),
	// Path inside src/assets/images, e.g. "thumbnails/computer-graphics/magma-engine.png"
	thumbnail: z.string().optional(),
	// Only for team projects: your part in the team, e.g. "Gameplay programmer in a team of four".
	// It is shown on the project page, and it credits you as a contributor instead of the sole author.
	role: z.string().optional(),
	// Only for projects whose code can't be published, with the reason, e.g. "technical interview". Instead of
	// "Not available yet", the page shows "Code not public (<reason>)", and llms.txt says so too.
	privateCode: z.string().optional(),
	// SPDX identifier of the license of the project's code, e.g. "MIT". Set it only once the repository has its LICENSE
	// file: the page links to that file, and the Projects page only mentions reuse when some project has a license.
	license: z.string().optional(),
});

const projects = defineCollection({
	loader: glob({base: './src/content/projects', pattern: '**/*.md'}),
	schema: projectSchema,
});

const projectsComputerGraphics = defineCollection({
	loader: glob({base: './src/content/projects/computer-graphics', pattern: '**/*.md'}),
	schema: projectSchema,
});

const projectsVideogames = defineCollection({
	loader: glob({base: './src/content/projects/videogames', pattern: '**/*.md'}),
	schema: projectSchema,
});

// Projects outside computer graphics and videogames (systems programming, tools...)
const projectsOther = defineCollection({
	loader: glob({base: './src/content/projects/other', pattern: '**/*.md'}),
	schema: projectSchema,
});

// Each JSON file is one section of the Skills page; the file name is the section id (see skills.astro)
const skillsSchema = z.array(z.object({
	name: z.string(),
	// Used in the URL instead of the name when present: give one to names with spaces or symbols ("cpp" for C++)
	id: z.string().optional(),
	// Other spellings that should link to this skill, e.g. "GTest" and "GMock" for GoogleTest
	aliases: z.array(z.string()).optional(),
	// File in src/assets/images/techs. Without one, the card shows the initial of the name
	image: z.string().optional(),
	level: z.number().min(1).max(5),
	project: z.string().optional(),
	// Only for skills without a project yet: why the skill still holds, e.g. "close to OpenGL". The card shows
	// "None yet (<reason>)" in a softer colour than the red "No project assigned", which marks missing data.
	noProject: z.string().optional(),
	comment: z.string().optional(),
}));

const skills = defineCollection({
	loader: glob({base: './src/content/skills', pattern: '**/*.json'}),
	schema: skillsSchema,
});

// Dates use "YYYY" or "YYYY-MM" so they sort as plain strings; `end: present` marks an ongoing entry.
const backgroundDate = z.string().regex(/^\d{4}(-\d{2})?$/, 'Use YYYY or YYYY-MM');

// Entries are listed by date, so every entry needs a start date
const background = defineCollection({
	loader: glob({base: './src/content/background', pattern: '**/*.md'}),
	schema: z.object({
		kind: z.enum(['experience', 'education']),
		title: z.string(),
		organization: z.string().optional(),
		location: z.string().optional(),
		type: z.string().optional(),
		start: backgroundDate,
		end: z.union([backgroundDate, z.literal('present')]).optional(),
		gpa: z.string().optional(),
		summary: z.string(),
		highlights: z.array(z.string()).optional(),
		technologies: z.array(z.string()).optional(),
		projects: z.array(z.string()).optional(),
		link: z.url().optional(),
		hidden: z.boolean().optional(),
	}),
});

export const collections = {
	projects,
	projectsComputerGraphics,
	projectsVideogames,
	projectsOther,
	skills,
	background,
};
