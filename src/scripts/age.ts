// The author's age, for the Home.
// The birth date is never published: it comes from the BIRTH_DATE variable (YYYY-MM-DD), set in `.env.local`
// (which Git ignores) or in the build settings of the hosting service, and it is only read while building.
// The pages show the age on the day of the build, but never the date. Without BIRTH_DATE, the age is left out.
export function getAge(today: Date = new Date()): number | undefined {
	const birthDate: string | undefined = import.meta.env.BIRTH_DATE;
	if (!birthDate) return undefined;

	// The error message leaves the value out, so that it never ends up in a build log
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate.trim());
	if (!match) throw new Error('BIRTH_DATE is not a valid date: use the format YYYY-MM-DD');
	const [year, month, day] = match.slice(1).map(Number);

	// One year less while this year's birthday has not arrived yet
	const currentMonth = today.getMonth() + 1;
	const birthdayPassed = currentMonth > month || (currentMonth === month && today.getDate() >= day);
	return today.getFullYear() - year - (birthdayPassed ? 0 : 1);
}
