// The author's CV: a visible link for people, and links that only machines read for the ATS version.
// Neither the PDFs nor their addresses are in this repository: like BIRTH_DATE (src/scripts/age.ts), each address
// comes from a variable that is only read while building. Whatever the build links to is public: anyone can open it.
//
//   CV_URL      the CV for people (the visual one): the "CV" button in the hero and the link in the footer
//   CV_ATS_URL  the CV for machines (a plain layout that applicant tracking systems and AI assistants read well).
//               It is never shown on the page: it goes in /llms.txt, in the structured data of the pages about the
//               author (the Person's `subjectOf`, src/scripts/structured-data.ts) and in a
//               <link rel="alternate" type="application/pdf"> in the head of those pages (Layout's `cvLink`).
//               It is not a hidden <a> on purpose: search engines treat hidden links as spam, many crawlers skip
//               them, and screen readers would still read them out.
//
// Each one is the full http(s) address of a PDF hosted outside this repository, e.g. a file shared by link from a
// cloud drive. With only one of them, it is used for both. With neither, the site shows no CV at all.
// The PDFs are public and search engines may index them, so whatever they carry (phone, email) is public too.
//
// Where to set them:
// - Building on this computer (`npm run dev`, `npm run build`): one line each in `.env.local`, which Git ignores:
//     CV_URL=https://…/cv.pdf
//     CV_ATS_URL=https://…/cv-ats.pdf
//   The dev server picks up a change to .env.local by itself, within a few seconds.
// - Building on GitHub Actions: a repository secret for each one (Settings → Secrets and variables → Actions),
//   passed to the build step of the workflow, which also takes priority over the .env files:
//     env:
//       CV_URL: ${{ secrets.CV_URL }}
//       CV_ATS_URL: ${{ secrets.CV_ATS_URL }}
//
// Trying the links with local copies of the PDFs: keep them in the `private/` folder, which Git ignores (never in
// `public/`, which is published and committed), and set the variables in `.env.development.local`, which only
// `npm run dev` reads. The dev server serves any project file through its /@fs/ route:
//     CV_URL=http://localhost:4321/@fs/<project folder>/private/cv/cv.pdf
// A production build stops if an address points to this computer, which the published site cannot reach.

// Returns the address, or undefined when the variable is empty. The error message leaves the value out,
// so that it never ends up in a build log
function readAddress(name: string, value: string | undefined): string | undefined {
	const address = value?.trim();
	if (!address) return undefined;
	if (!URL.canParse(address) || !['http:', 'https:'].includes(new URL(address).protocol)) {
		throw new Error(`${name} is not a valid address: use a full http(s) URL to the PDF`);
	}
	if (import.meta.env.PROD && ['localhost', '127.0.0.1', '[::1]'].includes(new URL(address).hostname)) {
		throw new Error(`${name} points to this computer: use the public address of the PDF, or set it in .env.development.local`);
	}
	return address;
}

// `import.meta.env.<NAME>` has to be written in full: Astro only fills in the variables it finds written so
const forPeople = readAddress('CV_URL', import.meta.env.CV_URL);
const forMachines = readAddress('CV_ATS_URL', import.meta.env.CV_ATS_URL);

export const cv = {
	// The "CV" button in the hero and the link in the footer
	forPeople: forPeople ?? forMachines,
	// /llms.txt, the structured data and the <link rel="alternate"> in the head: never visible on the page
	forMachines: forMachines ?? forPeople,
};
