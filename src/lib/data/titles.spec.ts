import { describe, expect, it } from 'vitest';
import { movies } from './movies.js';
import { normalize, titles } from './titles.js';

describe('titles', () => {
	it('contains every playable movie under its own id', () => {
		for (const m of movies) {
			expect(titles).toContainEqual({ id: m.id, title: m.title, year: m.year });
		}
	});

	it('has unique ids', () => {
		const ids = titles.map((t) => t.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('outnumbers the pool by a wide margin', () => {
		expect(titles.length).toBeGreaterThan(movies.length * 5);
	});
});

describe('normalize', () => {
	it('ignores case, accents and punctuation', () => {
		expect(normalize('Amélie')).toBe('amelie');
		expect(normalize('Spider-Man')).toBe(normalize('spider man'));
		expect(normalize('E.T. the Extra-Terrestrial')).toContain('et');
	});
});
