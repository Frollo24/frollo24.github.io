import { getCollection, type CollectionEntry } from 'astro:content';

export type BackgroundEntry = CollectionEntry<'background'>;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2023-09" -> "Sep 2023", "2023" -> "2023", "present" -> "Present". */
export function formatBackgroundDate(value?: string) {
	if (!value) return undefined;
	if (value === 'present') return 'Present';
	const [year, month] = value.split('-');
	return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}

/** An ongoing entry ends today, so it sorts after any finished one. "2023" counts as "2023-12" here. */
function endKey(end?: string) {
	if (end === 'present') return '9999-12';
	if (!end) return '';
	return end.length === 4 ? `${end}-12` : end;
}

/** Entries of one kind in reverse chronological order: latest start first, then latest end. */
export async function getBackground(kind: BackgroundEntry['data']['kind']) {
	const entries = await getCollection('background', entry => entry.data.kind === kind && !entry.data.hidden);
	return entries.sort((a, b) =>
		b.data.start.localeCompare(a.data.start) || endKey(b.data.end).localeCompare(endKey(a.data.end))
	);
}

/** "2023-09" -> months since year 0. A bare year counts from January (as a start) or to December (as an end). */
function toMonthIndex(value: string, edge: 'start' | 'end') {
	const [year, month] = value.split('-').map(Number);
	return year * 12 + (month ? month - 1 : edge === 'start' ? 0 : 11);
}

/**
 * Months covered by the entries, counting both the first and the last month. Ongoing entries run up to the
 * build date, entries without an end count only their first month, and overlapping periods count once.
 */
export function coveredMonths(entries: BackgroundEntry[], today = new Date()) {
	const now = today.getFullYear() * 12 + today.getMonth();
	const ranges = entries
		.map(({ data }) => {
			const start = toMonthIndex(data.start, 'start');
			const end = data.end === 'present' ? now : data.end ? toMonthIndex(data.end, 'end') : start;
			return [start, end];
		})
		.sort((a, b) => a[0] - b[0]);

	let total = 0;
	let coveredUpTo = -Infinity;
	for (const [start, end] of ranges) {
		const from = Math.max(start, coveredUpTo + 1);
		if (end >= from) total += end - from + 1;
		coveredUpTo = Math.max(coveredUpTo, end);
	}
	return total;
}

/** Experience as shown on the site, in half years: "2.5+ years", or "9 months" under a year. */
export function experienceLabel(entries: BackgroundEntry[], today = new Date()) {
	const months = coveredMonths(entries, today);
	const years = Math.floor(months / 6) / 2;
	return years >= 1 ? `${years}+ years` : `${months} months`;
}
