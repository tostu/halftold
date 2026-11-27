import { movies as allMovies, type Movie } from '#lib/data/movies.js';

export const MAX_GUESSES = 3;
/** Points for a correct guess on description 1, 2, 3. */
export const POINTS = [100, 60, 30] as const;
const STORAGE_KEY = 'halftold:v1';
/** Key used before the rename to Halftold; read once so players keep their stats. */
const LEGACY_STORAGE_KEY = 'weirdmovieguess:v1';

type Status = 'playing' | 'won' | 'lost';

type Stored = { streak: number; best: number; score: number };

export type GameOptions = {
	movies?: Movie[];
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

export class Game {
	readonly movies: Movie[];
	#random: () => number;
	#storage: GameOptions['storage'];
	#queue: Movie[] = [];

	current = $state<Movie>() as Movie;
	guesses = $state<string[]>([]);
	status = $state<Status>('playing');
	lastPoints = $state(0);
	/** Rounds started this session, 1-based. */
	round = $state(0);
	score = $state(0);
	streak = $state(0);
	best = $state(0);

	/** Number of descriptions currently visible (1..MAX_GUESSES). */
	hintLevel = $derived(Math.min(this.guesses.length + 1, MAX_GUESSES));
	visibleHints = $derived(this.current.descriptions.slice(0, this.hintLevel));
	guessesLeft = $derived(MAX_GUESSES - this.guesses.length);

	constructor({ movies = allMovies, random = Math.random, storage }: GameOptions = {}) {
		this.movies = movies;
		this.#random = random;
		this.#storage = storage === undefined ? safeLocalStorage() : storage;
		this.#load();
		this.next();
	}

	/** Submit a guess by movie id. Ignored unless playing and not a repeat. */
	guess(id: string) {
		if (this.status !== 'playing' || this.guesses.includes(id)) return;
		this.guesses.push(id);

		if (id === this.current.id) {
			this.lastPoints = POINTS[this.guesses.length - 1];
			this.score += this.lastPoints;
			this.streak += 1;
			this.best = Math.max(this.best, this.streak);
			this.status = 'won';
		} else if (this.guesses.length >= MAX_GUESSES) {
			this.lastPoints = 0;
			this.streak = 0;
			this.status = 'lost';
		}
		this.#save();
	}

	/** Skip the round; counts as a loss. */
	giveUp() {
		if (this.status !== 'playing') return;
		this.lastPoints = 0;
		this.streak = 0;
		this.status = 'lost';
		this.#save();
	}

	next() {
		if (this.#queue.length === 0) {
			const previous = this.current?.id;
			this.#queue = shuffle(this.movies, this.#random);
			// avoid same movie twice in a row across reshuffles
			if (
				previous &&
				this.#queue.length > 1 &&
				this.#queue[this.#queue.length - 1].id === previous
			) {
				this.#queue.unshift(this.#queue.pop() as Movie);
			}
		}
		this.current = this.#queue.pop() as Movie;
		this.guesses = [];
		this.status = 'playing';
		this.lastPoints = 0;
		this.round += 1;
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

	#load() {
		try {
			const raw =
				this.#storage?.getItem(STORAGE_KEY) ?? this.#storage?.getItem(LEGACY_STORAGE_KEY);
			if (!raw) return;
			const data = JSON.parse(raw) as Partial<Stored>;
			this.streak = Number(data.streak) || 0;
			this.best = Number(data.best) || 0;
			this.score = Number(data.score) || 0;
		} catch {
			/* ignore corrupt or unavailable storage */
		}
	}

	#save() {
		try {
			const data: Stored = { streak: this.streak, best: this.best, score: this.score };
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
