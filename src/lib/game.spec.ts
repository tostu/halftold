import { describe, expect, it } from 'vitest';
import { Game, MAX_GUESSES, POINTS } from './game.svelte';
import { encodePuzzle } from '#lib/puzzle.js';
import type { Title } from '#lib/titles.js';

const movies = ['a', 'b', 'c', 'd'].map((id) => ({
	id,
	title: `Title-${id}`,
	year: 2000,
	descriptions: [`${id}1`, `${id}2`, `${id}3`]
}));
const puzzles = movies.map((m) => encodePuzzle(m.id, m.descriptions));
const titles: Title[] = movies.map(({ id, title, year }) => ({ id, title, year }));

/** The answer is hidden from the game's API; the test recovers it from the first hint. */
const current = (g: Game) => movies.find((m) => m.descriptions[0] === g.visibleHints[0])!;

const memoryStorage = () => {
	const data = new Map<string, string>();
	return {
		getItem: (k: string) => data.get(k) ?? null,
		setItem: (k: string, v: string) => void data.set(k, v)
	};
};

const make = (storage = memoryStorage()) =>
	new Game({ puzzles, titles, random: () => 0.5, storage });

const wrongId = (g: Game, skip: string[] = []) =>
	movies.find((m) => m.id !== current(g).id && !skip.includes(m.id))!.id;

describe('Game', () => {
	it('starts with the first hint only', () => {
		const g = make();
		expect(g.visibleHints).toHaveLength(1);
		expect(g.status).toBe('playing');
	});

	it('reveals more hints per wrong guess', () => {
		const g = make();
		const w1 = wrongId(g);
		g.guess(w1);
		expect(g.visibleHints).toHaveLength(2);
		g.guess(wrongId(g, [w1]));
		expect(g.visibleHints).toHaveLength(3);
		expect(g.status).toBe('playing');
	});

	it('awards 100/60/30 points by guess number', () => {
		for (let wrong = 0; wrong < MAX_GUESSES; wrong++) {
			const g = make();
			const used: string[] = [];
			for (let i = 0; i < wrong; i++) {
				const w = wrongId(g, used);
				used.push(w);
				g.guess(w);
			}
			g.guess(current(g).id);
			expect(g.status).toBe('won');
			expect(g.lastPoints).toBe(POINTS[wrong]);
			expect(g.score).toBe(POINTS[wrong]);
		}
	});

	it('loses after max wrong guesses and resets streak', () => {
		const g = make();
		g.guess(current(g).id);
		expect(g.streak).toBe(1);
		g.next();
		const used: string[] = [];
		for (let i = 0; i < MAX_GUESSES; i++) {
			const w = wrongId(g, used);
			used.push(w);
			g.guess(w);
		}
		expect(g.status).toBe('lost');
		expect(g.streak).toBe(0);
		expect(g.best).toBe(1);
	});

	it('ignores repeated guesses and guesses after round end', () => {
		const g = make();
		const w = wrongId(g);
		g.guess(w);
		g.guess(w);
		expect(g.guesses).toHaveLength(1);
		g.guess(current(g).id);
		g.guess(w === 'a' ? 'b' : 'a');
		expect(g.status).toBe('won');
	});

	it('does not repeat a movie until all were seen', () => {
		const g = make();
		const seen = new Set([current(g).id]);
		for (let i = 1; i < movies.length; i++) {
			g.next();
			seen.add(current(g).id);
		}
		expect(seen.size).toBe(movies.length);
	});

	it('persists best streak and score', () => {
		const storage = memoryStorage();
		const g = make(storage);
		g.guess(current(g).id);
		const g2 = make(storage);
		expect(g2.best).toBe(1);
		expect(g2.score).toBe(100);
	});

	it('counts rounds', () => {
		const g = make();
		expect(g.round).toBe(1);
		g.next();
		expect(g.round).toBe(2);
	});

	it('builds a spoiler-free share text', () => {
		const g = make();
		g.guess(wrongId(g));
		g.guess(current(g).id);
		const text = g.shareText('https://example.test');
		expect(text).toContain('60 pts');
		expect(text).toContain('▮▮▯');
		expect(text).not.toContain(current(g).title);
		expect(text.endsWith('https://example.test')).toBe(true);

		g.next();
		g.giveUp();
		expect(g.shareText('u')).toContain('✖✖✖');
	});

	it('reads stats saved under the old weirdmovieguess key', () => {
		const storage = memoryStorage();
		storage.setItem('weirdmovieguess:v1', JSON.stringify({ streak: 2, best: 5, score: 12 }));
		const g = make(storage);
		expect(g.best).toBe(5);
		expect(g.score).toBe(12);
		g.guess(current(g).id);
		expect(JSON.parse(storage.getItem('halftold:v1')!).score).toBe(112);
	});

	it('resumes the same round after a reload instead of dealing a new one', () => {
		const storage = memoryStorage();
		const g = make(storage);
		const answer = current(g);
		const w = wrongId(g);
		g.guess(w);
		// Different random so a fresh deal would likely pick another movie.
		const g2 = new Game({ puzzles, titles, random: () => 0, storage });
		expect(current(g2)).toBe(answer);
		expect(g2.guesses).toEqual([w]);
		expect(g2.visibleHints).toHaveLength(2);
		expect(g2.round).toBe(1);
	});

	it('resumes a finished round showing the result', () => {
		const storage = memoryStorage();
		const g = make(storage);
		g.guess(current(g).id);
		const g2 = make(storage);
		expect(g2.status).toBe('won');
		expect(g2.lastPoints).toBe(100);
		expect(g2.solution?.id).toBe(current(g).id);
		expect(g2.streak).toBe(1);
		g2.next();
		expect(g2.round).toBe(2);
		expect(g2.status).toBe('playing');
	});

	it('deals a new round if the saved movie left the pool', () => {
		const storage = memoryStorage();
		storage.setItem(
			'halftold:v1',
			JSON.stringify({
				streak: 3,
				best: 3,
				score: 300,
				round: { h: 'gone', guesses: [], status: 'playing', lastPoints: 0, n: 7 }
			})
		);
		const g = make(storage);
		expect(g.status).toBe('playing');
		expect(g.streak).toBe(3);
		expect(g.round).toBe(1);
	});

	it('give up counts as loss', () => {
		const g = make();
		g.giveUp();
		expect(g.status).toBe('lost');
		expect(g.streak).toBe(0);
	});

	it('names the film only once the round is over', () => {
		const g = make();
		const answer = current(g);
		expect(g.solution).toBeUndefined();
		g.guess(wrongId(g));
		expect(g.solution).toBeUndefined();
		g.giveUp();
		expect(g.solution).toEqual({ id: answer.id, title: answer.title, year: answer.year });
		expect(g.visibleHints).toEqual(answer.descriptions);
		g.next();
		expect(g.solution).toBeUndefined();
	});
});
