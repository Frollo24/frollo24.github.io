// Markdown's smartypants turns "..." into curly quotes; this site shows them straight.
// Only double quotes change: apostrophes, dashes and ellipses stay typographic.
const CURLY_DOUBLE_QUOTES = /[“”]/g;

function straighten(node) {
	if (node.type === 'text') {
		node.value = node.value.replace(CURLY_DOUBLE_QUOTES, '"');
	}
	node.children?.forEach(straighten);
}

export default function rehypeStraightDoubleQuotes() {
	return tree => straighten(tree);
}
