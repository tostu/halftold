/** Anything the guess box can suggest: a playable movie or a decoy. */
export type Title = { id: string; title: string; year: number };

/** Lowercase, strip accents and everything but letters and digits. */
export function normalize(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '');
}

/**
 * Id for a suggestable title. Pool movies and decoys share the same scheme,
 * so an id never tells whether a title is playable.
 */
export function titleId(title: string, year: number): string {
	const base = title
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
	return `${base}-${year}`;
}
