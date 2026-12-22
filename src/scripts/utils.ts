import { getCollection } from 'astro:content';
import type { CollectionEntry, DataEntryMap } from 'astro:content';

export async function sortProjectsByPriority(collection: keyof DataEntryMap){
	const projects = await getCollection(collection) as any[];
	return projects.filter(project => project.data.status !== 'hidden').sort((a, b) =>
		(b.data.priority || 0) - (a.data.priority || 0)
	);
};

// Every project with a page, in the order of the All Projects page: computer graphics, videogames and other
// projects by priority, then the archived ones. Project pages take their previous and next links from it.
export async function projectsInListOrder() {
	const isArchived = (project: any) => project.data.status === 'archived';
	const categories = await Promise.all([
		sortProjectsByPriority('projectsComputerGraphics'),
		sortProjectsByPriority('projectsVideogames'),
		sortProjectsByPriority('projectsOther'),
	]);
	const active = categories.flatMap(list => list.filter(project => !isArchived(project)));
	const archived = categories.flat().filter(isArchived)
		.sort((a, b) => (b.data.priority || 0) - (a.data.priority || 0));
	return [...active, ...archived];
}

export type Skill = CollectionEntry<'skills'>['data'][number];

export const skillsCollection = await getCollection('skills');
export const allSkills: Skill[] = skillsCollection.flatMap(category => category.data);

// Order and title of the skill sections (Skills page, llms.txt). Each id is the name of a JSON file in src/content/skills.
// A JSON file missing from this list still shows up, at the end, titled after its file name.
const skillSectionOrder = [
	{ id: 'languages', title: 'Languages' },
	{ id: 'shading-languages', title: 'Shading Languages' },
	{ id: 'graphics-apis', title: 'Graphics APIs' },
	{ id: 'gpu-computing', title: 'GPU Computing & Machine Learning' },
	{ id: 'graphics-libraries', title: 'Graphics Libraries & Tools' },
	{ id: 'engines', title: 'Engines & Simulation' },
	{ id: 'xr', title: 'XR' },
	{ id: 'networking', title: 'Networking' },
	{ id: 'frameworks', title: 'Frameworks' },
	{ id: 'build-devops', title: 'Build & DevOps' },
	{ id: 'platforms', title: 'Platforms & Systems' },
];

const titleFromId = (id: string) => id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
const unlistedSkillSections = skillsCollection
	.filter(category => !skillSectionOrder.some(section => section.id === category.id))
	.map(category => ({ id: category.id, title: titleFromId(category.id) }));

/** Skill sections in display order, each with its skills from highest to lowest level. Empty sections are left out. */
export const skillSections = [...skillSectionOrder, ...unlistedSkillSections]
	.map(({ id, title }) => ({
		id,
		title,
		// Sorted on a copy, so the shared collection keeps its order
		skills: [...(skillsCollection.find(category => category.id === id)?.data ?? [])].sort((a, b) => b.level - a.level),
	}))
	.filter(section => section.skills.length > 0);

/** True when a technology name ("GTest", "c++", "Mitsuba 3"...) refers to this skill: by name, id or alias, ignoring case. */
export function skillMatches(skill: Skill, tech: string) {
	const name = tech.toLowerCase();
	return skill.name.toLowerCase() === name
		|| skill.id?.toLowerCase() === name
		|| (skill.aliases ?? []).some(alias => alias.toLowerCase() === name);
}

/** Path segment of the skill's page: its id if it has one, its name otherwise. */
export function skillSlug(skill: Skill) {
	return skill.id || skill.name.toLowerCase();
}

export function findSkill(tech: string) {
	return allSkills.find(skill => skillMatches(skill, tech));
}

export function nameOfSkill(tech: string) {
	const skill = findSkill(tech);
	return skill ? skillSlug(skill) : tech;
}

/** Placeholder for a missing logo or thumbnail: the first letter of the first two words ("Mitsuba 3" -> "M3", "Linux" -> "L"). */
export function initialsOf(name: string) {
	return name.split(/\s+/).filter(Boolean).slice(0, 2).map(word => word[0].toUpperCase()).join('');
}
