import { describe, expect, it } from 'vitest';
import { decodeHints, hashId } from '#lib/puzzle.js';
import { titleId } from '#lib/titles.js';
import { movies } from './movies.js';
import { puzzles } from './puzzles.js';
import { titles } from './titles.js';

describe('puzzles', () => {
	it('decode back to the original descriptions', () => {
		expect(puzzles.map(decodeHints)).toEqual(movies.map((m) => m.descriptions));
	});

	it('contain no readable title, id or description', () => {
		const json = JSON.stringify(puzzles);
		// Very short strings like "Up" turn up in base64 by chance; skip those.
		const words = movies.flatMap((m) => [
			m.id,
			m.title,
			...m.descriptions.map((d) => d.slice(0, 12))
		]);
		for (const w of words.filter((w) => w.length >= 5)) expect(json).not.toContain(w);
	});

	it('match exactly one suggestable title each', () => {
		for (const [i, p] of puzzles.entries()) {
			const hits = titles.filter((t) => hashId(t.id) === p.h);
			expect(hits.map((t) => t.id)).toEqual([titleId(movies[i].title, movies[i].year)]);
		}
	});
});
