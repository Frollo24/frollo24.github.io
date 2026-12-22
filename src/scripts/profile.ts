// Facts about the author that several pages repeat (Background, llms.txt...): change them here.
// Experience, education, projects and skills come from the content collections instead.

const name = 'Adrian Salgado Jimeno';
// Nick and GitHub handle
const alias = 'Frollo24';

export const profile = {
	name,
	alias,
	// Page titles are "<page> · <titleName>", and the Home's is "<titleName> · <titleRole>".
	// The full name is what recruiters search for. The nick still shows in the header, the site name and the
	// structured data; if it becomes well known, add it here too, e.g. `${name} (${alias})`, and every title follows.
	titleName: name,
	titleRole: 'Graphics Programmer (C++, OpenGL, Vulkan)',
	// Name of the website in link previews (og:site_name) and in its structured data
	siteName: `${alias}'s Portfolio`,
	location: 'Madrid, Spain',
	headline: 'C++ software engineer and graphics programmer',
	specialties: [
		'Real-time rendering and engine development',
		'Low-level graphics programming (OpenGL, Vulkan, OpenGL SC, Vulkan SC)',
		'Modern C++ for safety-critical simulation',
		'GPU computing and neural rendering (CUDA, TensorRT, PyTorch)',
	],
	links: {
		github: 'https://github.com/Frollo24',
		linkedin: 'https://www.linkedin.com/in/a-salgadoj',
	},
};

// Spoken languages, with their CEFR level
export const spokenLanguages = [
	{ name: 'English', level: 'C1', note: 'Certified C1. I talk frequently with native speakers from the United States, so I can hold fluent, natural conversations.' },
	{ name: 'French', level: 'A1', note: 'Basic proficiency' },
	{ name: 'Japanese', level: 'A1', note: 'Basic proficiency' },
];
