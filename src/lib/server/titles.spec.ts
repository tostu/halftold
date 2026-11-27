import { describe, expect, it } from 'vitest';
import { normalize, titleId } from '#lib/titles.js';
import { movies } from './movies.js';
import { titles } from './titles.js';

describe('titles', () => {
	it('contains every playable movie', () => {
		for (const m of movies) {
			expect(titles).toContainEqual({ id: titleId(m.title, m.year), title: m.title, year: m.year });
		}
	});

	it('has unique ids', () => {
		const ids = titles.map((t) => t.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('outnumbers the pool by a wide margin', () => {
		expect(titles.length).toBeGreaterThan(movies.length * 5);
	});

	it('does not reveal the pool through order', () => {
		const sorted = [...titles].sort((a, b) => a.title.localeCompare(b.title) || a.year - b.year);
		expect(titles).toEqual(sorted);
	});
});

describe('normalize', () => {
	it('ignores case, accents and punctuation', () => {
		expect(normalize('Amélie')).toBe('amelie');
		expect(normalize('Spider-Man')).toBe(normalize('spider man'));
		expect(normalize('E.T. the Extra-Terrestrial')).toContain('et');
	});
});
