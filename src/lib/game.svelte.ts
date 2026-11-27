import { decodeHints, hashId, type Puzzle } from '#lib/puzzle.js';
import type { Title } from '#lib/titles.js';

export const MAX_GUESSES = 3;
/** Points for a correct guess on description 1, 2, 3. */
export const POINTS = [100, 60, 30] as const;
const STORAGE_KEY = 'halftold:v1';
/** Key used before the rename to Halftold; read once so players keep their stats. */
const LEGACY_STORAGE_KEY = 'weirdmovieguess:v1';

type Status = 'playing' | 'won' | 'lost';

/** The round on screen, so a reload resumes it instead of dealing a fresh one. */
type StoredRound = { h: string; guesses: string[]; status: Status; lastPoints: number; n: number };
type Stored = { streak: number; best: number; score: number; round?: StoredRound };

export type GameOptions = {
	puzzles: Puzzle[];
	/** Every suggestable title; used to name the answer once a round ends. */
	titles: Title[];
	random?: () => number;
	storage?: Pick<Storage, 'getItem' | 'setItem'> | null;
};

function shuffle<T>(items: T[], random: () => number): T[] {
	const copy = [...items];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

/**
 * The answer and the full hint list live in private fields, so they do not
 * show up when inspecting the game object. See puzzle.ts for the limits.
 */
export class Game {
	#puzzles: Puzzle[];
	#titles: Title[];
	#random: () => number;
	#storage: GameOptions['storage'];
	#queue: Puzzle[] = [];
	#current: Puzzle | undefined;
	#hints = $state<string[]>([]);

	guesses = $state<string[]>([]);
	status = $state<Status>('playing');
	lastPoints = $state(0);
	/** Rounds started this session, 1-based. */
	round = $state(0);
	score = $state(0);
	streak = $state(0);
	best = $state(0);
	/** The film, set only once the round is over. */
	solution = $state<Title>();

	/** Number of descriptions currently visible (1..MAX_GUESSES). */
	hintLevel = $derived(Math.min(this.guesses.length + 1, MAX_GUESSES));
	/** Hints earned so far; all of them once the round is over. */
	visibleHints = $derived(
		this.status === 'playing' ? this.#hints.slice(0, this.hintLevel) : this.#hints
	);
	guessesLeft = $derived(MAX_GUESSES - this.guesses.length);

	constructor({ puzzles, titles, random = Math.random, storage }: GameOptions) {
		this.#puzzles = puzzles;
		this.#titles = titles;
		this.#random = random;
		this.#storage = storage === undefined ? safeLocalStorage() : storage;
		if (!this.#load()) this.next();
	}

	/** Submit a guess by movie id. Ignored unless playing and not a repeat. */
	guess(id: string) {
		if (this.status !== 'playing' || this.guesses.includes(id)) return;
		this.guesses.push(id);

		if (hashId(id) === this.#current?.h) {
			this.lastPoints = POINTS[this.guesses.length - 1];
			this.score += this.lastPoints;
			this.streak += 1;
			this.best = Math.max(this.best, this.streak);
			this.#end('won');
		} else if (this.guesses.length >= MAX_GUESSES) {
			this.lastPoints = 0;
			this.streak = 0;
			this.#end('lost');
		}
		this.#save();
	}

	/** Skip the round; counts as a loss. */
	giveUp() {
		if (this.status !== 'playing') return;
		this.lastPoints = 0;
		this.streak = 0;
		this.#end('lost');
		this.#save();
	}

	next() {
		if (this.#queue.length === 0) {
			const previous = this.#current?.h;
			this.#queue = shuffle(this.#puzzles, this.#random);
			// avoid same movie twice in a row across reshuffles
			if (
				previous &&
				this.#queue.length > 1 &&
				this.#queue[this.#queue.length - 1].h === previous
			) {
				this.#queue.unshift(this.#queue.pop() as Puzzle);
			}
		}
		this.#current = this.#queue.pop() as Puzzle;
		this.#hints = decodeHints(this.#current);
		this.solution = undefined;
		this.guesses = [];
		this.status = 'playing';
		this.lastPoints = 0;
		this.round += 1;
		this.#save();
	}

	/** Spoiler-free result of the finished round, for pasting into chat. */
	shareText(url: string): string {
		const used = this.guesses.length;
		const lines =
			this.status === 'won'
				? [
						`HALFTOLD 🎟️ ${this.lastPoints} pts`,
						`${'▮'.repeat(used)}${'▯'.repeat(MAX_GUESSES - used)} guessed on description ${used}`
					]
				: [`HALFTOLD 🎟️ 0 pts`, `${'✖'.repeat(MAX_GUESSES)} not this time`];
		if (this.streak > 1) lines.push(`🔥 Streak ${this.streak}`);
		lines.push(url);
		return lines.join('\n');
	}

	#end(status: Exclude<Status, 'playing'>) {
		const h = this.#current?.h;
		this.solution = this.#titles.find((t) => hashId(t.id) === h);
		this.status = status;
	}

	/** Restores stats and, if possible, the round in progress. Returns whether a round was restored. */
	#load(): boolean {
		try {
			const raw = this.#storage?.getItem(STORAGE_KEY) ?? this.#storage?.getItem(LEGACY_STORAGE_KEY);
			if (!raw) return false;
			const data = JSON.parse(raw) as Partial<Stored>;
			this.streak = Number(data.streak) || 0;
			this.best = Number(data.best) || 0;
			this.score = Number(data.score) || 0;
			return this.#restoreRound(data.round);
		} catch {
			/* ignore corrupt or unavailable storage */
			return false;
		}
	}

	#restoreRound(saved: StoredRound | undefined): boolean {
		if (!saved) return false;
		const puzzle = this.#puzzles.find((p) => p.h === saved.h);
		if (!puzzle || !Array.isArray(saved.guesses)) return false;
		const guesses = saved.guesses.filter((g) => typeof g === 'string').slice(0, MAX_GUESSES);
		this.#current = puzzle;
		this.#hints = decodeHints(puzzle);
		this.guesses = guesses;
		this.lastPoints = Number(saved.lastPoints) || 0;
		this.round = Math.max(1, Number(saved.n) || 1);
		this.status = 'playing';
		this.solution = undefined;
		if (saved.status === 'won' || saved.status === 'lost') this.#end(saved.status);
		return true;
	}

	#save() {
		try {
			const data: Stored = {
				streak: this.streak,
				best: this.best,
				score: this.score,
				round: this.#current && {
					h: this.#current.h,
					guesses: [...this.guesses],
					status: this.status,
					lastPoints: this.lastPoints,
					n: this.round
				}
			};
			this.#storage?.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch {
			/* ignore */
		}
	}
}

function safeLocalStorage(): Storage | null {
	try {
		return typeof localStorage === 'undefined' ? null : localStorage;
	} catch {
		return null;
	}
}
