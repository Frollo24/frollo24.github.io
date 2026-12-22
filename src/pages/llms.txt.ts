import type { APIRoute } from 'astro';
import { experienceLabel, formatBackgroundDate, getBackground, type BackgroundEntry } from '@scripts/background';
import { profile, spokenLanguages } from '@scripts/profile';
import { cv } from '@scripts/cv';
import { skillSections, sortProjectsByPriority } from '@scripts/utils';

// llms.txt (https://llmstxt.org): a Markdown summary of the portfolio for AI assistants and language models.
// It is generated from the same collections as the pages, so it always says the same as the website.
// Format: an H1 with the name, a blockquote summary, free text, and H2 sections of links;
// "## Optional" holds what a model can skip when it is short of context.

const statusLabels: Record<string, string> = {
	active: 'in development',
	inactive: 'on hold',
	finished: 'finished',
	archived: 'archived',
};

function period({ start, end }: BackgroundEntry['data']) {
	return end ? `${formatBackgroundDate(start)} – ${formatBackgroundDate(end)}` : formatBackgroundDate(start);
}

function backgroundItem({ data }: BackgroundEntry) {
	const place = [data.organization, data.location].filter(Boolean).join(', ');
	const lines = [`- **${data.title}**${place ? `, ${place}` : ''} (${period(data)}). ${data.summary}`];
	if (data.gpa) lines.push(`  - GPA: ${data.gpa}`);
	for (const highlight of data.highlights ?? []) lines.push(`  - ${highlight}`);
	if (data.technologies?.length) lines.push(`  - Technologies: ${data.technologies.join(', ')}`);
	return lines.join('\n');
}

type Project = Awaited<ReturnType<typeof sortProjectsByPriority>>[number];

function projectItem(project: Project, site: URL) {
	const { title, description, year, status, technologies, link, role, privateCode, license } = project.data;
	const details = [
		year && `${year}`,
		status && statusLabels[status],
		technologies?.length && technologies.join(', '),
	].filter(Boolean).join('; ');
	const external = link
		? (new URL(link).hostname === 'github.com'
			? ` Source code${license ? ` (${license} License)` : ''}: ${link}`
			: ` Published at: ${link}`)
		: privateCode && ` Source code not public (${privateCode}).`;
	const url = new URL(`/projects/${project.id}/`, site).href;
	// Team projects state the author's part, so a model doesn't credit the author with all of the work
	const teamRole = role ? ` Team project; author's role: ${role}.` : '';
	// Measured results on a line of their own, like the highlights of the background entries, so they read as achievements
	const results = projectResults(project);
	const measured = results ? `\n  - Results: ${results}` : '';
	return `- [${title}](${url}): ${description}${details ? ` (${details})` : ''}${teamRole}${external ?? ''}${measured}`;
}

// The "## Results" section of a project's Markdown: one short paragraph with figures the author has measured, such as
// a frame rate with its scene, resolution and GPU. It is the only part of the body that llms.txt repeats, joined into one line.
function projectResults(project: Project) {
	const section = project.body?.match(/^## Results[ \t]*\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/m)?.[1];
	return section?.replace(/\s+/g, ' ').trim() || undefined;
}

export const GET: APIRoute = async ({ site }) => {
	const base = site!;
	const page = (path: string) => new URL(path, base).href;

	const experience = await getBackground('experience');
	const education = await getBackground('education');
	const currentRole = experience.find(entry => entry.data.end === 'present')?.data;

	// Hidden projects are already left out; archived ones go to "Optional"
	const categories = [
		{ title: 'Computer Graphics Projects', projects: await sortProjectsByPriority('projectsComputerGraphics') },
		{ title: 'Videogame Projects', projects: await sortProjectsByPriority('projectsVideogames') },
		{ title: 'Other Projects', projects: await sortProjectsByPriority('projectsOther') },
	];
	const isArchived = (project: Project) => project.data.status === 'archived';
	const archived = categories.flatMap(category => category.projects.filter(isArchived));

	const summary = [
		`${profile.headline} based in ${profile.location}`,
		currentRole && `currently ${currentRole.title} at ${currentRole.organization} (since ${formatBackgroundDate(currentRole.start)})`,
	].filter(Boolean).join(', ');

	const sections = [
		`# ${profile.name} (${profile.alias})`,
		`> ${summary}. ${experienceLabel(experience)} of experience in industry and research.`,
		`This is the portfolio website of ${profile.name}, also known online as ${profile.alias}: ${page('/')}. ` +
			'This summary is generated from the same content as the website. Each project links to its own page, with the full description.',
		['Specialties:', ...profile.specialties.map(specialty => `- ${specialty}`)].join('\n'),
		['Spoken languages:', ...spokenLanguages.map(({ name, level, note }) => `- ${name} (${level}): ${note}`)].join('\n'),

		['## Experience', ...experience.map(backgroundItem)].join('\n\n'),
		['## Education', ...education.map(backgroundItem)].join('\n\n'),

		...categories
			.map(({ title, projects }) => ({ title, projects: projects.filter(project => !isArchived(project)) }))
			.filter(({ projects }) => projects.length > 0)
			.map(({ title, projects }) => [`## ${title}`, ...projects.map(project => projectItem(project, base))].join('\n')),

		[
			'## Skills',
			'Grouped by area, from most to least experience within each group.',
			...skillSections.map(({ title, skills }) => `- ${title}: ${skills.map(skill => skill.name).join(', ')}`),
		].join('\n'),

		[
			'## Pages',
			`- [Background](${page('/background/')}): professional experience, education and spoken languages`,
			`- [Projects](${page('/projects/')}): selected computer graphics and videogame projects`,
			`- [All projects](${page('/projects/all/')}): every project, archived ones included`,
			`- [Skills](${page('/skills/')}): technologies by area, each linked to the projects that use it`,
			`- [Art](${page('/art/')}): pixel art for games and materials rendered in Blender`,
			`- [About](${page('/about/')}): personal introduction and interests`,
			`- [Contact](${page('/contact/')}): ways to get in touch`,
			// The CV for machines (CV_ATS_URL), only when one is set at build time (src/scripts/cv.ts)
			...(cv.forMachines ? [`- [CV](${cv.forMachines}): the CV as a PDF, with experience, education and skills`] : []),
			`- [GitHub](${profile.links.github}): source code of the personal projects`,
			`- [LinkedIn](${profile.links.linkedin}): professional profile`,
		].join('\n'),

		...(archived.length > 0
			? [['## Optional', 'Older projects, kept for reference:', ...archived.map(project => projectItem(project, base))].join('\n')]
			: []),
	];

	return new Response(sections.join('\n\n') + '\n', {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
