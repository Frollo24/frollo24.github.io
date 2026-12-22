// The artwork of the Art pages (/art/, /art/pixelart/ and /art/blender/) and of the Art section of the Home,
// in src/assets/images/art. Each list is one group of a page; /art/ and the Home pick a few pieces from them by file
// name (see pickArt).

export interface ArtPiece {
	// Path inside src/assets/images
	file: string;
	// What the piece shows, for screen readers
	alt: string;
	// Pixel art only: its own scale, for a row that mixes sprites of different sizes (see PixelArtGrid)
	scale?: number;
}

const pixel = (file: string, alt: string): ArtPiece => ({ file: `art/pixelart/${file}`, alt });

// Pixel art is shown at a whole multiple of its size (see PixelArtGrid), so every pixel stays a sharp square.
// The duck is stored already scaled up (960 px, 30 px per pixel of the 32 × 32 sprite).
export const featuredPixelArt = pixel('filibert_duck_transparent.png', 'A mallard duck with a green head, a yellow beak and a brown chest');

// The sprites outside Septembit and the logos were drawn for a roguelike the author started but never finished
// (not the Pygame Platformer): its enemies, items and interface icons.

// 32 to 64 px
export const pixelCharacters: ArtPiece[] = [
	pixel('assets/bat.png', 'A purple bat with its wings spread'),
	pixel('slime.png', 'A green slime'),
	pixel('assets/skeleton.png', 'A purple skeleton'),
	pixel('assets/vespid.png', 'A wasp in flight'),
	pixel('assets/futakuchi.png', 'A futakuchi: a yellow creature with a red, toothed mouth rising from its back'),
	pixel('assets/red_mushroom.png', 'A red mushroom with white spots'),
	pixel('assets/t-rex.png', 'A brown T. rex'),
	pixel('assets/tentacle_eye.png', 'A yellow eye on a stalk of red tentacles'),
	pixel('assets/chest.png', 'An open wooden chest with gold trim'),
];

// 12 and 16 px
export const pixelItems: ArtPiece[] = [
	pixel('assets/health.png', 'A red heart, the health icon'),
	pixel('assets/stamina.png', 'A green cross, the stamina icon'),
	pixel('assets/magic.png', 'A blue orb, the magic icon'),
	pixel('assets/defense.png', 'A grey shield, the defence icon'),
	pixel('assets/coins.png', 'A gold coin'),
	pixel('assets/blood_jewel.png', 'A dark red blood jewel'),
	pixel('assets/ice_crystal.png', 'An ice crystal'),
	pixel('assets/lapislazuli.png', 'A piece of lapis lazuli'),
	pixel('iron_ore.png', 'A lump of iron ore'),
	pixel('red_apple.png', 'A red apple'),
	pixel('assets/blueberry.png', 'A blueberry'),
	pixel('assets/herb.png', 'A green herb'),
	pixel('assets/ivy.png', 'A sprig of ivy'),
	pixel('assets/sap_plant.png', 'A twig of a sap plant'),
];

// 32 and 40 px
export const pixelLogos: ArtPiece[] = [
	pixel('logos/unity.png', 'The Unity logo in pixel art'),
	pixel('logos/itchio.png', 'The itch.io logo in pixel art'),
	pixel('logos/patreon.png', 'The Patreon logo in pixel art'),
	pixel('logos/paypal.png', 'The PayPal logo in pixel art'),
];

// Septembit, a daily pixel art challenge for September 2021 started by Saultoons. The author took part until day 25,
// when they realised the challenge allowed only the three colours of one specific palette: each sprite uses three
// colours of its own. 20 px each, in their numbered order.
export const septembit: ArtPiece[] = [
	'A sword with a teal blade',
	'A round iron shield',
	'A red robe with gold trim',
	'A crumpled piece of parchment',
	'A potion bottle with a purple liquid',
	'A wooden shield',
	'A burning torch',
	'A red fox lying down',
	'An elf dressed in green and gold',
	'A frothy mug of ale',
	'A red apple',
	'A villager in a brown shirt',
	'A red mushroom with white spots',
	'A blue slime',
	'A witch in pink casting a spell',
	'A swirling blue portal',
	'A grey rat',
	'A pale ghoul',
	'A goblin in a brown tunic',
	'A blue ogre',
	'A pink eye monster with tentacles',
	'Iron floor spikes',
	'A wooden treasure chest',
	'Gold nuggets',
	'A golden key with a red gem',
].map((alt, index) => pixel(`septembit/${String(index + 1).padStart(2, '0')}.png`, alt));

// The most distinctive pieces of the three groups, for the Pixel Art section of /art/. Each keeps a whole-number
// scale that brings it close to the others' size: the game sprites at 2, Septembit at 3, the logo at 2.
const [trex, futakuchi, tentacleEye, vespid, chest] = pickArt(pixelCharacters, ['t-rex.png', 'futakuchi.png', 'tentacle_eye.png', 'vespid.png', 'chest.png']);
const [fox, orc, portal, map] = pickArt(septembit, ['08.png', '20.png', '16.png', '04.png']);
const [unity] = pickArt(pixelLogos, ['unity.png']);
export const pixelHighlights: ArtPiece[] = [
	{ ...trex, scale: 2 },
	{ ...fox, scale: 3 },
	{ ...futakuchi, scale: 2 },
	{ ...orc, scale: 3 },
	{ ...tentacleEye, scale: 2 },
	{ ...portal, scale: 3 },
	{ ...vespid, scale: 2 },
	{ ...map, scale: 3 },
	{ ...chest, scale: 2 },
	{ ...unity, scale: 2 },
];

export interface ArtRender extends ArtPiece {
	// Short visible label (the colour of the glass, or the name of the material or scene)
	label: string;
	// How much the render is enlarged inside a small frame, and the point kept in the middle of the frame, as fractions
	// of the render's width and height
	crop?: { zoom: number; x: number; y: number };
}

// All the glass renders are cut around the pane of glass
const stainedGlassCrop = { zoom: 2.2, x: 0.5, y: 0.458 };

// The author's own take on Minecraft's stained glass, inspired by the ray-traced version of the game, in the sixteen
// colours of its dyes (Minecraft's own "Tinted Glass" is another block, hence "stained" here).
// The same Blender scene in each colour, in the game's order: from the lightest to the darkest, then around the colour
// wheel. 1920 × 1080 each: the pane of glass sits in the middle, a little above the centre.
export const stainedGlass: ArtRender[] = [
	['White', 'WhiteStainedGlass'],
	['Light grey', 'LightGrayStainedGlass'],
	['Grey', 'GrayStainedGlass'],
	['Black', 'BlackStainedGlass'],
	['Brown', 'BrownStainedGlass'],
	['Red', 'RedStainedGlass'],
	['Orange', 'OrangeStainedGlass'],
	['Yellow', 'YellowStainedGlass'],
	['Lime', 'LimeStainedGlass'],
	['Green', 'GreenStainedGlass'],
	['Cyan', 'TurquoiseStainedGlass'],
	['Light blue', 'LightBlueStainedGlass'],
	['Blue', 'BlueStainedGlass'],
	['Purple', 'PurpleStainedGlass'],
	['Magenta', 'MagentaStainedGlass'],
	['Pink', 'PinkStainedGlass'],
].map(([label, file]) => ({
	file: `art/blender/stained-glass/${file}.png`,
	label,
	alt: `A pane of ${label.toLowerCase()} stained glass in front of white blocks, rendered in Blender`,
	crop: stainedGlassCrop,
}));

// A proof of concept for the same project as the city below, which needed crystals forming out of nothing.
// Cut around the crystal.
export const dissolveShader: ArtRender = {
	file: 'art/blender/dissolve-shader/Dissolve.png',
	label: 'Dissolve shader',
	alt: 'A long crystal taking shape, with glowing blue edges, above a red box and beside a green one, rendered in Blender',
	crop: { zoom: 1.7, x: 0.48, y: 0.51 },
};

// The city was modelled by a friend of the author (credited only as "a friend"); the author adjusted its
// materials and lights and rendered it. The lower half is empty ground, so it is cut around the buildings and the moon.
export const cityAtNight: ArtRender = {
	file: 'art/blender/city-night.png',
	label: 'City at night',
	alt: 'An empty street between dark skyscrapers under a full moon, with coloured signs reflected in their glass, rendered in Blender',
	crop: { zoom: 1.6, x: 0.5, y: 0.32 },
};

// A scene the author prepared for Nori, the educational ray tracer by Wenzel Jakob, and remade in Blender. The pieces are
// Sebastian Lague's, from the MIT-licensed code of his video (SebLague/Ray-Tracing, branch Episode01), so the text
// credits him. 800 × 600, Nori's shape: cut around the pieces and the lights.
export const chessPieces: ArtRender = {
	file: 'art/blender/custom-chess/CustomChess.png',
	label: 'Chess pieces',
	alt: 'A black knight with a white king and queen in an open box, between an amber light and a cyan one, rendered in Blender',
	crop: { zoom: 1.25, x: 0.5, y: 0.69 },
};

// The author's photographs, for the Photography section of /art/: the ones of the "Colors" section of About,
// with the same descriptions. "_full" is the whole picture (up to 6000 px).
export const photographs: ArtPiece[] = [
	{ file: 'about/colors/lights_full.png', alt: 'Long-exposure photo of tangled pink and white light trails' },
	{ file: 'about/colors/charming_full.png', alt: 'A woman with long dark hair looking up among tall pine trees' },
	{ file: 'about/colors/sea_sunset_full.png', alt: 'Rocky islets in silhouette against a sunset over a calm sea' },
	{ file: 'about/colors/balance_full.png', alt: 'Stacked stones on a pebble beach, with the sea and the cliffs behind' },
];

// The pieces of a list whose file names end with the given names, in that order
export function pickArt<T extends ArtPiece>(list: T[], names: string[]): T[] {
	return names.map((name) => {
		const piece = list.find(({ file }) => file.endsWith(`/${name}`));
		if (!piece) {
			throw new Error(`pickArt: no piece named "${name}"`);
		}
		return piece;
	});
}
